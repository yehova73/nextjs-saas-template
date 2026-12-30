import { BrevoClient } from "@getbrevo/brevo";
import { render } from "@react-email/render";
import { htmlToText } from "html-to-text";
import type { FC } from "react";

type EmailOptions<T extends object> = {
  component: FC<T>;
  props: T;
  subject: string;
  receiver: string;
  senderEmail: string;
  senderName: string;
};

let brevoClient: BrevoClient | undefined;

function validateSender(senderEmail: string, senderName: string) {
  const email = senderEmail.trim();
  const name = senderName.trim();
  if (!email || !name) {
    throw new Error("A sender email and name are required for every message.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("The email sender address must be valid.");
  }

  return { email, name };
}

export async function sendEmail<T extends object>({
  component,
  props,
  subject,
  receiver,
  senderEmail,
  senderName,
}: EmailOptions<T>): Promise<void> {
  const sender = validateSender(senderEmail, senderName);
  const apiKey = process.env.BREVO_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("BREVO_API_KEY is required for email delivery.");
  }

  const Component = component;
  const html = await render(<Component {...props} />);
  const text = htmlToText(html, {
    wordwrap: 130,
    selectors: [
      { selector: "a", options: { hideLinkHrefIfSameAsText: false } },
      { selector: "img", format: "skip" },
      { selector: "table", format: "block" },
      { selector: "button", format: "block" },
    ],
    preserveNewlines: true,
  });

  brevoClient ??= new BrevoClient({ apiKey });
  await brevoClient.transactionalEmails.sendTransacEmail({
    subject,
    textContent: text,
    htmlContent: html,
    sender,
    to: [{ email: receiver }],
  });
}
