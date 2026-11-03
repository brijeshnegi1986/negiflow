import { FAQS } from "@/lib/faq";
import { PRODUCT_FAQS } from "@/lib/productFaq";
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

  const faqs = FAQS.map((f) => `- ${f.q} ${f.a}`).join("\n");
  const productFaqs = PRODUCT_FAQS.map((f) => `- ${f.q} ${f.a}`).join("\n");

  return `# ${SITE_NAME}

> ${SITE_NAME} is an Australian AI automation business. We design, build and monitor practical automations, AI agents and chatbots for small and growing businesses, and we build our own AI products. The workflows connect to the tools a business already uses, and important decisions stay with its team.

NegiFlow does the technical work (workflow analysis, design, integrations, testing and ongoing monitoring), so clients get done-for-you automation rather than a DIY tool. Automation work is scoped and quoted after a discovery call. It serves Australia first, and English-speaking clients elsewhere.

## Products

NegiFlow also builds its own products, which a business runs itself rather than having built for them.

- [NegiFlow Automated Social Post](${SITE_URL}/automated-social-posts): writes social posts in a business's own voice, one version for every channel connected, and publishes them only once the customer has approved them. Supports the customer's own LinkedIn profile, Facebook Pages and Instagram professional accounts, with further channels including Threads and Pinterest available. Nothing publishes without approval, AI drafts are labelled as such in the app, claims the brand details don't support are flagged before approval, and neither NegiFlow nor its AI providers train models on customer content. Free plan with no credit card. Prices in Australian dollars, no GST. Current plans: https://console.negiflow.com/pricing

## Solutions

${services}

## Pricing

Automation work is scoped and quoted after a discovery call rather than sold at a list price: the cost depends on the tools a business already runs and how the work moves through them. Automated Social Post is priced separately as a product, with a free plan that needs no card and paid plans adding more brands, more channels and the option to use your own AI provider key. Current plan names and prices are published at https://console.negiflow.com/pricing.

## Automation FAQ

${faqs}

## Automated Social Post FAQ

${productFaqs}

## Key pages

- [Home](${SITE_URL}/): what we automate, how the work goes, the product and the company
- [All solutions](${SITE_URL}/services): every automation, AI agent and chatbot, and the discovery form
- [Automated Social Post](${SITE_URL}/automated-social-posts): the product in full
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
