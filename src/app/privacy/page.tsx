import type { Metadata } from "next";
import { LegalPageShell, LegalSection } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How NegiFlow collects, uses and protects your information.",
};

export default function PrivacyPage() {
  return (
    <LegalPageShell
      eyebrow="Legal"
      title="Privacy Policy"
      lastUpdated="24 August 2026"
    >
      <LegalSection title="The short version">
        <p>
          NegiFlow is an independent practice, not a large organisation with
          a data-processing operation to match. This site collects the
          minimum needed to respond to the people who get in touch, and
          nothing else runs quietly in the background.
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
          This site does not use cookies, analytics or third-party tracking
          scripts. We don&rsquo;t build a profile of visitors, and we
          don&rsquo;t know who&rsquo;s browsing unless you choose to tell us
          via the form.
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
            href="mailto:contact@negiflow.com"
            className="text-blue underline underline-offset-2"
          >
            contact@negiflow.com
          </a>{" "}
          and we&rsquo;ll take care of it.
        </p>
      </LegalSection>

      <LegalSection title="Third parties">
        <p>
          We may use standard infrastructure providers to host this site and
          to send email (for example, a hosting platform or an email
          delivery service). These providers process data on our behalf
          under their own security practices; we don&rsquo;t hand your
          information to anyone beyond what&rsquo;s required to run the
          site and respond to you.
        </p>
      </LegalSection>

      <LegalSection title="Your rights">
        <p>
          You can ask what information we hold about you, ask us to correct
          it, or ask us to delete it, at any time. Reach out to{" "}
          <a
            href="mailto:contact@negiflow.com"
            className="text-blue underline underline-offset-2"
          >
            contact@negiflow.com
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
            href="mailto:contact@negiflow.com"
            className="text-blue underline underline-offset-2"
          >
            contact@negiflow.com
          </a>
          .
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
