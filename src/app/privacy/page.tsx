import type { Metadata } from "next";
import { LegalPageShell, LegalSection, legalPageMetadata } from "@/components/LegalPageShell";
import { CookiePreferencesTrigger } from "@/components/cookie-consent/CookiePreferencesTrigger";

export const metadata: Metadata = legalPageMetadata("/privacy", "Privacy Policy", "How NegiFlow collects, uses and protects your information.");

export default function PrivacyPage() {
  return (
    <LegalPageShell
      eyebrow="Legal"
      title="Privacy Policy"
      lastUpdated="3 September 2026"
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
          Beyond the contact form, we don&rsquo;t build a profile of
          visitors, and we don&rsquo;t know who&rsquo;s browsing unless you
          choose to tell us via the form. See &ldquo;Cookies&rdquo; below for
          what runs in your browser.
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
            className="text-blue underline underline-offset-2"
          >
            Vercel Analytics
          </a>{" "}
          to understand which pages are useful. It&rsquo;s cookie-free and
          doesn&rsquo;t collect personal information, and it only runs if you
          accept optional cookies. You can change your choice at any time.
        </p>
        <p>
          <CookiePreferencesTrigger className="text-blue! underline underline-offset-2" />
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
            className="text-blue underline underline-offset-2"
          >
            hello@negiflow.com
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
            href="mailto:hello@negiflow.com"
            className="text-blue underline underline-offset-2"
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
            className="text-blue underline underline-offset-2"
          >
            hello@negiflow.com
          </a>
          .
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
