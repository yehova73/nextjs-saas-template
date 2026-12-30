import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms governing use of Snappa.dev, an issue-reporting and feedback platform for product teams.",
  alternates: {
    canonical: "/policies/terms",
  },
  openGraph: {
    title: "Terms of Service | Snappa.dev",
    description:
      "Terms governing use of Snappa.dev, an issue-reporting and feedback platform for product teams.",
    url: "https://snappa.dev/policies/terms",
    siteName: "Snappa.dev",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Terms of Service | Snappa.dev",
    description:
      "Terms governing use of Snappa.dev, an issue-reporting and feedback platform for product teams.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const TermsAndConditionsPage: React.FC = () => (
  <div className="max-w-6xl mx-auto prose">
    <h1>Terms of Service</h1>
    <p>
      <strong>Effective Date:</strong> December 5, 2026
    </p>
    <p>
      <strong>Last Updated:</strong> December 5, 2026
    </p>
    <p>
      These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use
      of Snappa.dev, including its website, application, embedded issue-reporting
      widget, and related services (the &ldquo;Service&rdquo;). By creating an
      account, accessing, or using the Service, you agree to these Terms. If you
      do not agree, do not use the Service.
    </p>
    <p>
      Snappa.dev is a service name operated by an individual and is not a
      separate legal entity. In these Terms, &ldquo;Snappa.dev,&rdquo;
      &ldquo;we,&rdquo; &ldquo;us,&rdquo; and &ldquo;our&rdquo; refer to the
      operator of the Service. Contact details are provided at the end of these
      Terms.
    </p>

    <h2>1. Customers and Authorized Users</h2>
    <p>
      A &ldquo;Customer&rdquo; is the individual or organization that creates
      an account, subscribes to the Service, or otherwise uses it to manage
      projects. If you use the Service on behalf of an organization, you
      represent that you have authority to bind that organization to these
      Terms. If you do not have that authority, you must use the Service in your
      individual capacity.
    </p>
    <p>
      An &ldquo;Authorized User&rdquo; is a person whom a Customer or its
      administrator permits to access the Customer&apos;s organization or
      projects. Customers are responsible for their Authorized Users&apos;
      compliance with these Terms and for managing their access.
    </p>
    <p>
      These Terms apply to Customers and Authorized Users using the Snappa.dev
      account and project features. A person submitting a report through a
      Customer&apos;s website widget is interacting with that Customer&apos;s
      website; the Customer is responsible for presenting any terms and
      privacy notices that apply to that interaction.
    </p>

    <h2>2. Eligibility and Accounts</h2>
    <ul>
      <li>
        You must be legally capable of entering into a binding agreement in
        your jurisdiction. The Service is designed for product teams and is
        not directed to children.
      </li>
      <li>
        You must provide accurate account information and keep it current.
        Authentication may be provided using a password, Google sign-in, or
        email-based authentication.
      </li>
      <li>
        You are responsible for protecting your account credentials and for
        activity under your account. Notify us promptly if you suspect
        unauthorized access.
      </li>
      <li>
        Organization administrators may manage members, roles, project access,
        and Customer Content in accordance with the permissions available in
        the Service.
      </li>
    </ul>

    <h2>3. The Service and Customer Responsibilities</h2>
    <p>
      Snappa.dev provides tools for product teams to receive and manage issue
      reports and feedback from websites, including through an embeddable
      widget. Depending on the project configuration and subscription plan,
      submissions may include descriptions, comments, screenshots, audio or
      video, session replay, console logs, network events, and browser or page
      metadata. Audio or video may be processed by AWS Transcribe when
      transcription is enabled.
    </p>
    <p>As a Customer, you are responsible for:</p>
    <ul>
      <li>
        Your use of the Service and the information, instructions, or materials
        you and your Authorized Users submit, upload, or configure.
      </li>
      <li>
        Having the rights and legal basis needed to collect and provide
        information through your widget, including personal information about
        website visitors.
      </li>
      <li>
        Providing visitors and Authorized Users with any required notices and
        obtaining any required permissions or consents before collecting
        information or enabling recording, replay, audio, video, or diagnostic
        capture.
      </li>
      <li>
        Configuring the widget and any available data-masking features
        appropriately, testing those settings, and avoiding the collection of
        information that is not needed for your purposes.
      </li>
      <li>
        Protecting project credentials and API keys, setting appropriate
        authorized website origins, and maintaining the security of your
        websites and systems.
      </li>
      <li>
        Complying with laws and third-party rights that apply to your
        websites, content, and use of the Service.
      </li>
    </ul>
    <p>
      You must not use the Service unlawfully, interfere with or disrupt the
      Service or its infrastructure, attempt unauthorized access, introduce
      malicious code, bypass plan limits or security controls, or use the
      Service to infringe another person&apos;s rights. You must not reverse
      engineer or attempt to obtain the source code of the Service except where
      applicable law permits this restriction to be waived.
    </p>

    <h2>4. Customer Content and Privacy</h2>
    <p>
      &ldquo;Customer Content&rdquo; means information or materials submitted
      to or generated in a Customer&apos;s account or projects, including issue
      reports, comments, attachments, telemetry, and metadata. As between you
      and Snappa.dev, you retain your rights in Customer Content.
    </p>
    <p>
      You grant Snappa.dev a limited, non-exclusive, worldwide license to host,
      store, reproduce, transmit, display, and otherwise process Customer
      Content as necessary to provide, maintain, secure, and support the
      Service; to follow your configuration and instructions; and to comply
      with law. This includes using service providers described in our{" "}
      <Link href="/policies/privacy">Privacy Policy</Link>. We do not send
      Customer Content to third-party generative AI services. Audio or video
      may be sent to AWS Transcribe when you enable transcription.
    </p>
    <p>
      Customers generally determine the purposes and means of processing
      information submitted through their projects and are responsible for
      applicable privacy obligations. Snappa.dev processes that information to
      provide the Service. If applicable law requires a separate data
      processing agreement, contact us at{" "}
      <a href="mailto:support@snappa.dev">support@snappa.dev</a>.
    </p>
    <p>
      Our handling of personal information is also described in the{" "}
      <Link href="/policies/privacy">Privacy Policy</Link>.
    </p>

    <h2>5. Subscriptions, Fees, and Payment</h2>
    <ul>
      <li>
        Some features require a paid subscription. The applicable plan,
        features, limits, billing interval, price, and currency are shown in
        the Service or at checkout when you subscribe.
      </li>
      <li>
        Paid subscriptions are billed in advance and renew automatically for
        successive billing intervals unless canceled before renewal. You
        authorize the payment method you provide to be charged the amounts
        shown at checkout, including applicable taxes or charges shown there.
      </li>
      <li>
        Stripe processes payments. Your use of payment services may also be
        subject to Stripe&apos;s terms and privacy practices.
      </li>
      <li>
        An organization administrator with billing permission may manage the
        organization&apos;s subscription. You can cancel through the billing
        settings available in the Service. Cancellation takes effect at the
        end of the current billing period, and the subscription will not renew
        after that period.
      </li>
      <li>
        Fees already paid are non-refundable except where applicable law
        requires a refund or we agree otherwise in writing. Canceling a
        subscription does not automatically delete the organization, projects,
        or Customer Content.
      </li>
      <li>
        We may change prices or plan features for future billing periods. We
        will provide notice of material price changes before they take effect.
        A plan change may affect features, limits, or charges as shown when the
        change is made.
      </li>
      <li>
        If a payment is overdue or fails, we may restrict or suspend paid
        features after providing notice where reasonably practicable and as
        permitted by law.
      </li>
    </ul>

    <h2>6. Third-Party Services</h2>
    <p>
      The Service may rely on third-party products, hosting, storage, email,
      payment, authentication, transcription, or optional integrations. Those
      services are provided by their respective providers and may be subject
      to separate terms and privacy notices. Snappa.dev is not responsible for
      third-party services that it does not control. If you connect or enable a
      third-party integration, you authorize the related exchange of
      information needed to provide that integration and are responsible for
      your use of the third party&apos;s service.
    </p>

    <h2>7. Snappa.dev Intellectual Property</h2>
    <p>
      Snappa.dev and its licensors retain all rights in the Service, including
      its software, design, branding, and related intellectual property. We
      grant you a limited, non-exclusive, non-transferable, revocable right to
      access and use the Service during your permitted use of it, subject to
      these Terms. No other rights are granted.
    </p>
    <p>
      If you provide suggestions or feedback about the Service, you grant us a
      worldwide, perpetual, royalty-free right to use that feedback to operate
      or improve the Service, without obligation to you.
    </p>

    <h2>8. Availability and Changes</h2>
    <p>
      We may update, modify, suspend, or discontinue features of the Service.
      We will provide notice of material changes where reasonably practicable
      and where required by law. We do not guarantee that the Service will
      always be available, uninterrupted, error-free, or compatible with every
      browser, website, or third-party system.
    </p>

    <h2>9. Suspension and Termination</h2>
    <p>
      You may stop using the Service at any time. A Customer may cancel a paid
      subscription as described in Section 5. We may suspend or terminate
      access if you materially breach these Terms, fail to pay amounts due,
      create a security or legal risk, or if we are required to do so by law.
      Where reasonably practicable, we will provide notice and an opportunity
      to address the issue before suspension or termination.
    </p>
    <p>
      When a project is deleted, its associated project data is deleted and
      associated stored files are removed through a separately configured
      storage lifecycle process. Other account or billing information may be
      retained as described in the{" "}
      <Link href="/policies/privacy">Privacy Policy</Link> or as required by
      law. If you need help with account deletion or access to your information,
      contact{" "}
      <a href="mailto:support@snappa.dev">support@snappa.dev</a>.
    </p>
    <p>
      Provisions that by their nature should continue after termination will
      remain in effect, including provisions concerning payment obligations,
      intellectual property, disclaimers, limitations of liability,
      indemnification, and disputes.
    </p>

    <h2>10. Disclaimers</h2>
    <p>
      To the maximum extent permitted by law, the Service is provided
      &ldquo;as is&rdquo; and &ldquo;as available.&rdquo; We disclaim
      warranties that the Service will be uninterrupted, error-free, secure,
      compatible with every environment, or fit for a particular purpose.
      Customer Content and widget submissions depend on customer
      configuration, website behavior, and third-party systems; we do not
      guarantee that every report, recording, or item of telemetry will be
      captured or retained.
    </p>
    <p>
      Nothing in these Terms excludes a warranty or right that cannot be
      excluded under applicable law.
    </p>

    <h2>11. Limitation of Liability</h2>
    <p>
      To the maximum extent permitted by law, Snappa.dev will not be liable
      for indirect, incidental, special, consequential, exemplary, or punitive
      damages, or for loss of profits, revenue, business opportunity, goodwill,
      or data, arising out of or related to the Service or these Terms, even
      if advised that such damages were possible.
    </p>
    <p>
      To the maximum extent permitted by law, Snappa.dev&apos;s total
      aggregate liability for claims arising out of or related to the Service
      or these Terms will not exceed the fees you or your organization paid to
      Snappa.dev for the Service during the twelve months immediately before
      the event giving rise to the claim.
    </p>
    <p>
      These limitations do not apply to liability that cannot be limited or
      excluded under applicable law, including liability for fraud or
      intentional misconduct where such limitation is prohibited.
    </p>

    <h2>12. Indemnification</h2>
    <p>
      To the extent permitted by law, you agree to defend and indemnify
      Snappa.dev against third-party claims, losses, and reasonable costs
      arising from Customer Content, your use of the Service in violation of
      law or another person&apos;s rights, or your material breach of these
      Terms. We will give you reasonable notice of a claim and cooperate, at
      your expense, with its defense. You may not settle a claim in a way that
      imposes an obligation or admission on Snappa.dev without our prior
      written consent.
    </p>

    <h2>13. Intellectual Property Complaints</h2>
    <p>
      If you believe material in the Service infringes your intellectual
      property rights, contact{" "}
      <a href="mailto:support@snappa.dev">support@snappa.dev</a> with
      information identifying the material, the rights involved, and how to
      reach you. We may investigate and take action as appropriate, including
      removing material or restricting access.
    </p>

    <h2>14. Changes to These Terms</h2>
    <p>
      We may update these Terms from time to time. We will post the revised
      Terms and update the date above. If a change materially affects your
      rights or obligations, we will provide additional notice where required
      by law. Changes will apply from their stated effective date; if you do
      not agree to the updated Terms, stop using the Service and cancel any
      subscription before its next renewal.
    </p>

    <h2>15. Governing Law and General Terms</h2>
    <p>
      These Terms are governed by the laws of Romania, without regard to its
      conflict-of-laws rules. The competent courts of Romania will have
      jurisdiction over disputes arising from these Terms, subject to any
      mandatory rights or forum protections that apply to consumers under the
      laws of their place of residence.
    </p>
    <ul>
      <li>
        These Terms and the documents they incorporate form the agreement
        between you and Snappa.dev concerning the Service and replace prior
        agreements on that subject.
      </li>
      <li>
        If a provision is found unenforceable, the remaining provisions remain
        in effect. A failure to enforce a provision is not a waiver of the
        right to enforce it later.
      </li>
      <li>
        You may not assign these Terms without our written consent. We may
        assign them as part of a merger, reorganization, or transfer of the
        Service, subject to applicable law.
      </li>
      <li>
        Neither party is responsible for delay or failure caused by events
        beyond its reasonable control, except for payment obligations that
        became due before the event.
      </li>
    </ul>

    <h2>16. Contact</h2>
    <p>
      For questions about these Terms, contact the Snappa.dev operator at{" "}
      <a href="mailto:support@snappa.dev">support@snappa.dev</a> or use the{" "}
      <Link href="/contact">contact page</Link>.
    </p>
  </div>
);

export default TermsAndConditionsPage;
