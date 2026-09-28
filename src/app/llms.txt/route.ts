import { FAQS } from "@/lib/faq";
import { PLANS } from "@/lib/offerings";
import { CATEGORIES, serviceInfo, servicesInCategory } from "@/lib/services";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/site";

// /llms.txt (llmstxt.org): a plain-Markdown summary of the site for AI
// search and answer engines, so they can describe and cite NegiFlow
// accurately. Built from the same data as the pages themselves
// (lib/services.ts, lib/offerings.ts, lib/faq.ts), so it can't drift out
// of date. Generated once at build time.
export const dynamic = "force-static";

function body() {
  const services = CATEGORIES.map((c) => {
    const items = servicesInCategory(c.id).map((s) => {
      const a = serviceInfo(s);
      return `- [${a.name}: ${s.metaTitle}](${SITE_URL}/services/${s.slug}): ${s.metaDescription} Pricing: ${a.planLabel}.`;
    });
    return `### ${c.label}\n\n${c.description}\n\n${items.join("\n")}`;
  }).join("\n\n");

  const plans = PLANS.map(
    (p) => `- ${p.name}: ${p.monthly}/month, ${p.setup.toLowerCase()}. ${p.description} ${p.example}`,
  ).join("\n");

  const faqs = FAQS.map((f) => `- ${f.q} ${f.a}`).join("\n");

  return `# ${SITE_NAME}

> ${SITE_NAME} is an Australian AI automation agency. We design, build and monitor practical automations, AI agents and chatbots for small and growing businesses. The workflows connect to the tools a business already uses, and important decisions stay with its team.

NegiFlow does the technical work (workflow analysis, design, integrations, testing and ongoing monitoring), so clients get done-for-you automation rather than a DIY tool. It serves Australia first, and English-speaking clients elsewhere.

## Solutions

${services}

## Pricing

Core automations run on one of three monthly plans, with setup scoped separately. AI agents and bots marked as custom builds are scoped and quoted after a discovery call.

${plans}

## FAQ

${faqs}

## Key pages

- [Home](${SITE_URL}/): overview, pricing, how it works, and the discovery form
- [All solutions](${SITE_URL}/services)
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
