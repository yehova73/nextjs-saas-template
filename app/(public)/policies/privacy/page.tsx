import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Snappa.dev handles account information, issue reports, website-widget data, and related services.",
  alternates: {
    canonical: "/policies/privacy",
  },
  openGraph: {
    title: "Privacy Policy | Snappa.dev",
    description:
      "Understand how Snappa.dev handles personal information and data submitted through its issue-reporting service.",
    url: "https://snappa.dev/policies/privacy",
    siteName: "Snappa.dev",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Privacy Policy | Snappa.dev",
    description:
      "Understand how Snappa.dev handles personal information and data submitted through its issue-reporting service.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const PrivacyPolicyPage: React.FC = () => (
  <div className="max-w-6xl mx-auto prose">
    <h1>Privacy Policy</h1>
    <p>
      <strong>Effective Date:</strong> December 5, 2026
    </p>
    <p>
      <strong>Last Updated:</strong> December 5, 2026
    </p>
    <p>
      This Privacy Policy explains how Snappa.dev (&ldquo;Snappa.dev,&rdquo;
      &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) handles
      personal information when you use our website, application,
      issue-reporting widget, and related services (the &ldquo;Service&rdquo;).
    </p>

    <h2>1. Who Is Responsible for Your Information</h2>
    <p>
      Snappa.dev is a service name operated by an individual and is not a
      separate legal entity. For account, billing, support, and security
      information, the operator determines the purposes and means of processing.
      Contact details are provided at the end of this Policy.
    </p>
    <p>
      When a customer uses the Snappa.dev widget on its website, that customer
      generally decides why and how visitor information is collected. The
      customer is responsible for providing required notices and obtaining any
      permissions or consents required for that collection. Snappa.dev processes
      that information to provide the Service on the customer&apos;s
      instructions.
    </p>

    <h2>2. Information We Collect</h2>
    <p>
      The information collected depends on how you use the Service and how a
      customer configures its widget and project.
    </p>
    <ul>
      <li>
        <strong>Account and organization information:</strong> Name, email
        address, password credentials stored in protected form, profile image,
        authentication and session information, organization and project
        details, membership and invitation records, and subscription status.
        If you sign in with Google, we receive the profile information Google
        makes available for authentication, such as your name, email address,
        and profile image.
      </li>
      <li>
        <strong>Issue reports and related content:</strong> Issue titles and
        descriptions, comments, reporter-provided name and email, custom fields
        or metadata, and information submitted through a customer&apos;s configured
        widget.
      </li>
      <li>
        <strong>Website, device, and diagnostic information:</strong> Depending
        on the customer&apos;s configuration and enabled features, this may include
        page and website URLs, browser and operating-system details, language,
        timezone, screen or viewport details, user agent, IP address, and other
        metadata supplied by the widget.
      </li>
      <li>
        <strong>Attachments and telemetry:</strong> A report may include
        screenshots or other images, audio or video, session replay, console
        logs, network events, and annotations. Audio or video may be processed
        to create a transcript when transcription is enabled. Some subscription
        plans offer data masking for captures; masking is configurable and does
        not guarantee that every personal detail will be removed.
      </li>
      <li>
        <strong>Support and contact information:</strong> If you contact us or
        submit feedback, we receive the name, email address, message, and other
        details you choose to provide.
      </li>
      <li>
        <strong>Billing information:</strong> Payments are handled by Stripe.
        We receive subscription and transaction-related information, such as
        plan and payment status. Stripe processes payment details under its own
        privacy terms; we do not receive your full payment-card number.
      </li>
      <li>
        <strong>Usage and security information:</strong> Our hosting and
        analytics services may process technical information such as
        application requests, page visits, device or browser details, and
        timestamps for service operation, analytics, and security.
      </li>
    </ul>

    <h2>3. How We Use Information</h2>
    <ul>
      <li>To provide, maintain, and secure the Service and user accounts.</li>
      <li>
        To receive, display, organize, and manage issue reports, comments,
        attachments, and telemetry submitted through customer projects.
      </li>
      <li>
        To process audio or video for transcription through AWS Transcribe when
        that feature is enabled.
      </li>
      <li>
        To manage subscriptions and payments, and to send transactional emails
        such as authentication links, account notices, and service messages.
      </li>
      <li>
        To respond to support requests, investigate service problems, and
        prevent misuse or unauthorized access.
      </li>
      <li>
        To understand use of the Service through Vercel Analytics, which is
        currently enabled.
      </li>
      <li>
        To comply with applicable legal obligations and establish or defend
        legal claims.
      </li>
    </ul>
    <p>
      We do not send customer content to third-party generative AI services.
      Audio or video submitted for transcription may be sent to AWS Transcribe
      for that purpose.
    </p>

    <h2>4. Legal Bases for Processing</h2>
    <p>
      Where data protection laws such as the GDPR apply, we rely on the legal
      basis appropriate to the particular processing activity. This may include
      performing our contract with you, complying with a legal obligation,
      pursuing legitimate interests in operating and securing the Service, or
      consent where required by law. For visitor information collected through
      a customer&apos;s widget, the customer is responsible for determining and
      communicating the applicable legal basis.
    </p>
    <p>
      Vercel Analytics is active in the application. We have not identified a
      consent-management control in the current application code. Analytics
      practices and any required consent or opt-out controls should be
      assessed for the locations where the Service is offered.
    </p>

    <h2>5. Service Providers and Disclosures</h2>
    <p>
      We use service providers to operate the Service. They process information
      for the purposes described in this Policy and as needed to provide their
      services.
    </p>
    <table>
      <thead>
        <tr>
          <th>Provider</th>
          <th>Purpose</th>
          <th>Information involved</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Vercel</td>
          <td>Application hosting, database hosting, and analytics</td>
          <td>Account and application data, service requests, and analytics data</td>
        </tr>
        <tr>
          <td>Cloudflare R2</td>
          <td>Object storage for submitted files and telemetry</td>
          <td>Attachments and related file data</td>
        </tr>
        <tr>
          <td>Amazon Web Services</td>
          <td>Audio/video transcription processing</td>
          <td>Audio or video submitted for transcription</td>
        </tr>
        <tr>
          <td>Stripe</td>
          <td>Subscription billing and payment processing</td>
          <td>Billing, subscription, and transaction information</td>
        </tr>
        <tr>
          <td>Brevo</td>
          <td>Transactional email delivery</td>
          <td>Email address and information needed to deliver account or service emails</td>
        </tr>
        <tr>
          <td>Google</td>
          <td>Optional Google sign-in</td>
          <td>Authentication and profile information made available by Google</td>
        </tr>
      </tbody>
    </table>
    <p>
      We may also disclose information when required by law, to protect the
      rights and security of users or the Service, or in connection with a
      business transfer. We do not use customer content for advertising.
    </p>

    <h2>6. Cookies and Analytics</h2>
    <p>
      The Service uses cookies or similar browser storage needed for
      authentication, security, and interface preferences. Vercel Analytics is
      also enabled to measure use of the Service. The exact browser technologies
      and information processed may depend on the provider&apos;s current
      implementation and our configuration.
    </p>
    <p>
      We do not currently use marketing emails or marketing cookies. If you
      disable essential browser storage, some parts of the Service may not work
      correctly. Where applicable law requires consent for analytics or other
      non-essential technologies, the required consent should be obtained
      before they are used.
    </p>

    <h2>7. Data Retention and Deletion</h2>
    <ul>
      <li>
        <strong>Telemetry:</strong> Session replay, console-log, and network
        event files are retained for 30, 60, or 90 days according to the
        customer&apos;s subscription plan, then removed through the configured
        cleanup process.
      </li>
      <li>
        <strong>Project information and other submitted files:</strong> These
        are retained while the project remains active. Deleting a project
        deletes its associated project data; associated stored files are removed
        through a separately configured storage lifecycle process.
      </li>
      <li>
        <strong>Account, support, and billing records:</strong> We retain these
        for as long as needed to provide the Service, respond to requests,
        maintain security, and meet applicable legal obligations. Stripe may
        retain payment records under its own policies and legal obligations.
      </li>
    </ul>
    <p>
      To request access to, correction of, or deletion of personal information
      that you provided directly to us, contact{" "}
      <a href="mailto:support@snappa.dev">support@snappa.dev</a>. If information
      was submitted to a customer project, you may also need to contact that
      customer, who controls the relevant project.
    </p>

    <h2>8. International Processing</h2>
    <p>
      The Service is offered to users in all countries. Our providers may
      process information in countries other than the country where you are
      located, and privacy laws in those countries may differ. Where applicable
      law requires safeguards for an international transfer, we use the
      transfer mechanisms required by that law and available under our
      arrangements with the relevant provider.
    </p>

    <h2>9. Your Privacy Rights</h2>
    <p>
      Depending on where you live and the applicable law, you may have the right
      to request access to, correction of, or deletion of your personal
      information; to restrict or object to certain processing; to receive
      information in a portable format; or to withdraw consent where processing
      is based on consent. You may also have the right to complain to your
      local data protection authority.
    </p>
    <p>
      To exercise a right, email{" "}
      <a href="mailto:support@snappa.dev">support@snappa.dev</a>. We may need to
      verify your identity and may be unable to fulfill a request where an
      exception or legal obligation applies. If you are a visitor to a
      customer&apos;s website, contact that customer about information collected
      through its widget.
    </p>

    <h2>10. Security</h2>
    <p>
      We use technical and organizational measures designed to protect
      information against unauthorized access, alteration, disclosure, or
      destruction. No method of transmission or storage is completely secure,
      and we cannot guarantee absolute security.
    </p>

    <h2>11. Children&apos;s Privacy</h2>
    <p>
      The Service is designed for product teams and is not directed to children.
      We do not knowingly seek personal information directly from children. If
      you believe a child has provided personal information to us, contact{" "}
      <a href="mailto:support@snappa.dev">support@snappa.dev</a>.
    </p>

    <h2>12. Changes to This Policy</h2>
    <p>
      We may update this Policy when our practices, the Service, or applicable
      requirements change. We will post the revised Policy here and update the
      date above. If a change requires additional notice under applicable law,
      we will provide that notice.
    </p>

    <h2>13. Contact</h2>
    <p>
      For privacy questions or requests, contact the Snappa.dev operator at{" "}
      <a href="mailto:support@snappa.dev">support@snappa.dev</a>. You can also
      use our <Link href="/contact">contact page</Link>.
    </p>
  </div>
);

export default PrivacyPolicyPage;
