import type { Metadata } from "next";
import { LegalPageShell, LegalSection } from "@/components/LegalPageShell";
import { pageMetadata } from "@/lib/seo";
import { TERMS_PATH } from "@/lib/routes";
import { LEGAL_LAST_UPDATED, formatLegalDate } from "@/lib/legal";

export const metadata: Metadata = pageMetadata(TERMS_PATH, "Terms of Use", "The terms that govern use of the NegiFlow website.");

export default function TermsPage() {
  return (
    <LegalPageShell
      eyebrow="Legal"
      title="Terms of Use"
      lastUpdated={formatLegalDate(LEGAL_LAST_UPDATED.terms)}
    >
      <LegalSection title="Using this site">
        <p>
          This website describes NegiFlow&rsquo;s work and provides a way to
          get in touch. By using it, you agree to use it for its intended
          purpose, not to misuse, scrape or attempt to disrupt it, and not to
          submit anything through the contact form that&rsquo;s abusive,
          fraudulent or unlawful.
        </p>
      </LegalSection>

      <LegalSection title="No guarantees about the site itself">
        <p>
          This site is provided as-is. We try to keep it accurate, available
          and working properly, but we don&rsquo;t guarantee it will always
          be error-free, uninterrupted or perfectly up to date, and we
          aren&rsquo;t liable for issues that arise from using it.
        </p>
      </LegalSection>

      <LegalSection title="Not a proposal or contract">
        <p>
          Nothing on this site is an offer, guarantee or binding proposal for
          any project, service or outcome. Anything discussed through the
          contact form or a follow-up conversation only becomes a commitment
          once it&rsquo;s agreed separately, in writing, between NegiFlow and
          you.
        </p>
      </LegalSection>

      <LegalSection title="Ownership">
        <p>
          The NegiFlow name, logo and the content of this site (text, design
          and visuals) belong to NegiFlow unless stated otherwise. You&rsquo;re
          welcome to link to the site; please don&rsquo;t reproduce or reuse
          the content or branding without asking first.
        </p>
      </LegalSection>

      <LegalSection title="Third-party links">
        <p>
          Where this site links out (for example, to LinkedIn), we&rsquo;re
          not responsible for the content or practices of those external
          sites.
        </p>
      </LegalSection>

      <LegalSection title="Changes to these terms">
        <p>
          These terms may be updated from time to time. Continued use of the
          site after a change means you accept the updated terms.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Questions about these terms can go to{" "}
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
