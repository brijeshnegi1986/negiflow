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

> ${SITE_NAME} is an Australian company making AI products for small businesses. The AI does the busywork and the customer approves what matters. Its first product is NegiFlow Automated Social Post.

NegiFlow Automated Social Post writes social posts in a business's own voice, one version per channel, and publishes them once the customer has approved them. It supports the customer's own LinkedIn profile, Facebook Pages and Instagram professional accounts. Nothing publishes without approval, AI drafts are labelled as such in the app, claims the brand details don't support are flagged before approval, and neither NegiFlow nor its AI providers train models on customer content. There is a free plan that needs no credit card. Prices are in Australian dollars with no GST.

NegiFlow also builds custom automations as a secondary line of work, scoped and quoted one job at a time after a discovery call. It serves Australia first, and English-speaking clients elsewhere.

## Products

- [NegiFlow Automated Social Post](${SITE_URL}/automated-social-posts): AI social posts for LinkedIn, Facebook and Instagram, written in your business's voice and published only after you approve them. Free plan available.

## Custom automation

${services}

## Pricing

Automated Social Post has a free plan that needs no card, and paid plans adding more brands, more channels and the option to use your own AI provider key. Current plan names and prices are published at https://console.negiflow.com/pricing. Custom automation work is scoped and quoted after a discovery call rather than sold at a list price.

## Product FAQ

${productFaqs}

## Custom automation FAQ

${faqs}

## Key pages

- [Home](${SITE_URL}/): what the product does, how it works, pricing and the company
- [Automated Social Post](${SITE_URL}/automated-social-posts): the product in full
- [Custom automation](${SITE_URL}/services): the secondary line of work, and the discovery form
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
