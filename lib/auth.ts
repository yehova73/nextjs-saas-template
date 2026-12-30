import bcrypt from "bcryptjs";
import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import EmailProvider from "next-auth/providers/email";
// import { handleMagicLinkRequest } from "./magic-link-request";
import { prisma } from "@/lib/prisma";
import GoogleProvider from "next-auth/providers/google";
import { Adapter } from "next-auth/adapters";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { handleNewUserFields } from "@/actions/account/account";
import { emailService } from "./emails/email-service";
import { getRequestClientIp, isRateLimitAllowed } from "./rate-limit";

export const authPrismaAdapter = PrismaAdapter(prisma) as Adapter;

export const authOptions: NextAuthOptions = {
  adapter: authPrismaAdapter,
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/?action=login",
  },
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: {},
        password: {},
      },
      async authorize(credentials) {
        const email =
          typeof credentials?.email === "string"
            ? credentials.email.trim().toLowerCase()
            : "";
        let allowed: boolean;
        try {
          allowed = await isRateLimitAllowed("signIn", [
            await getRequestClientIp(),
            `email:${email || "missing"}`,
          ]);
        } catch (error) {
          console.error(
            "Credential sign-in rate limiting is unavailable.",
            error instanceof Error ? error.name : "Unknown error.",
          );
          throw new Error("Sign in is temporarily unavailable. Try again later.");
        }
        if (!allowed) {
          throw new Error("Too many sign-in attempts. Try again later.");
        }

        if (
          !email ||
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
          typeof credentials?.password !== "string" ||
          Buffer.byteLength(credentials.password, "utf8") > 72
        ) {
          throw new Error("Please enter an email and password.");
        }

        const user = await prisma.user.findFirst({
          where: { email },
        });

        if (!user) {
          throw new Error("Incorrect email or password");
        }

        if (!user.password) {
          throw new Error(
            "Sign in method not availabile! Please use your social signin or magic link!",
          );
        }

        const passwordMatch = await bcrypt.compare(
          credentials.password,
          user.password,
        );

        if (!passwordMatch) {
          throw new Error("Incorrect email or password");
        }

        const avatarUrl =
          user.image ||
          `https://api.dicebear.com/10.x/clay/svg?seed=${user.id}`;
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: avatarUrl,
        };
      },
    }),

    GoogleProvider({
      clientId: process.env.NEXTAUTH_GOOGLE_CLIENT_ID!,
      clientSecret: process.env.NEXTAUTH_GOOGLE_CLIENT_SECRET!,
      allowDangerousEmailAccountLinking: false,
    }),

    EmailProvider({
      sendVerificationRequest: async (params) => {
        const allowed = await isRateLimitAllowed("magicLink", [
          await getRequestClientIp(),
          `email:${params.identifier}`,
        ]);
        if (!allowed) {
          throw new Error("Too many sign-in link requests. Try again later.");
        }
        await emailService.sendMagicLinkEmail(params);
      },
    }),
  ],
  callbacks: {
    jwt: async ({ token, user }) => {
      if (user) {
        token.id = user.id;
      }

      return token;
    },

    session: async ({ session, token }) => {
      const userId =
        typeof token.id === "string" ? token.id : token.sub;
      if (!userId || !session.user) {
        return { ...session, user: undefined };
      }

      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
          deletedAt: true,
        },
      });
      if (!user || user.deletedAt) {
        return { ...session, user: undefined };
      }

      return {
        ...session,
        user: {
          ...session.user,
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
        },
      };
    },
    signIn: async ({ user, account }) => {
      const existingUser = await prisma.user.findUnique({
        where: { email: user.email || "" },
      });

      if (existingUser?.deletedAt) {
        return false; // Blocks deleted profiles from logging in
      }

      // NextAuth automatically creates the account relation row now.
      // We can just handle optional metadata updates here.
      if (account?.provider === "google" && existingUser) {
        if (!existingUser.image && user.image) {
          await prisma.user.update({
            where: { id: existingUser.id },
            data: { image: user.image },
          });
        }
      }
      // const existingUser = await prisma.user.findUnique({
      //   where: { email: user.email || "" },
      //   include: { accounts: true },
      // });

      // if (existingUser?.deletedAt) {
      //   return false;
      // }
      // if (account?.provider === "google") {
      //   // If user exists but Google account isn't linked yet
      //   if (
      //     existingUser &&
      //     !existingUser.accounts.some((acc) => acc.provider === "google")
      //   ) {
      //     await prisma.account.create({
      //       data: {
      //         userId: existingUser.id,
      //         type: "oauth",
      //         provider: account.provider,
      //         providerAccountId: account.providerAccountId,
      //         access_token: account.access_token,
      //         token_type: account.token_type,
      //         id_token: account.id_token,
      //         scope: account.scope,
      //         expires_at: account.expires_at,
      //         refresh_token: account.refresh_token,
      //       },
      //     });

      //     if (existingUser && !existingUser.image && user.image) {
      //       await prisma.user.update({
      //         where: { id: existingUser.id },
      //         data: {
      //           image: user.image,
      //         },
      //       });
      //     }

      //     return true;
      //   }

      //   // Account already linked or new user
      //   return true;
      // }

      return true; // For other providers
    },
  },
  events: {
    createUser: async ({ user }) => {
      await handleNewUserFields(user.id);
      if (user.email) {
        try {
          await emailService.sendWelcomeEmail({
            email: user.email,
            name: user.name || "",
          });
        } catch (error) {
          console.error(
            "User was created, but its welcome email could not be delivered.",
            error instanceof Error
              ? error.name
              : "Unknown error.",
          );
        }
      }
    },
  },
  // debug: process.env.NODE_ENV === "development",
};
