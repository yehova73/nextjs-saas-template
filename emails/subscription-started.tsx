import { Button, Text } from "@react-email/components";
import { EmailContainer } from "./email-container";
import { emailStyles } from "./styles";

interface SubscriptionStartedEmailProps {
  planName: string;
  userName?: string;
}

export default function SubscriptionStartedEmail({
  planName = "Pro",
  userName,
}: SubscriptionStartedEmailProps) {
  return (
    <EmailContainer
      reason={`You're receiving this because your Snappa.dev ${planName} subscription is now active.`}
      preview={`Your Snappa.dev ${planName} subscription is now active.`}
      title="Subscription Activated"
    >
      <Text style={emailStyles.text}>
        {userName ? `Hi ${userName},` : "Hi,"}
      </Text>
      <Text style={emailStyles.text}>
        Thank you for subscribing to the <strong>{planName} plan</strong>. Your
        subscription is active and your plan features are ready to use.
      </Text>

      <Text style={emailStyles.text}>
        Visit your dashboard to start using Snappa.
      </Text>

      <Button href="https://snappa.dev/dashboard" style={emailStyles.button}>
        Open your dashboard
      </Button>

      <Text style={{ fontSize: "14px", color: "#666", marginTop: "24px" }}>
        Thank you for choosing Snappa.
        <br />— The Snappa.dev Team
      </Text>
    </EmailContainer>
  );
}
