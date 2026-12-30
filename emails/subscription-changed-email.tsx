import { Button, Text } from "@react-email/components";
import { EmailContainer } from "./email-container";
import { emailStyles } from "./styles";

interface SubscriptionChangeEmailProps {
  oldPlan: string;
  newPlan: string;
  userName?: string;
}

export default function SubscriptionChangeEmail({
  oldPlan = "Starter",
  newPlan = "Ultimate",
  userName,
}: SubscriptionChangeEmailProps) {
  const change = "changed";

  return (
    <EmailContainer
      reason="You're receiving this email because your Snappa.dev subscription was updated."
      preview={`Your Snappa.dev plan changed from ${oldPlan} to ${newPlan}.`}
      title={`Your Snappa.dev plan has been ${change}`}
    >
      <Text style={emailStyles.text}>
        {userName ? `Hi ${userName},` : "Hi,"}
      </Text>

      <Text style={emailStyles.text}>
        Your subscription has been {change} from{" "}
        <strong>{oldPlan}</strong> to <strong>{newPlan}</strong>.
      </Text>

      <Button href="https://snappa.dev/dashboard" style={emailStyles.button}>
        Open your dashboard
      </Button>

      <Text style={emailStyles.text}>
        If you didn&apos;t make this change, reply to this email and we&apos;ll
        help secure your account.
      </Text>

      <Text style={{ color: "#666", fontSize: 14, marginTop: 24 }}>
        — The Snappa.dev Team
      </Text>
    </EmailContainer>
  );
}
