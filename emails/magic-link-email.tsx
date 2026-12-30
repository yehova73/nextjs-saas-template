import { Button, Link, Text } from "@react-email/components";
import { EmailContainer } from "./email-container";
import { emailStyles } from "./styles";

export default function MagicLinkEmail({
  magicLink,
  appName,
}: {
  magicLink: string;
  appName: string;
}) {
  return (
    <EmailContainer
      preview={`Sign in to ${appName}`}
      title="Sign in to your account"
      reason={`You're receiving this because you requested a sign-in link for ${appName}.`}
      hideUnsubscribe
    >
      <Text>This link is unique to your account and can only be used once.</Text>
      <Button href={magicLink} style={emailStyles.button}>
        Sign in to {appName}
      </Button>
      <Text style={emailStyles.text}>
        If the button doesn&apos;t work, copy and paste this link into your
        browser:
      </Text>
      <Link href={magicLink} style={{ ...emailStyles.text, ...emailStyles.link }}>
        {magicLink}
      </Link>
      <Text style={emailStyles.text}>
        If you didn&apos;t request this link, you can safely ignore this email.
      </Text>
    </EmailContainer>
  );
}
