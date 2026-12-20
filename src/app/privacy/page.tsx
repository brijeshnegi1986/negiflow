import type { Metadata } from "next";
import { LegalPageShell, LegalSection } from "@/components/LegalPageShell";
import { pageMetadata } from "@/lib/seo";
import { CONSOLE_PRIVACY_URL, PRIVACY_PATH } from "@/lib/routes";
import { LEGAL_LAST_UPDATED, formatLegalDate } from "@/lib/legal";
import { CookiePreferencesTrigger } from "@/components/cookie-consent/CookiePreferencesTrigger";

export const metadata: Metadata = pageMetadata(PRIVACY_PATH, "Privacy Policy", "How NegiFlow collects, uses and protects your information.");

export default function PrivacyPage() {
  return (
    <LegalPageShell
      eyebrow="Legal"
      title="Privacy Policy"
      lastUpdated={formatLegalDate(LEGAL_LAST_UPDATED.privacy)}
    >
      <LegalSection title="The short version">
        <p>
          NegiFlow is an independent practice, not a large organisation with
          a data-processing operation to match. This policy covers this
          website, negiflow.com: what it collects when you get in touch, and
          what runs in your browser.
        </p>
        <p>
          <strong>If you have a NegiFlow account, read the product&rsquo;s own
          policy as well.</strong> Automated Social Post connects your social
          channels and handles the posts you write in it, so what it collects,
          how long it keeps it and how you remove it are set out where you
          actually use it, at{" "}
          <a
            href={CONSOLE_PRIVACY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-action underline underline-offset-2"
          >
            console.negiflow.com/privacy
          </a>
          . Where the two overlap, that one governs the product.
        </p>
        <p>
          Across both, the same rules hold: your content is used to do the
          thing you asked for and nothing else. It is protected with
          encryption and restricted access, is only sent to an AI provider to
          carry out a step you set up, is never sold, is never used for
          advertising, and is never used to train AI models.
        </p>
        <p>
          The sections below about Google user data apply where an automation
          we have built for you connects a Google account, such as Gmail or
          Calendar, on your instruction.
        </p>
      </LegalSection>

      <LegalSection title="Social channels in Automated Social Post">
        <p>
          Automated Social Post publishes to your own LinkedIn profile,
          Facebook Pages and Instagram professional accounts. Connecting a
          channel means authorising NegiFlow through that platform&rsquo;s own
          consent screen, which tells you what access you are granting. We ask
          for what is needed to write and publish posts on your behalf, and
          nothing is published until you have approved it.
        </p>
        <p>
          You can disconnect a channel at any time, from the Connectors screen
          in the app or from the platform&rsquo;s own app settings. The detail
          of what is stored against a connected channel, and how long it is
          kept, is in the{" "}
          <a
            href={CONSOLE_PRIVACY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-action underline underline-offset-2"
          >
            product privacy policy
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="What we collect">
        <p>
          When you use the contact form, we collect the information you
          choose to submit: your name, email address, company (if given) and
          the message describing what you&rsquo;re trying to solve. That
          information is sent so we can read and reply to you.
        </p>
        <p>
          Beyond the contact form, we don&rsquo;t build a profile of
          visitors, and we don&rsquo;t know who&rsquo;s browsing unless you
          choose to tell us via the form. See &ldquo;Cookies&rdquo; below for
          what runs in your browser.
        </p>
      </LegalSection>

      <LegalSection title="Google user data in a NegiFlow automation">
        <p>
          When you connect a Google account to the NegiFlow app, Google asks
          you to approve the permissions listed below. The app requests only
          the permissions each connection needs:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Basic profile information</strong> (your name, email
            address and profile picture). This is requested whenever you
            connect a Google service, including Gmail, Google Calendar,
            Google Drive, Google Docs, Google Sheets and YouTube. We use it to
            identify which Google account is connected to your workspace.
          </li>
          <li>
            <strong>Google Calendar events</strong>, when you connect Google
            Calendar for the Booking Agent. This lets the app view and manage
            events on your calendars, so bookings can be checked against your
            availability and added to your calendar.
          </li>
          <li>
            <strong>Gmail (read, compose, send and label)</strong>, when you
            connect Gmail for the Inbox Agent. The app reads new incoming
            messages to classify them (for example, a booking request, quote
            request, support question or invoice) and extract the details
            your workflow needs. It applies Gmail labels to sort and route
            messages, creates draft replies, and sends replies from your
            account. You choose which types of message can be answered
            automatically. Every other reply stays as a draft until someone
            on your team approves it. The app never permanently deletes your
            email.
          </li>
        </ul>
        <p>
          The app does not currently read your Drive, Docs, Sheets or
          YouTube content. If we add a feature that
          needs broader access, we&rsquo;ll ask for that permission
          separately, explain it here first, and only use it for that
          feature.
        </p>
      </LegalSection>

      <LegalSection title="How we use Google user data">
        <p>
          Google user data is used only to provide the user-facing features
          of the NegiFlow app that you choose to use: showing which accounts
          are connected, and running the automations you&rsquo;ve set up.
        </p>
        <p>We do not:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>sell Google user data, or transfer it for advertising, retargeting or interest-based ads;</li>
          <li>use Google user data to develop, improve or train generalised AI or machine-learning models;</li>
          <li>use Google user data to determine creditworthiness or for lending purposes;</li>
          <li>allow humans to read Google user data, unless you give explicit consent (for example, to investigate a support issue), it&rsquo;s necessary for security purposes, it&rsquo;s required to comply with the law, or the data has been aggregated and anonymised for internal operations.</li>
        </ul>
        <p>
          NegiFlow&rsquo;s use and transfer of information received from
          Google APIs to any other app will adhere to the{" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-action underline underline-offset-2"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>
      </LegalSection>

      <LegalSection title="AI processing">
        <p>
          Some automation steps use an AI model, for example to understand a
          booking enquiry, extract its details or draft a reply. For those
          steps, only the content needed for that step is sent to the AI
          model provider configured for your workspace:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Anthropic (default).</strong> Content is processed through{" "}
            <a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener noreferrer" className="text-action underline underline-offset-2">
              Anthropic
            </a>
            &rsquo;s Claude API. Under Anthropic&rsquo;s commercial terms,
            content sent through its API is not used to train its models.
          </li>
          <li>
            <strong>Your own provider.</strong> If you connect your own AI
            provider account using your own API key, content for those steps
            is sent to that provider instead. It is processed under your
            agreement with them, and you&rsquo;re responsible for choosing a
            provider whose terms suit your data.
          </li>
        </ul>
        <p>
          The AI output is returned to your workflow. NegiFlow does not use
          it, or the content sent, to train AI models. Where an automation
          step involves Google user data, that transfer is made only to
          provide the feature you&rsquo;ve set up, and in line with the
          Limited Use requirements above.
        </p>
      </LegalSection>

      <LegalSection title="How we protect Google user data">
        <p>
          We treat Google user data, and the credentials used to access it,
          as sensitive data. The protections in place are:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Encryption in transit.</strong> All traffic between your
            browser, the NegiFlow app, Google&rsquo;s APIs and AI model
            providers uses HTTPS with TLS encryption.
          </li>
          <li>
            <strong>Encrypted OAuth tokens.</strong> The access and refresh
            tokens that let the app act on your Google account are encrypted
            with authenticated symmetric encryption before they are stored,
            and are never stored in plain text. The encryption key is kept
            separately from the database.
          </li>
          <li>
            <strong>Encryption at rest.</strong> App data is stored in a
            managed database that is encrypted at rest.
          </li>
          <li>
            <strong>Encrypted API keys.</strong> If you connect your own AI
            provider, your API key is encrypted before it is stored and is
            never shown in full again.
          </li>
          <li>
            <strong>Restricted access.</strong> Access to production systems
            and data is limited to authorised NegiFlow personnel who need it
            to operate the service, and administrator accounts are protected
            with multi-factor authentication.
          </li>
          <li>
            <strong>Data minimisation.</strong> We request only the
            permissions a connection needs, and we don&rsquo;t keep copies of
            your Google content (see below).
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Storing, keeping and deleting Google user data">
        <p>
          We store only what the app needs to keep your accounts connected:
          your encrypted OAuth tokens, the permissions you granted, and
          minimal account details such as your Google account email address
          and connection status. Email and calendar content is processed
          while an automation runs, and we don&rsquo;t keep a copy of it
          afterwards. The labels, drafts and replies the app creates stay in
          your own Gmail account, where you control them.
        </p>
        <p>
          When you disconnect a Google account from the NegiFlow app, or ask
          us to close your account, the stored tokens and associated account
          details are deleted. You can also revoke NegiFlow&rsquo;s access at
          any time from your{" "}
          <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer" className="text-action underline underline-offset-2">
            Google Account permissions page
          </a>
          . To request deletion of any data we hold, email{" "}
          <a href="mailto:hello@negiflow.com" className="text-action underline underline-offset-2">
            hello@negiflow.com
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="Cookies">
        <p>
          This site sets one cookie: a preference cookie
          (<code>negiflow_cookie_consent</code>) that remembers your cookie
          choice so we don&rsquo;t ask again on every visit. It doesn&rsquo;t
          identify you and isn&rsquo;t used for tracking.
        </p>
        <p>
          With your permission, we also use{" "}
          <a
            href="https://vercel.com/docs/analytics"
            target="_blank"
            rel="noopener noreferrer"
            className="text-action underline underline-offset-2"
          >
            Vercel Analytics
          </a>{" "}
          to understand which pages are useful. It&rsquo;s cookie-free and
          doesn&rsquo;t collect personal information, and it only runs if you
          accept optional cookies. You can change your choice at any time.
        </p>
        <p>
          <CookiePreferencesTrigger className="text-action! underline underline-offset-2" />
        </p>
      </LegalSection>

      <LegalSection title="How we use it">
        <p>
          Contact form submissions are used only to respond to your enquiry
          and to keep track of the conversation that follows. We don&rsquo;t
          use it for marketing lists, and we don&rsquo;t sell, rent or share
          it with third parties.
        </p>
      </LegalSection>

      <LegalSection title="How long we keep it">
        <p>
          We keep enquiry information for as long as it&rsquo;s relevant to
          an ongoing or potential working relationship. If you&rsquo;d like
          your information deleted at any point, email{" "}
          <a
            href="mailto:hello@negiflow.com"
            className="text-action underline underline-offset-2"
          >
            hello@negiflow.com
          </a>{" "}
          and we&rsquo;ll take care of it.
        </p>
      </LegalSection>

      <LegalSection title="Third parties">
        <p>
          We may use standard infrastructure providers to host this site and
          the app, store app data and send email (for example, a hosting
          platform, a managed database or an email delivery service). These
          providers process data on our behalf under their own security
          practices; we don&rsquo;t hand your information to anyone beyond
          what&rsquo;s required to run the site and the app and to respond
          to you.
        </p>
        <p>
          Google user data is not shared with any third party, except the
          infrastructure providers that host the app and its database on our
          behalf, the AI model provider used for your workspace (see
          &ldquo;AI processing&rdquo;), or where required by law.
        </p>
      </LegalSection>

      <LegalSection title="Your rights">
        <p>
          You can ask what information we hold about you, ask us to correct
          it, or ask us to delete it, at any time. Reach out to{" "}
          <a
            href="mailto:hello@negiflow.com"
            className="text-action underline underline-offset-2"
          >
            hello@negiflow.com
          </a>{" "}
          and we&rsquo;ll respond directly.
        </p>
      </LegalSection>

      <LegalSection title="Changes">
        <p>
          If this policy changes in any meaningful way, we&rsquo;ll update
          this page and the date at the top of it.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Questions about this policy can go to{" "}
          <a
            href="mailto:hello@negiflow.com"
            className="text-action underline underline-offset-2"
          >
            hello@negiflow.com
          </a>
          .
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
