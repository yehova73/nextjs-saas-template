// import AccountDeletionEmail from "@/emails/account-deletion";
// import ContactRequestEmail from "@/emails/contact-request";
// import ContactRequestAcknowledgmentEmail from "@/emails/contact-request-received";
// import EmailChangeConfirmationEmail from "@/emails/email-change-confirmation";
// import EmailChangeVerificationEmail from "@/emails/email-change-verification";
// import ForgotPasswordEmail from "@/emails/forgot-password";
// import MagicLinkEmail from "@/emails/magic-link-email";
// import PasswordChangeConfirmationEmail from "@/emails/password-change-confirmation";
// import SupportRequestAcknowledgmentEmail from "@/emails/support-request-received";
// import WelcomeEmail from "@/emails/welcome-email";
import { SendVerificationRequestParams } from "next-auth/providers/email";
import { sendEmail } from "./send-email";

export const SENDER_DOMAIN = "snappa.dev";

export const emailService = {
  sendWelcomeEmail: async (params: { email: string; name?: string }) => {
    // await sendEmail({
    //   component: WelcomeEmail,
    //   receiver: params.email,
    //   subject: `Welcome to Snappa.dev`,
    //   props: {
    //     userName: params.name,
    //     email: params.email,
    //   },
    //   senderEmail: "notifications@snappa.dev",
    //   senderName: "Snappa.dev",
    // });
  },
  sendMagicLinkEmail: async (params: SendVerificationRequestParams) => {
    console.log("Sending magic link email to:", params);
    // await sendEmail({
    //   component: MagicLinkEmail,
    //   receiver: params.identifier,
    //   subject: "Your Snappa.dev magic link",
    //   props: {
    //     magicLink: params.url,
    //   },
    //   senderEmail: process.env.BREVO_SENDER_EMAIL || "no-reply@snappa.dev",
    //   senderName: "Snappa",
    // });
  },
  sendChangeEmailRequestEmail: async (params: {
    email: string;
    url: string;
    name: string;
  }) => {
    console.log("Sending change email request email to:", params);
    // await sendEmail({
    //   component: EmailChangeVerificationEmail,
    //   receiver: params.email,
    //   subject: "Your Snappa.dev email change request",
    //   props: {
    //     userName: params.name,
    //     verificationUrl: params.url,
    //     newEmail: params.email,
    //   },
    //   senderEmail: "no-reply@snappa.dev",
    //   senderName: "Snappa.dev",
    // });
  },
  sendEmailChangeConfirmationEmail: async (params: {
    email: string;
    name: string;
  }) => {
    console.log("Sending email change confirmation email to:", params);
    // await sendEmail({
    //   component: EmailChangeConfirmationEmail,
    //   receiver: params.email,
    //   subject: "Your Snappa.dev email has been changed",
    //   props: {
    //     userName: params.name,
    //   },
    //   senderEmail: "no-reply@snappa.dev",
    //   senderName: "Snappa.dev",
    // });
  },
  sendAccountDeletedEmail: async (params: { email: string; name: string }) => {
    // await sendEmail({
    //   component: AccountDeletionEmail,
    //   receiver: params.email,
    //   subject: "Your Snappa.dev account has been deleted",
    //   props: {
    //     userName: params.name,
    //     deletionDate: new Date().toDateString(),
    //   },
    //   senderEmail: "no-reply@snappa.dev",
    //   senderName: "Snappa.dev",
    // });
  },
  sendAdminContactRequestEmail: async (parmas: {
    name: string;
    email: string;
    subject: string;
    message: string;
    type?: "contact" | "support";
  }) => {
    console.log("Sending admin contact request email to:", parmas);
    // await sendEmail({
    //   component: ContactRequestEmail,
    //   receiver: "support@snappa.dev",
    //   senderEmail: "no-reply@snappa.dev",
    //   senderName: "Snappa.dev Contact Form",
    //   props: parmas,
    //   subject: `Snappa.dev - New Contact: ${parmas.subject.substring(0, 100)}`,
    // });
    // if (parmas.type === "contact") {
    //   await sendEmail({
    //     component: SupportRequestAcknowledgmentEmail,
    //     receiver: parmas.email,
    //     subject: `We’ve received your support request.`,
    //     senderEmail: "no-reply@snappa.dev",
    //     senderName: "Snappa.dev Support Team",
    //     props: {
    //       userRequest: parmas.message,
    //       userName: parmas.name,
    //       email: parmas.email,
    //     },
    //   });
    // } else {
    //   await sendEmail({
    //     component: ContactRequestAcknowledgmentEmail,
    //     receiver: parmas.email,
    //     subject: `We’ve received your contact request.`,
    //     senderEmail: "no-reply@snappa.dev",
    //     senderName: "Snappa.dev Contact Team",
    //     props: {
    //       userRequest: parmas.message,
    //       userName: parmas.name,
    //     },
    //   });
    // }
  },
  sendForgotPasswordEmail: async (params: {
    email: string;
    url: string;
    name: string;
  }) => {
    console.log("Sending forgot password email to:", params);
    // await sendEmail({
    //   component: ForgotPasswordEmail,
    //   receiver: params.email,
    //   subject: "Reset your Snappa.dev password",
    //   props: {
    //     userName: params.name,
    //     resetUrl: params.url,
    //     newEmail: params.email,
    //   },
    //   senderEmail: "no-reply@snappa.dev",
    //   senderName: "Snappa.dev",
    // });
  },
  sendPasswordChangeConfirmationEmail: async (params: {
    email: string;
    name: string;
  }) => {
    console.log("Sending password change confirmation email to:", params);
    // await sendEmail({
    //   component: PasswordChangeConfirmationEmail,
    //   receiver: params.email,
    //   subject: "Your Snappa.dev password has been reset",
    //   props: { userName: params.name },
    //   senderEmail: "no-reply@snappa.dev",
    //   senderName: "Snappa.dev",
    // });
  },
};
