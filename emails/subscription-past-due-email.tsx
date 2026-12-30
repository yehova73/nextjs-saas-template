import { Text, Button } from "@react-email/components";
import { emailStyles } from "./styles";
import { EmailContainer } from "./email-container";

interface SubscriptionPastDueEmailProps {
  userName?: string;
  billingPortalUrl: string;
}

export default function SubscriptionPastDueEmail({
  userName,
  billingPortalUrl,
}: SubscriptionPastDueEmailProps) {
  return (
    <EmailContainer
      reason="You're receiving this because a payment for your Snappa.dev organization subscription failed."
      preview="Update your payment method to avoid interruption to paid features."
      title="Payment needs attention"
      hideUnsubscribe
    >
      <Text style={emailStyles.text}>
        {userName ? `Hi ${userName},` : "Hi,"}
      </Text>

      <Text style={emailStyles.text}>
        We couldn&apos;t process a recent payment for your organization&apos;s
        Snappa.dev subscription. The subscription is past due.
      </Text>

      <Text style={emailStyles.text}>
        Please use Stripe&apos;s secure billing portal to review your billing
        details and update your payment method. Paid features may be limited
        while the subscription remains unpaid.
      </Text>

      <Button href={billingPortalUrl} style={emailStyles.button}>
        Update payment method
      </Button>

      <Text style={emailStyles.text}>
        If you aren&apos;t an organization billing admin, please ask an
        organization admin to update the payment method. If you have already
        resolved the payment issue, no further action may be needed.
      </Text>

      <Text style={{ fontSize: "14px", color: "#666", marginTop: "24px" }}>
        — Snappa.dev Billing
      </Text>
    </EmailContainer>
  );
}
