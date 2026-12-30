import { Button, Text } from "@react-email/components";
import { EmailContainer } from "./email-container";
import { emailStyles } from "./styles";

interface WelcomeEmailProps {
  userName?: string;
  appName: string;
  dashboardUrl: string;
}

export default function WelcomeEmail({
  userName,
  appName,
  dashboardUrl,
}: WelcomeEmailProps) {
  return (
    <EmailContainer
      preview={`Welcome to ${appName}`}
      title={`Welcome to ${appName}`}
      reason={`You're receiving this because you created a ${appName} account.`}
      hideUnsubscribe
    >
      <Text>Hi{userName ? ` ${userName}` : ""},</Text>
      <Text style={emailStyles.text}>
        Thanks for creating your account. You can sign in and get started from
        your dashboard.
      </Text>
      <Button href={dashboardUrl} style={emailStyles.button}>
        Open your dashboard
      </Button>
      <Text style={emailStyles.footer}>
        If you didn&apos;t create this account, please contact support.
      </Text>
    </EmailContainer>
  );
}
