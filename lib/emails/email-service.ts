import AccountDeletionEmail from "@/emails/account-deletion";
import ContactRequestEmail from "@/emails/contact-request";
import ContactRequestAcknowledgmentEmail from "@/emails/contact-request-received";
import EmailChangeConfirmationEmail from "@/emails/email-change-confirmation";
import EmailChangeVerificationEmail from "@/emails/email-change-verification";
import ForgotPasswordEmail from "@/emails/forgot-password";
import MagicLinkEmail from "@/emails/magic-link-email";
import PasswordChangeConfirmationEmail from "@/emails/password-change-confirmation";
import SupportRequestAcknowledgmentEmail from "@/emails/support-request-received";
import WelcomeEmail from "@/emails/welcome-email";
import type { SendVerificationRequestParams } from "next-auth/providers/email";
import { appName, appUrl, supportEmail } from "@/emails/brand";
import { sendEmail } from "./send-email";

export const emailService = {
  sendWelcomeEmail: async (params: { email: string; name?: string }) =>
    sendEmail({
      component: WelcomeEmail,
      receiver: params.email,
      subject: `Welcome to ${appName}`,
      senderEmail: process.env.BREVO_SENDER_EMAIL || "",
      senderName: `${appName} Team`,
      props: {
        userName: params.name,
        appName,
        dashboardUrl: `${appUrl}/dashboard`,
      },
    }),

  sendMagicLinkEmail: async (params: SendVerificationRequestParams) =>
    sendEmail({
      component: MagicLinkEmail,
      receiver: params.identifier,
      subject: `Your ${appName} sign-in link`,
      senderEmail: process.env.BREVO_SENDER_EMAIL || "",
      senderName: `${appName} Sign-in`,
      props: { magicLink: params.url, appName },
    }),

  sendChangeEmailRequestEmail: async (params: {
    email: string;
    url: string;
    name: string;
  }) =>
    sendEmail({
      component: EmailChangeVerificationEmail,
      receiver: params.email,
      subject: `Confirm your ${appName} email address`,
      senderEmail: process.env.BREVO_SENDER_EMAIL || "",
      senderName: `${appName} Account Security`,
      props: {
        userName: params.name,
        verificationUrl: params.url,
        newEmail: params.email,
      },
    }),

  sendEmailChangeConfirmationEmail: async (params: {
    email: string;
    name: string;
  }) =>
    sendEmail({
      component: EmailChangeConfirmationEmail,
      receiver: params.email,
      subject: `Your ${appName} email address was changed`,
      senderEmail: process.env.BREVO_SENDER_EMAIL || "",
      senderName: `${appName} Account Security`,
      props: { userName: params.name },
    }),

  sendAccountDeletedEmail: async (params: { email: string; name: string }) =>
    sendEmail({
      component: AccountDeletionEmail,
      receiver: params.email,
      subject: `Your ${appName} account was deleted`,
      senderEmail: process.env.BREVO_SENDER_EMAIL || "",
      senderName: `${appName} Account Team`,
      props: {
        userName: params.name,
        deletionDate: new Date().toDateString(),
      },
    }),

  sendAdminContactRequestEmail: async (params: {
    name: string;
    email: string;
    subject: string;
    message: string;
    type?: "contact" | "support";
  }) => {
    await sendEmail({
      component: ContactRequestEmail,
      receiver: supportEmail,
      subject: `${appName} - New ${params.type || "contact"} request: ${params.subject.slice(0, 100)}`,
      senderEmail: process.env.BREVO_SENDER_EMAIL || "",
      senderName: `${appName} Contact Form`,
      props: {
        name: params.name,
        email: params.email,
        subject: params.subject,
        message: params.message,
        appName,
      },
    });

    if (params.type === "support") {
      await sendEmail({
        component: SupportRequestAcknowledgmentEmail,
        receiver: params.email,
        subject: "We received your support request",
        senderEmail: process.env.BREVO_SENDER_EMAIL || "",
        senderName: `${appName} Support`,
        props: {
          userRequest: params.message,
          userName: params.name,
          appName,
          supportEmail,
        },
      });
      return;
    }

    await sendEmail({
      component: ContactRequestAcknowledgmentEmail,
      receiver: params.email,
      subject: "We received your contact request",
      senderEmail: process.env.BREVO_SENDER_EMAIL || "",
      senderName: `${appName} Support`,
      props: {
        userRequest: params.message,
        userName: params.name,
        appName,
        supportEmail,
      },
    });
  },

  sendForgotPasswordEmail: async (params: {
    email: string;
    url: string;
    name: string;
  }) => {
    console.log(`Sending forgot password email to`, params);
    await sendEmail({
      component: ForgotPasswordEmail,
      receiver: params.email,
      subject: `Reset your ${appName} password`,
      senderEmail: process.env.BREVO_SENDER_EMAIL || "",
      senderName: `${appName} Account Security`,
      props: {
        userName: params.name,
        resetUrl: params.url,
        appName,
      },
    });
  },

  sendPasswordChangeConfirmationEmail: async (params: {
    email: string;
    name: string;
  }) =>
    sendEmail({
      component: PasswordChangeConfirmationEmail,
      receiver: params.email,
      subject: `Your ${appName} password was changed`,
      senderEmail: process.env.BREVO_SENDER_EMAIL || "",
      senderName: `${appName} Account Security`,
      props: { userName: params.name },
    }),
};
