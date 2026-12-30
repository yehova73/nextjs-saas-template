"use server";

import { ServerActionResponse } from "@/hooks/use-server-action";
import { authOptions } from "@/lib/auth";
import { emailService } from "@/lib/emails/email-service";
import { isRateLimitAllowed, getRequestClientIp } from "@/lib/rate-limit";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { getServerSession } from "next-auth";

export const getUserFromSession = async () => {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    throw new Error("No user found!");
  }

  return { ...session.user };
};

export const getPotentialUserFromSession = async () => {
  const session = await getServerSession(authOptions);
  return session?.user;
};

export async function updateUserNameAction(
  data: { name: string },
): Promise<ServerActionResponse<{ name: string }>> {
  const user = await getUserFromSession();
  const name = typeof data?.name === "string" ? data.name.trim() : "";

  if (!name || name.length > 100) {
    return {
      status: "error",
      message: { title: "Name must be between 1 and 100 characters." },
    };
  }

  const updatedUser = await prisma.user.update({
    where: { id: user.id },
    data: { name },
    select: { name: true },
  });

  return {
    status: "ok",
    requireRefresh: true,
    message: { title: "Name updated" },
    data: { name: updatedUser.name || "" },
  };
}

export async function deleteAccountAction(): Promise<
  ServerActionResponse<{ deleted: true }>
> {
  const sessionUser = await getUserFromSession();
  const user = await prisma.user.findUnique({
    where: { id: sessionUser.id },
    select: { email: true, name: true },
  });

  if (!user) {
    return {
      status: "error",
      message: { title: "Your account could not be found." },
    };
  }

  await prisma.user.delete({ where: { id: sessionUser.id } });

  let description = "Your account was permanently deleted.";
  if (user.email) {
    try {
      await emailService.sendAccountDeletedEmail({
        email: user.email,
        name: user.name || "",
      });
    } catch (error) {
      console.error(
        "Account was deleted, but its confirmation email could not be delivered.",
        error instanceof Error ? error.name : "Unknown error.",
      );
      description += " We could not send the confirmation email.";
    }
  }

  return {
    status: "ok",
    requireRefresh: false,
    message: { title: "Account deleted", description },
    data: { deleted: true },
  };
}

export async function createUserAction(data: {
  name: string;
  email: string;
  password: string;
}): Promise<
  ServerActionResponse<{
    id: string;
    email: string;
    name: string;
  }>
> {
  if (
    !data ||
    typeof data.name !== "string" ||
    typeof data.email !== "string" ||
    typeof data.password !== "string"
  ) {
    return {
      status: "error",
      message: { title: "Enter a valid name, email address, and password." },
    };
  }

  const name = data.name.trim();
  const email = data.email.trim().toLowerCase();
  const password = data.password;
  if (
    !name ||
    name.length > 100 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    password.length < 8 ||
    Buffer.byteLength(password, "utf8") > 72
  ) {
    return {
      status: "error",
      message: {
        title:
          "Use a valid email, a name up to 100 characters, and a password between 8 and 72 bytes.",
      },
    };
  }

  let allowed: boolean;
  try {
    allowed = await isRateLimitAllowed("signUp", [
      await getRequestClientIp(),
      `email:${email}`,
    ]);
  } catch (error) {
    console.error(
      "Signup rate limiting is unavailable.",
      error instanceof Error ? error.name : "Unknown error.",
    );
    return {
      status: "error",
      message: { title: "Sign up is temporarily unavailable. Try again later." },
    };
  }

  if (!allowed) {
    return {
      status: "error",
      message: { title: "Too many sign-up attempts. Try again later." },
    };
  }

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser?.accountClaimed) {
    return {
      status: "error",
      message: { title: "Email already registered." },
    };
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = existingUser
    ? await prisma.user.update({
        where: { id: existingUser.id },
        data: { name, password: hashedPassword, accountClaimed: true },
      })
    : await prisma.user.create({
        data: { name, email, password: hashedPassword, accountClaimed: true },
      });

  await handleNewUserFields(user.id);

  let description = "Your account has been created.";
  try {
    await emailService.sendWelcomeEmail({
      email: user.email,
      name: user.name || "",
    });
  } catch (error) {
    console.error(
      "Account was created, but its welcome email could not be delivered.",
      error instanceof Error ? error.name : "Unknown error.",
    );
    description += " The welcome email could not be sent.";
  }

  return {
    status: "ok",
    message: { title: "Account created", description },
    data: {
      id: user.id,
      email: user.email,
      name: user.name || "",
    },
  };
}

export const handleNewUserFields = async (userId: string) => {
  const initialUser = await prisma.user.update({
    where: { id: userId },
    data: {
      userQuickStartActions: {},
    },
  });
  if (!initialUser.image) {
    await prisma.user.update({
      where: { id: initialUser.id },
      data: {
        image: `https://api.dicebear.com/10.x/clay/svg?seed=${initialUser.email || initialUser.id}`,
      },
    });
  }
};
