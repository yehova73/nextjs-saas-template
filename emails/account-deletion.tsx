import { Text } from "@react-email/components";
import { EmailContainer } from "./email-container";
import { emailStyles } from "./styles";
import { appName } from "./brand";

interface AccountDeletionEmailProps {
  userName: string;
  deletionDate: string;
}

export default function AccountDeletionEmail({
  userName,
  deletionDate,
}: AccountDeletionEmailProps) {
  return (
    <EmailContainer
      reason={`You're receiving this because your ${appName} account was deleted.`}
      preview={`Your ${appName} account has been deleted.`}
      title="Account deleted"
      hideUnsubscribe
    >
      <Text style={emailStyles.text}>Hi{userName ? ` ${userName}` : ""},</Text>
      <Text style={emailStyles.text}>
        Your account was permanently deleted on {deletionDate}. If you did not
        request this, contact support as soon as possible.
      </Text>
    </EmailContainer>
  );
}
