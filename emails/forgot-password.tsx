import { Button, Link, Text } from "@react-email/components";
import { EmailContainer } from "./email-container";
import { emailStyles } from "./styles";

interface ForgotPasswordEmailProps {
  userName?: string;
  resetUrl: string;
  appName: string;
}

export default function ForgotPasswordEmail({
  userName,
  resetUrl,
  appName,
}: ForgotPasswordEmailProps) {
  return (
    <EmailContainer
      title="Reset your password"
      preview={`Reset your ${appName} password`}
      reason={`You're receiving this because you requested a password reset for ${appName}.`}
      hideUnsubscribe
    >
      <Text>Hi{userName ? ` ${userName}` : ""},</Text>
      <Text style={emailStyles.text}>
        Use the link below to choose a new password. This link expires in 24
        hours and can only be used once.
      </Text>
      <Button href={resetUrl} style={emailStyles.button}>
        Reset password
      </Button>
      <Text style={emailStyles.text}>
        If the button doesn&apos;t work, copy and paste this link into your
        browser:
      </Text>
      <Link href={resetUrl} style={{ ...emailStyles.text, ...emailStyles.link }}>
        {resetUrl}
      </Link>
      <Text style={emailStyles.footer}>
        If you didn&apos;t request a password reset, you can safely ignore this
        email.
      </Text>
    </EmailContainer>
  );
}
