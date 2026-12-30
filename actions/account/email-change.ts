"use server";

import { ServerActionResponse } from "@/hooks/use-server-action";
import { appUrl } from "@/emails/brand";
import { emailService } from "@/lib/emails/email-service";
import { getRequestClientIp, isRateLimitAllowed } from "@/lib/rate-limit";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { getUserFromSession } from "./account";

const EMAIL_CHANGE_TTL_MS = 24 * 60 * 60 * 1000;

function isValidEmail(email: unknown): email is string {
  return (
    typeof email === "string" &&
    email.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  );
}

export const sendChangeEmailRequest = async (
  requestedEmail: string,
  password?: string,
) => {
  const user = await getUserFromSession();
  const newEmail = requestedEmail.trim().toLowerCase();

  if (!isValidEmail(newEmail)) {
    throw new Error("Enter a valid email address.");
  }

  const allowed = await isRateLimitAllowed("changeEmail", [
    await getRequestClientIp(),
    `user:${user.id}`,
    `email:${newEmail}`,
  ]);
  if (!allowed) {
    throw new Error("Too many email change requests. Try again later.");
  }

  const originalUser = await prisma.user.findUnique({
    where: { id: user.id },
    select: { email: true, password: true },
  });
  if (!originalUser) throw new Error("User not found.");
  if (originalUser.email?.toLowerCase() === newEmail) {
    throw new Error("Please provide a different email address.");
  }

  const emailOwner = await prisma.user.findUnique({
    where: { email: newEmail },
    select: { id: true },
  });
  if (emailOwner) throw new Error("That email address is already in use.");

  if (originalUser.password) {
    if (typeof password !== "string" || !password) {
      throw new Error("Confirm your current password.");
    }
    const validPassword = await bcrypt.compare(password, originalUser.password);
    if (!validPassword) throw new Error("Current password is incorrect.");
  }

  const now = new Date();
  await prisma.changeEmailToken.updateMany({
    where: { userId: user.id, invalidatedAt: null },
    data: { invalidatedAt: now },
  });

  const changeEmailToken = await prisma.changeEmailToken.create({
    data: { newEmail, userId: user.id },
  });

  try {
    await emailService.sendChangeEmailRequestEmail({
      name: user.name || "",
      email: newEmail,
      url: `${appUrl}/change-email?token=${encodeURIComponent(changeEmailToken.id)}`,
    });
  } catch (error) {
    await prisma.changeEmailToken.update({
      where: { id: changeEmailToken.id },
      data: { invalidatedAt: new Date() },
    });
    throw error;
  }

  return true;
};

export const sendChangeEmailRequestAction = async (
  email: string,
  password?: string,
): Promise<ServerActionResponse<null>> => {
  if (!isValidEmail(email)) {
    return {
      status: "error",
      message: { title: "Enter a valid email address." },
    };
  }

  try {
    await sendChangeEmailRequest(email, password);
    return {
      status: "ok",
      message: { title: "Verification link sent", description: `Check ${email}.` },
    };
  } catch (error) {
    const expectedErrors = new Set([
      "Too many email change requests. Try again later.",
      "User not found.",
      "Please provide a different email address.",
      "That email address is already in use.",
      "Confirm your current password.",
      "Current password is incorrect.",
    ]);
    if (error instanceof Error && expectedErrors.has(error.message)) {
      return {
        status: "error",
        message: { title: error.message },
      };
    }

    console.error(
      "Email change verification could not be sent.",
      error instanceof Error ? error.name : "Unknown error.",
    );
    return {
      status: "error",
      message: {
        title: "Could not send the verification link. Try again later.",
      },
    };
  }
};

export const verifyChangeEmailRequestAction = async (
  tokenId: string,
): Promise<{ newEmail: string } | false> => {
  if (typeof tokenId !== "string" || !tokenId) return false;

  const token = await prisma.changeEmailToken.findFirst({
    where: {
      id: tokenId,
      invalidatedAt: null,
      changedAt: null,
      createdAt: { gte: new Date(Date.now() - EMAIL_CHANGE_TTL_MS) },
    },
    select: { newEmail: true },
  });
  return token || false;
};

export const confirmChangeEmailRequestAction = async (
  tokenId: string,
): Promise<{ email: string; notificationSent: boolean } | false> => {
  if (typeof tokenId !== "string" || !tokenId) return false;

  const now = new Date();
  const expiresAfter = new Date(now.getTime() - EMAIL_CHANGE_TTL_MS);
  const updatedUser = await prisma.$transaction(async (transaction) => {
    const token = await transaction.changeEmailToken.findFirst({
      where: {
        id: tokenId,
        invalidatedAt: null,
        changedAt: null,
        createdAt: { gte: expiresAfter },
      },
      select: { id: true, newEmail: true, userId: true },
    });
    if (!token) return false;

    const consumed = await transaction.changeEmailToken.updateMany({
      where: {
        id: token.id,
        invalidatedAt: null,
        changedAt: null,
        createdAt: { gte: expiresAfter },
      },
      data: { changedAt: now },
    });
    if (consumed.count !== 1) return false;

    const user = await transaction.user.update({
      where: { id: token.userId },
      data: { email: token.newEmail, emailVerified: now },
      select: { email: true, name: true },
    });
    await transaction.changeEmailToken.updateMany({
      where: {
        userId: token.userId,
        id: { not: token.id },
        invalidatedAt: null,
      },
      data: { invalidatedAt: now },
    });

    return user;
  });

  if (!updatedUser) return false;

  let notificationSent = true;
  try {
    await emailService.sendEmailChangeConfirmationEmail({
      email: updatedUser.email,
      name: updatedUser.name || "",
    });
  } catch (error) {
    notificationSent = false;
    console.error(
      "Email address was changed, but its confirmation email could not be delivered.",
      error instanceof Error ? error.name : "Unknown error.",
    );
  }

  return { email: updatedUser.email, notificationSent };
};
