import {
  Button,
  Text,
  Hr,
} from "@react-email/components";
import { emailStyles } from "./styles";
import { EmailContainer } from "./email-container";
import { appName, supportEmail } from "./brand";

export default function PasswordChangeConfirmationEmail({
  userName,
}: {
  userName?: string;
}) {
  return (
    <EmailContainer
      reason={`You're receiving this because you recently updated your ${appName} password.`}
      preview={`Your ${appName} password has been changed.`}
      title="Password Changed"
      hideUnsubscribe
    >
      <Text>Hi{userName ? ` ${userName}` : ""},</Text>
      <Text style={emailStyles.text}>
        This is a confirmation that your {appName} password was successfully
        changed.
      </Text>

      <Text style={emailStyles.text}>
        If you requested this change, no further action is needed.
      </Text>

      <Text style={emailStyles.text}>
        If you did <strong>not</strong> request this change, please contact our
        support team immediately.
      </Text>

      <Button href={`mailto:${supportEmail}`} style={emailStyles.button}>
        Contact Support
      </Button>

      <Hr style={emailStyles.hr} />

      <Text style={emailStyles.footer}>
        For security, do not share your password. We will never ask for your
        password by email.
      </Text>

      <Text style={emailStyles.footer}>
        Support email:{" "}
        <a
          href={`mailto:${supportEmail}`}
          style={{ color: "#0662adff", textDecoration: "underline" }}
        >
          {supportEmail}
        </a>
      </Text>
    </EmailContainer>
  );
}
