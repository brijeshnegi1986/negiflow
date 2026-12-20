import { FAQS } from "@/lib/faq";
import { GUIDES } from "@/lib/guides";
import { PRODUCT_FAQS } from "@/lib/productFaq";
import { CATEGORIES, INDUSTRIES, STATUS_META, industryPath, productPath, productsInCategory } from "@/lib/catalogue";
import { CONTACT_EMAIL, CUSTOM_PRICING, SITE_NAME, SITE_URL } from "@/lib/site";
import { CONSOLE_PRICING_URL, SOCIAL_POST_PATH } from "@/lib/routes";

// /llms.txt (llmstxt.org): a plain-Markdown summary of the site for AI
// search and answer engines, so they can describe and cite NegiFlow
// accurately. Built from the same data as the pages themselves
// (lib/catalogue, lib/faq.ts), so it can't drift out
// of date. Generated once at build time.
export const dynamic = "force-static";

function body() {
  const automations = CATEGORIES.map((c) => {
    const items = productsInCategory(c.id).map(
      (p) => `- [${p.name}](${SITE_URL}${productPath(p)}): ${p.summary} Status: ${STATUS_META[p.status].label}.`,
    );
    return `### ${c.label}\n\n${c.description}\n\n${items.join("\n")}`;
  }).join("\n\n");

  const industries = INDUSTRIES.map(
    (i) => `- [${i.name}](${SITE_URL}${industryPath(i)}): ${i.summary}`,
  ).join("\n");

  const guides = GUIDES.map((g) => `- [${g.title}](${SITE_URL}/guides/${g.slug}): ${g.summary}`).join("\n");

  const faqs = FAQS.map((f) => `- ${f.q} ${f.a}`).join("\n");
  const productFaqs = PRODUCT_FAQS.map((f) => `- ${f.q} ${f.a}`).join("\n");

  return `# ${SITE_NAME}

> ${SITE_NAME} is an AI automation business based in Australia. We design, build and monitor practical automations, AI agents and chatbots for small and growing businesses, and we build our own AI products. The workflows connect to the tools a business already uses, and important decisions stay with its team.

NegiFlow does the technical work (workflow analysis, design, integrations, testing and ongoing monitoring), so clients get done-for-you automation rather than a DIY tool. Automation work is scoped and quoted after a discovery call. It works with English-speaking businesses in Australia and overseas.

## Products

NegiFlow also builds its own products, which a business runs itself rather than having built for them.

- [NegiFlow Automated Social Post](${SITE_URL}${SOCIAL_POST_PATH}): writes social posts in a business's own voice, one version for every channel connected, and publishes them only once the customer has approved them. Supports the customer's own LinkedIn profile, Facebook Pages and Instagram professional accounts. Threads and Pinterest are built but switched off by default, and can be switched on for an individual account. Nothing publishes without approval, AI drafts are labelled as such in the app, claims the brand details don't support are flagged before approval, and neither NegiFlow nor its AI providers train models on customer content. Free plan with no credit card. Prices in Australian dollars, no GST. Current plans: ${CONSOLE_PRICING_URL}

## Solutions

Each solution has a status. Available: ready to use today. Custom build: NegiFlow builds it around the business, quoted after a discovery call. In development: being built for the NegiFlow platform, not available yet.

${automations}

## Industries

The same solutions, explained with examples from each kind of business.

${industries}

## Pricing

${CUSTOM_PRICING.summary} The exact price depends on the tools a business already runs and how the work moves through them, and is quoted after a discovery call. Plans are month to month with no lock-in contract. Automated Social Post is priced separately as a product, with a free plan that needs no card and paid plans adding more brands, more channels and the option to use your own AI provider key. Current plan names and prices are published at ${CONSOLE_PRICING_URL}.

## Automation FAQ

${faqs}

## Automated Social Post FAQ

${productFaqs}

## Key pages

- [Home](${SITE_URL}/): what we automate, how the work goes, the product and the company
- [All solutions](${SITE_URL}/solutions): every solution, by kind of work, with its status
- [Industries](${SITE_URL}/industries): solutions explained for trades, clinics, real estate, ecommerce and agencies
- [Custom AI agents](${SITE_URL}/custom-ai-agents): custom AI agents and workflows designed and built for a business
- [Automated Social Post](${SITE_URL}${SOCIAL_POST_PATH}): the product in full
- [About](${SITE_URL}/about): who runs NegiFlow and how we work
${guides}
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
