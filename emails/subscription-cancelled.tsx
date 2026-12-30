import { Button, Text } from "@react-email/components";
import { emailStyles } from "./styles";
import { EmailContainer } from "./email-container";

interface SubscriptionCancellationEmailProps {
  cancelDate: string;
  userName?: string;
  effectiveNow?: boolean;
}

export default function SubscriptionCancellationEmail({
  cancelDate,
  userName,
  effectiveNow = true,
}: SubscriptionCancellationEmailProps) {
  return (
    <EmailContainer
      reason={
        effectiveNow
          ? "You're receiving this because your Snappa.dev subscription has ended."
          : "You're receiving this because cancellation of your Snappa.dev subscription is scheduled."
      }
      preview={
        effectiveNow
          ? `Your Snappa.dev subscription ended on ${cancelDate}.`
          : `Your Snappa.dev subscription is scheduled to end on ${cancelDate}.`
      }
      title={effectiveNow ? "Subscription ended" : "Cancellation scheduled"}
      hideUnsubscribe
    >
      <Text style={emailStyles.text}>Hi{userName ? ` ${userName}` : ""},</Text>

      <Text style={emailStyles.text}>
        {effectiveNow ? (
          <>
            Your organization&apos;s Snappa.dev subscription ended on{" "}
            {cancelDate}. Access to paid plan features has ended.
          </>
        ) : (
          <>
            Your organization&apos;s Snappa.dev subscription is scheduled to
            end on {cancelDate}. Your current plan remains active until then;
            access to paid plan features will end on that date.
          </>
        )}
      </Text>

      <div style={infoSection}>
        <Text style={infoText}>
          Canceling a subscription does not by itself delete your organization
          or project data. Data retention and deletion are described in the{" "}
          <a href="https://snappa.dev/policies/privacy" style={infoLink}>
            Privacy Policy
          </a>
          .
        </Text>
      </div>

      <Text style={emailStyles.text}>
        {effectiveNow ? (
          <>
            If you think this happened by mistake or want to subscribe again,
            you can review billing options in your organization settings.
          </>
        ) : (
          <>
            If you change your mind before {cancelDate}, an organization admin
            with billing access can update the subscription in organization
            settings.
          </>
        )}
      </Text>

      <Button
        href="https://snappa.dev/app/organization-settings"
        style={emailStyles.button}
      >
        Manage billing
      </Button>

      <Text style={{ fontSize: "14px", color: "#666", marginTop: "24px" }}>
        — Snappa.dev
      </Text>
    </EmailContainer>
  );
}

const infoSection = {
  backgroundColor: "#f5f5f4",
  borderRadius: "8px",
  padding: "16px 20px",
  marginTop: "16px",
  marginBottom: "16px",
};

const infoText = {
  color: "#44403c",
  fontSize: "14px",
  lineHeight: "20px",
  margin: 0,
};

const infoLink = {
  color: "#2563eb",
  textDecoration: "underline",
};
