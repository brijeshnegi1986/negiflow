import { FAQS } from "@/lib/faq";
import { PLANS, planName } from "@/lib/offerings";
import { SERVICES, automationFor } from "@/lib/services";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/site";

// /llms.txt (llmstxt.org): a plain-Markdown summary of the site for AI
// search and answer engines, so they can describe and cite NegiFlow
// accurately. Built from the same data as the pages themselves
// (lib/services.ts, lib/offerings.ts, lib/faq.ts), so it can't drift out
// of date. Generated once at build time.
export const dynamic = "force-static";

function body() {
  const services = SERVICES.map((s) => {
    const a = automationFor(s);
    const plan = a.planNote ? `Plan: ${a.planNote}.` : `Runs from the ${planName(a.plan)} plan.`;
    return `- [${a.name}: ${s.metaTitle}](${SITE_URL}/services/${s.slug}): ${s.metaDescription} ${plan}`;
  }).join("\n");

  const plans = PLANS.map(
    (p) => `- ${p.name}: ${p.monthly}/month, ${p.setup.toLowerCase()}. ${p.description} ${p.example}`,
  ).join("\n");

  const faqs = FAQS.map((f) => `- ${f.q} ${f.a}`).join("\n");

  return `# ${SITE_NAME}

> ${SITE_NAME} is an Australian AI automation agency. We design, implement and monitor practical AI agents and automated workflows for small and growing businesses. The workflows connect to the tools a business already uses, and important decisions stay with its team.

NegiFlow does the technical work (workflow analysis, design, integrations, testing and ongoing monitoring), so clients get done-for-you automation rather than a DIY tool. It serves Australia first, and English-speaking clients elsewhere.

## Services

${services}

## Pricing

Every automation runs on one of three monthly plans. Setup is scoped separately.

${plans}

## FAQ

${faqs}

## Key pages

- [Home](${SITE_URL}/): overview, pricing, how it works, and the discovery form
- [All services](${SITE_URL}/services)
- [Privacy policy](${SITE_URL}/privacy)
- [Terms](${SITE_URL}/terms)

## Contact

- Email: ${CONTACT_EMAIL}
- Discovery form: ${SITE_URL}/#discovery-form
`;
}

export function GET() {
  return new Response(body(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
