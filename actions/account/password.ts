"use server";

import { ServerActionResponse } from "@/hooks/use-server-action";
import { appUrl } from "@/emails/brand";
import { emailService } from "@/lib/emails/email-service";
import { getRequestClientIp, isRateLimitAllowed } from "@/lib/rate-limit";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { getUserFromSession } from "./account";

const PASSWORD_MAX_BYTES = 72;
const PASSWORD_RESET_TTL_MS = 24 * 60 * 60 * 1000;

function isValidPassword(password: unknown): password is string {
  return (
    typeof password === "string" &&
    password.length >= 8 &&
    Buffer.byteLength(password, "utf8") <= PASSWORD_MAX_BYTES
  );
}

export const updatePasswordAction = async (data: {
  oldPassword: string;
  newPassword: string;
}): Promise<ServerActionResponse<null>> => {
  const user = await getUserFromSession();
  if (
    !data ||
    typeof data.oldPassword !== "string" ||
    !isValidPassword(data.newPassword)
  ) {
    return {
      status: "error",
      message: {
        title: "Password must be at least 8 characters and no more than 72 bytes.",
      },
    };
  }

  const detailedUser = await prisma.user.findUnique({
    where: { id: user.id },
    select: { id: true, email: true, name: true, password: true },
  });
  if (!detailedUser) {
    return { status: "error", message: { title: "Account not found." } };
  }

  if (detailedUser.password) {
    const passwordMatch = await bcrypt.compare(
      data.oldPassword,
      detailedUser.password,
    );
    if (!passwordMatch) {
      return {
        status: "error",
        message: { title: "Current password is incorrect." },
      };
    }
  }

  const hashedPassword = await bcrypt.hash(data.newPassword, 10);
  await prisma.user.update({
    where: { id: detailedUser.id },
    data: { password: hashedPassword },
  });

  if (detailedUser.email) {
    try {
      await emailService.sendPasswordChangeConfirmationEmail({
        email: detailedUser.email,
        name: detailedUser.name || "",
      });
    } catch (error) {
      console.error(
        "Password was changed, but its confirmation email could not be delivered.",
        error instanceof Error ? error.name : "Unknown error.",
      );
    }
  }

  return {
    status: "ok",
    requireRefresh: true,
    message: {
      title: "Password updated",
      description: "Your password has been updated successfully.",
    },
  };
};

export const sendResetPasswordRequestAction = async (
  email: string,
): Promise<ServerActionResponse<null>> => {
  if (
    typeof email !== "string" ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    return {
      status: "error",
      message: { title: "Enter a valid email address." },
    };
  }

  const normalizedEmail = email.trim().toLowerCase();
  let allowed: boolean;
  try {
    allowed = await isRateLimitAllowed("passwordReset", [
      await getRequestClientIp(),
      `email:${normalizedEmail}`,
    ]);
  } catch (error) {
    console.error(
      "Password reset rate limiting is unavailable.",
      error instanceof Error ? error.name : "Unknown error.",
    );
    return {
      status: "error",
      message: { title: "Password reset is temporarily unavailable." },
    };
  }

  if (!allowed) {
    return {
      status: "error",
      message: { title: "Too many reset requests. Try again later." },
    };
  }

  const user = await prisma.user.findUnique({
    where: { email: normalizedEmail },
    select: { id: true, email: true, name: true },
  });

  if (user) {
    let tokenId: string | undefined;
    try {
      const now = new Date();
      await prisma.changePasswordToken.updateMany({
        where: { userId: user.id, invalidatedAt: null },
        data: { invalidatedAt: now },
      });
      const token = await prisma.changePasswordToken.create({
        data: { userId: user.id },
      });
      tokenId = token.id;
      await emailService.sendForgotPasswordEmail({
        email: user.email,
        name: user.name || "",
        url: `${appUrl}/reset-password?token=${encodeURIComponent(token.id)}`,
      });
    } catch (error) {
      if (tokenId) {
        await prisma.changePasswordToken.update({
          where: { id: tokenId },
          data: { invalidatedAt: new Date() },
        });
      }
      console.error(
        "Password reset email delivery failed.",
        error instanceof Error ? error.name : "Unknown error.",
      );
    }
  }

  return {
    status: "ok",
    message: {
      title: "Check your inbox",
      description:
        "If an account exists for that address, password reset instructions will arrive shortly.",
    },
  };
};

export const verifyResetPasswordTokenAction = async (token: string) => {
  if (typeof token !== "string" || !token) return false;
  const expiresAfter = new Date(Date.now() - PASSWORD_RESET_TTL_MS);
  const changePasswordToken = await prisma.changePasswordToken.findFirst({
    where: {
      id: token,
      invalidatedAt: null,
      changedAt: null,
      createdAt: { gte: expiresAfter },
    },
    select: { id: true },
  });
  return Boolean(changePasswordToken);
};

export const confirmResetPasswordAction = async (params: {
  password: string;
  tokenId: string;
}): Promise<"success" | "invalid-token" | "invalid-password"> => {
  if (
    !params ||
    typeof params.tokenId !== "string" ||
    !params.tokenId
  ) {
    return "invalid-token";
  }
  if (!isValidPassword(params.password)) {
    return "invalid-password";
  }

  const now = new Date();
  const expiresAfter = new Date(now.getTime() - PASSWORD_RESET_TTL_MS);
  const result = await prisma.$transaction(async (transaction) => {
    const token = await transaction.changePasswordToken.findFirst({
      where: {
        id: params.tokenId,
        invalidatedAt: null,
        changedAt: null,
        createdAt: { gte: expiresAfter },
      },
      select: { id: true, userId: true },
    });
    if (!token) return false;

    const consumed = await transaction.changePasswordToken.updateMany({
      where: {
        id: token.id,
        invalidatedAt: null,
        changedAt: null,
        createdAt: { gte: expiresAfter },
      },
      data: { changedAt: now, invalidatedAt: now },
    });
    if (consumed.count !== 1) return false;

    const hashedPassword = await bcrypt.hash(params.password, 10);
    await transaction.user.update({
      where: { id: token.userId },
      data: { password: hashedPassword },
    });

    return token.userId;
  });

  if (!result) return "invalid-token";

  const user = await prisma.user.findUnique({
    where: { id: result },
    select: { email: true, name: true },
  });
  if (user?.email) {
    try {
      await emailService.sendPasswordChangeConfirmationEmail({
        email: user.email,
        name: user.name || "",
      });
    } catch (error) {
      console.error(
        "Password was reset, but its confirmation email could not be delivered.",
        error instanceof Error ? error.name : "Unknown error.",
      );
    }
  }

  return "success";
};
