# NegiFlow website: from automation agency to product company

Strategy and discovery for negiflow.com. Nothing here has been built. It's a recommendation to review and agree on before any design or development starts.

Date: 2 November 2026
Status: Approved. The six decisions in section 13 were settled on 2 November 2026. NegiFlow is the brand and the product; the automation products under it are named for what they automate, and the first is Automated Social Post.
Update, 6 November 2026: the market is no longer limited to Australia. NegiFlow stays based in Australia and priced in AUD, but the site now speaks to small businesses anywhere. Where this document says to target Australian businesses, read it as small businesses in Australia and overseas.
Update, 6 November 2026: the site now shows NegiFlow's full automation catalogue (six categories) under an Automations menu, with a status on every product: available, custom build or in development. This replaces the "only what has shipped, no coming-soon listings" rule and the "custom automation never in the header" rule below. The current rules are in `AGENTS.md` section 6.
Scope: negiflow.com (this repo). The Automated Social Post app at console.negiflow.com (repo `negiflow-platform`) is referenced where the website depends on it.

---

## Contents

0. [What I looked at, and what I found](#0-what-i-looked-at-and-what-i-found)
1. [Strategic assessment](#1-strategic-assessment)
2. [Brand and website positioning](#2-brand-and-website-positioning)
3. [Information architecture](#3-information-architecture)
4. [Homepage experience](#4-homepage-experience)
5. [Marketing Automated Social Post](#5-marketing-automated-social-post)
6. [Adding future products](#6-adding-future-products)
7. [Visual design direction](#7-visual-design-direction)
8. [Motion and interaction](#8-motion-and-interaction)
9. [Content and copy](#9-content-and-copy)
10. [Marketing and conversion](#10-marketing-and-conversion)
11. [Implementation roadmap](#11-implementation-roadmap)
12. [Final recommendation](#12-final-recommendation)
13. [Decisions made](#13-decisions-made)

---

## 0. What I looked at, and what I found

**Sources:**

- The live negiflow.com homepage, desktop and phone.
- negiflow.com/services and the Content Engine page.
- console.negiflow.com: the sign-in page, /pricing and /docs.
- This repo's code, content files, `AGENTS.md` and `CLAUDE.md`.
- The `negiflow-platform` repo, to see what Automated Social Post actually does today.

No files were changed apart from adding this one.

### One thing to fix first

| # | Issue | Why it matters | Where |
| --- | --- | --- | --- |
| F2 | **The marketing privacy policy doesn't cover a social product.** It only describes Google data (Gmail, Calendar) for the automation services. | Automated Social Post handles Meta and LinkedIn data. The app has its own privacy policy (updated 31 Oct 2026); the website must point to it, or match it. | `src/app/privacy/page.tsx` |

Payments are live through Stripe, so visitors can go from the website to a paid plan without talking to anyone.

### What exists today

**negiflow.com, the marketing site:**

- **Positioning:** an Australian AI automation agency. The H1 is "Stop doing work that AI can handle." It sells done-for-you automations: Inbox Agent, Booking Agent, Invoice Workflow, Content Engine, Review Intelligence, Custom AI Agent, plus 11 custom agents and bots. Pricing is a setup fee plus a monthly plan (Starter $299, Growth $699, Scale $1,499).
- **Navigation:** Solutions, How It Works, Pricing, About, and a "Book a Call" button. On desktop the header has no log-in link at all; "Client log in" only appears in the mobile menu and the footer.
- **Build:** Next.js 16 with Tailwind v4. Inter is the only font. The palette is blue `#1A6FD4`, ink `#1E2235` and amber `#D97706`. It doesn't use the shared design system (NDS).
- **Content:** all in TypeScript data files (`src/lib/offerings.ts`, `src/lib/services.ts`). 17 service pages are generated from one template.
- **What it does well:**
  - Honest, plain copy.
  - Accessibility basics: skip links, focus rings, labelled sections.
  - Thorough SEO plumbing: per-page metadata, JSON-LD, sitemap, `llms.txt`.
  - Motion used on purpose: the animated hero workflow explains the product and stops for reduced motion. Entrance animations were removed deliberately.
- **Visuals:** no product screenshots or photos. The visuals are coded diagrams and tool logos.

**console.negiflow.com, the Automated Social Post app:**

- **What it does:** "NegiFlow writes social media posts for your business in your voice, and publishes them to your channels once you've approved them." It has a full product journey: brands, Create post, review and approval, image crop for each channel, calendar, and publishing.
- **Name:** the app calls itself "NegiFlow". "Automated Social Post" isn't used anywhere in the app or on the website yet.
- **Product marketing already lives in the app:**
  - A sign-in hero ("A calmer way to publish your social posts.").
  - Public pricing: Free, Standard A$29, Growth A$39, Pro, Ultimate, Custom.
  - Docs and an FAQ.
- **Look:** orange `#FF6900` as the only call-to-action colour, black links, Manrope headings, Public Sans body text, and a navy and orange logo.

### The four contradictions to fix

1. **Two brands that look like two companies.** negiflow.com is blue with a blue gradient logo. The app is orange with a navy and orange logo. A visitor who clicks from the site to the app lands somewhere that looks different.
2. **The same name means two things.** "Growth" is $699 a month plus $1,500 setup on negiflow.com, and A$39 a month in the app.
3. **The same capability is sold twice.** The Content Engine service ("AI content automation your team still signs off", Growth plan and above) is essentially Automated Social Post with an agency wrapper, priced about 18 times higher.
4. **The product is invisible on the main domain.** negiflow.com never mentions Automated Social Post. Everything a buyer needs (pricing, FAQ, docs, sign-up) sits on the console subdomain, which does little for SEO on negiflow.com.

---

## 1. Strategic assessment

### Why the move makes sense

- **The product is real and self-serve.** Someone can sign up, set up a brand and get an AI post on the Free plan without a card or a call. The agency model needs a discovery call, a scoped setup and ongoing work for every client, so it grows only as fast as your hours. A product grows with marketing.
- **The economics change.** A$29 to A$99 a month, self-serve, can reach thousands of small businesses that would never pay $1,500 to set up an automation.
- **The current site sells the expensive version of your own product.** Leaving Content Engine on the homepage while Automated Social Post exists works against you.
- **The parts that make the site good carry over:** the honest voice, the "you stay in control" principle, the craft and the SEO plumbing.

### Where I'd challenge the brief

**1. "A growing collection of products" isn't true yet. Don't design as if it were.**
Apple can present an ecosystem because it has one. With one product, a "Products" grid holding one real card and three "coming soon" cards looks thinner than a confident single-product page. It also breaks your own rule about not implying products or features that don't exist.

The scalable structure should be there from day one: a product data model, product page templates and navigation that grows. The *surface* should show what's real. The phrase "Automated Social Post is our first product" makes the company bigger than one product without claiming anything false.

**2. Borrow Apple's principles, not Apple's production values.**
Apple's site works because of a few disciplines:
- The product is the hero.
- Each section makes one idea.
- Words are kept to a minimum.
- Every product page follows the same structure.
- The same visual system runs everywhere.

Those are cheap to copy. Cinematic 3D renders, scroll-scrubbed video and studio photography are expensive, slow to load, and wrong for a small-business software product. NegiFlow's "product photography" is its own interface and the posts it writes. That's a strength: you can show the real thing.

**3. You don't have to delete the agency. Move it out of the front window.**
The automation services bring in revenue and the 17 service pages carry SEO value. Retiring them overnight throws both away. I recommend keeping custom work as a secondary line (section 3) and retiring only Content Engine, which competes with Automated Social Post. You decide on this (D1 in section 13).

---

## 2. Brand and website positioning

### Company positioning

NegiFlow should stand for **useful AI products for small businesses, where the AI does the busywork and you make the calls.**

Both properties already work this way:

- The marketing site says "Human-aware: important decisions stay with your team" and "People step in only when needed".
- The app says "Nothing is published until you approve it". It labels every AI post "Written with AI. Check it before you approve; it can make mistakes." It also checks claims: anything your brand details don't back up is removed or flagged before you can approve.

This is the brand's through-line. Most AI tools sell "set and forget" automation, so it stands out, and every future product can inherit it. Apple made privacy a pillar of its product marketing; NegiFlow's equivalent is "AI that asks before it acts".

### Messaging hierarchy

| Level | What it says | Where it appears |
| --- | --- | --- |
| Company | NegiFlow makes AI products for small businesses. The AI does the busywork; you approve what matters. | Homepage company band, About, footer, meta description |
| Principles | You approve everything. It sounds like you. Plain about what it can and can't do. Made in Australia, priced in AUD. | About, trust sections, every product page |
| Product | Automated Social Post writes your social posts in your voice, for each channel, and publishes them when you say so. | Product page, homepage spotlight, product card |
| Proof | Concrete, real features: per-channel versions, claim checks, image crop for each channel, the calendar, and how posts go out on each channel. | Product page sections |

### Brand architecture: one master brand

I recommend a **branded house**: NegiFlow is the brand, and products carry descriptive names under it, the way Apple names services ("Apple Music", "Apple TV").

- **Full name:** "NegiFlow Automated Social Post" on first mention, in page titles and in metadata. Then "Automated Social Post".
- **One account:** "your NegiFlow account" signs in to every product. The console becomes the account home when a second product exists.
- **Shared design:** one design system. Each product gets an accent colour, and the parent brand stays neutral (section 7).

**Naming (D2, decided):** There is no invented product name. **NegiFlow** is the brand and the product, and the automation products under it are named for what they automate. Today there is one, **Automated Social Post**. More will follow.

Two alternatives were rejected on the way here:

- **A short generic label ("Social Post").** Too close to what competing tools already call the same feature.
- **A coined sub-brand.** "CLOCKWORK" was the candidate, and it was dropped after searching the Australian trade mark register on 2 November 2026. Three live registrations cover that exact word in the classes this product needs: 1259396 in classes 9, 16 and 35; 2239911 in classes 9 and 42; and 1282729 in classes 20, 39, 40 and 42. Class 9 is software, class 35 is advertising and marketing services, and class 42 is software as a service. Google LLC filed the same word in exactly 9, 35 and 42 (application 2001303) and it lapsed as "Not accepted".

**Descriptive naming is the better answer regardless of that result.** A coined sub-brand has to be cleared, registered, defended, and then explained to customers who have never heard it. A descriptive product name needs none of that. There is nothing to clear, because nobody can own it, and it tells a small business owner what the product does without any marketing at all. The one asset worth protecting is **NegiFlow** itself.

How it reads:

- First mention and metadata: "NegiFlow Automated Social Post". After that, "Automated Social Post".
- Page title: "NegiFlow — Automated Social Post for small businesses".
- Product pages live at `/automated-social-posts`, with pricing and FAQ underneath.
- Future products are described, not branded. Name what they automate.

**Still to verify before launch:** trademark protection for "NegiFlow" itself in classes 9, 35 and 42. That is now the only name needing clearance, and the register search done here is a first pass rather than clearance.

### Retain, improve, remove

| | What |
| --- | --- |
| **Retain** | The plain, honest voice and the banned-phrase list. Australian spelling and AUD. The approval-first principle. Skip links, focus styles and labelled sections. The reduced-motion handling and the "motion only where it explains" rule. The `pageMetadata()`, JSON-LD, sitemap and `llms.txt` plumbing. The data-driven page template. Consent-gated analytics. The FAQ component. |
| **Improve** | The header: add a desktop Log in and a single main action. The cookie banner covers about half the phone hero. Social sharing uses one image for every page. Turn the JSON-LD into a SoftwareApplication with real offers. The privacy page (F2). Make the three `motion/react` animations respect reduced motion. Update the out-of-date README. |
| **Remove or move** | The agency hero and homepage positioning. Agency pricing on the homepage. The Integrations grid (it belongs to the services, and its "Claude" logo breaks the model-neutral rule). The discovery form on the homepage (move it to the services page). The Content Engine service: redirect it to Automated Social Post. The blue palette and blue logo. The "Growth" name clash. |

---

## 3. Information architecture

### Principles

- **Two levels, Apple-style:** a global nav for the company and a local nav for each product.
- **Navigation grows with the catalogue:** a direct link for one product, a Products menu for two to five, categories only past that.
- **Every product page has the same address pattern:** `/<product>`, `/<product>/pricing`, `/<product>/faq`.
- **The marketing site owns acquisition:** product pages, pricing and FAQ for search. The console owns the account: sign-in, the app itself and docs.

### Global navigation

Today:
```
[negiflow]   Automated Social Post   Pricing   About              Log in   [Start free]
```
With two or more products, "Automated Social Post" becomes a **Products** menu: a panel of product cards (name, one line, status, link), still with no categories.

- **On a phone:** logo, Log in and a menu button. Start free stays visible as a sticky bar on product pages.
- **Pricing in the global nav** goes to Automated Social Post pricing while it's the only product. Later it becomes a short page of links to each product's pricing.
- **Services** ("Custom automation") leaves the header and lives in the footer and on About (D1).

### Product local navigation

This is a sticky bar under the global nav on every product page:
```
Automated Social Post      Overview   How it works   Pricing   FAQ            [Start free]
```
This is the single most "Apple" pattern to borrow. It tells visitors which product they're in and keeps the call to action one tap away.

### Sitemap

```
/                               Home (brand + product spotlight)
/automated-social-posts                    Automated Social Post overview
/automated-social-posts/pricing            Plans (data from the platform, not typed twice)
/automated-social-posts/faq                Product FAQ
/automated-social-posts/linkedin           Channel pages (phase 3; only real behaviour)
/automated-social-posts/facebook
/automated-social-posts/instagram
/about                          Company, principles, who's behind it
/custom-automation              Former services, condensed (D1)
/custom-automation/[slug]       Existing service pages kept for SEO, Content Engine redirected
/guides/...                     Phase 3: practical guides (SEO)
/privacy  /terms                Company-level, pointing to product policies
/products                       Only once there are 2+ products
```
External: `console.negiflow.com/login` (Log in), `console.negiflow.com/login?product=automated-social-posts` (Start free), `console.negiflow.com/docs` (Docs).

### Redirects that keep search value

| From | To |
| --- | --- |
| `/services` | `/custom-automation` |
| `/services/[slug]` | `/custom-automation/[slug]` |
| `/services/ai-content-automation` | `/automated-social-posts` |
| `/#pricing` (old anchor links) | `/automated-social-posts/pricing` |

### What stays on the console subdomain

- **Sign-in and the app.**
- **Docs**, linked from the website, for now. Moving docs later is possible but not urgent.
- **The app's /pricing.** It can stay for signed-in users. On negiflow.com, `/automated-social-posts/pricing` becomes the public, indexed page, with the same plan data read from the platform. Prices should never be typed in two places.

---

## 4. Homepage experience

### Role of the homepage

Apple's homepage is a stack of product spotlights, not a corporate manifesto. With one product, NegiFlow's homepage should:

1. Spotlight Automated Social Post confidently.
2. Make clear it's from a company with a point of view.
3. Hand off to the product page for the detail.

It must not repeat the product page section by section. When the same content appears in two places, both get weaker.

The structure scales by adding spotlight tiles. A second product gets its own tile, and the page doesn't need a redesign.

### Section by section

**0. Global navigation**
- **Purpose:** orientation, and a way back in for existing users.
- **Treatment:** white, thin, sticky, blurred only when scrolling over content. Start free is the only filled button.
- **Action:** Log in, or Start free.

**1. Hero: Automated Social Post spotlight**
- **Purpose:** in five seconds, say what this is and who it's for, and show it.
- **Messaging:** a product eyebrow ("NegiFlow Automated Social Post"), a headline (section 9), one supporting sentence, and two actions: **Start free** and **See how it works**. Under the buttons: "Free plan, no card needed."
- **Visual:** a live product moment. An idea typed in one line becomes three channel-shaped previews (LinkedIn, Facebook, Instagram), each with an Approve button. Build it from the real NDS `PostPreview` component so it always matches the app. Clearly fictional sample brand, labelled "Example".
- **Action:** Start free, or scroll.

**2. How it works (three steps)**
- **Purpose:** remove the "is this complicated?" worry.
- **Messaging:**
  1. "Tell it about your business" (brand: who's speaking, audience, topics).
  2. "Give it an idea" (one post written for each channel).
  3. "Approve and schedule" (post now or pick a time).
- **Visual:** three panels. On desktop, one sticky product frame changes state as you scroll. On a phone, three stacked cards.
- **Action:** See the full tour (the product page).

**3. You're in charge (the trust pillar)**
- **Purpose:** the company's differentiator, shown through the product.
- **Messaging:**
  - Nothing goes out until you approve it.
  - Claims your brand details don't back up are flagged before you can approve.
  - Every post is labelled as written with AI.
  - NegiFlow and its AI providers don't train models on your content.

  All four are documented in the app.
- **Visual:** a close-up of the review panel with the claim check. Dark section for contrast, the one dark band on the page.
- **Action:** Read how we use AI (a short page or FAQ anchor).

**4. Made for each channel**
- **Purpose:** show the craft that generic AI writers skip.
- **Messaging:**
  - Each channel gets its own version and length.
  - Images are cropped to each channel's recommended size.
  - An honest line on how posts go out: automatically on Facebook and Instagram, by reminder on LinkedIn because of LinkedIn's rules.
- **Visual:** the same image cropped three ways; channel logos as the brands' guidelines allow.
- **Action:** none. This section builds belief.

**5. Pricing teaser**
- **Purpose:** answer "what does it cost?" before it becomes a reason to leave.
- **Messaging:** "Start on the Free plan. No card, no end date." Paid plans "from A$29 a month", with the figure read from plan data. "Prices in Australian dollars, no GST."
- **Visual:** a slim band, not a full pricing table.
- **Action:** See plans.

**6. The company band**
- **Purpose:** show, honestly, that NegiFlow is more than one product.
- **Messaging:** "NegiFlow makes AI products for small businesses. The AI does the busywork; you make the calls. Automated Social Post is our first." Then the four principles in a line each.
- **Visual:** quiet, typographic, the parent brand's neutral palette.
- **Action:** About NegiFlow.

**7. FAQ (five questions)**
- **Purpose:** handle objections.
- **Questions:** Do I need a card? Which channels? Does it post without me? What's an AI post? Where's my data?
- **Answers:** reuse the app's FAQ answers, from one shared source.

**8. Final call to action**
- "Write your first post in a few minutes." Start free.
- Only claim the time if you've measured it. Otherwise say "Write your first post today."

**9. Footer**
- **Products:** Automated Social Post.
- **Company:** About, Custom automation, Contact.
- **Resources:** Pricing, Docs, FAQ, Guides.
- **Legal:** Privacy, Terms, Cookie preferences.
- Log in. "Made in Australia."

### Phone

- **Hero:** headline, one sentence, Start free, then a single preview card that cycles channels instead of three cards squeezed side by side.
- **Cookie banner:** fix the overlap first. Use a compact bottom sheet, one line plus the buttons, so it no longer covers the headline.
- **Start free:** appears as a sticky bar after the hero scrolls away, and hides near the final call to action.

---

## 5. Marketing Automated Social Post

### Prioritise it without becoming "the Automated Social Post company"

| Lever | Automated Social Post gets | NegiFlow keeps |
| --- | --- | --- |
| Homepage | The hero spotlight and most of the page | The company band, the nav, the footer, About |
| Naming | "NegiFlow Automated Social Post", its own page, local nav and accent colour | The master brand on every page and in the logo |
| Colour | Orange, as its product accent | A neutral ink and white parent identity |
| Story | "Your posts, in your voice, out when you say so" | "AI that does the busywork and asks before it acts" |

When product two arrives, it gets the same treatment and the homepage becomes two spotlights, with no change to NegiFlow itself.

### The product page (`/automated-social-posts`)

This is where the full story lives, in Apple's product-page rhythm: hero, then one idea per section, then specs, then pricing, then FAQ.

1. **Hero:** product name, headline, Start free, and a demo.
2. **Your brand, your voice:**
   - Person or business ("I" or "we").
   - What you do (with Improve with AI).
   - Audience, topics and goals.
3. **Create:**
   - Use AI or write your own.
   - Suggested ideas from your topics.
   - Five tones and four lengths.
   - "Who's this post for?"
   - A link to your website, with optional click tracking.
4. **Review:**
   - The Posts board (To review, Ready to post, Scheduled).
   - Edit, Regenerate, Approve.
   - Claim and safety checks.
5. **Images:** add an image while reviewing, and crop it to each channel's recommended size.
6. **Calendar:** drag to schedule, reschedule with undo, your time zone.
7. **How posts go out:**
   - Automatic on Facebook and Instagram.
   - A reminder email for LinkedIn.
   - Retries.
   - A warning before a connection expires.
8. **Brands:** more than one brand on paid plans; channels belong to a brand.
9. **AI models:** NegiFlow's models, or your own key on paid plans (Anthropic, OpenAI, Google, Groq) with no AI limit. This stays neutral about providers, as `AGENTS.md` asks.
10. **What it doesn't do yet** (a short, honest list):
    - LinkedIn Company Pages.
    - Personal Facebook profiles.
    - Team members.
11. **Pricing summary, FAQ and a final call to action.**

Every item above is shipped, according to the platform code. Don't market:
- Threads, Pinterest or Google Business Profile (built, but switched off).
- Team or Organisation plans.
- Old automations listed as "coming soon".

### Positioning against the alternatives

Don't name competitors on the site. You can't verify comparisons, and naming them invites argument. Position against the jobs people do today:

- **"Doing it yourself in each app":** one place, one idea becomes every channel's version, and one calendar.
- **"Asking a general AI chatbot":** it knows your brand, writes for each channel, checks claims, and schedules.
- **"Paying an agency":** from free, and you approve every word.

---

## 6. Adding future products

### One product registry

A single data file, like today's `services.ts`, drives the nav, the homepage tiles, product pages, the sitemap, JSON-LD and `llms.txt`:

```ts
type Product = {
  slug: "automated-social-posts";
  name: "Automated Social Post";            // shown after the first mention
  fullName: "NegiFlow Automated Social Post";
  status: "available" | "beta" | "announced";
  tagline: string;                // one line, for cards and meta
  accent: string;                 // token name, e.g. "product-social"
  hero: { eyebrow; headline; sub; media };
  sections: SectionBlock[];       // ordered blocks from the template set
  pricingSource: "platform";      // read plan data, never type prices
  signUpUrl: string;              // console sign-in with ?product=
  docsUrl?: string;
  faqs: Faq[];
};
```
Adding a product means adding an entry, its media and its copy, without a redesign.

### Status rules (protecting honesty)

| Status | Shown where | Rules |
| --- | --- | --- |
| `available` | Nav, homepage tile, full page, sitemap | Only shipped features, as described in its docs |
| `beta` | Product page with a Beta badge; homepage tile optional | Say who can use it and what's missing. Sign-up or waitlist, clearly labelled |
| `announced` | Only on a launch page or blog post; never in the nav or as a homepage tile | Only once there's a committed launch window. Describe the problem it solves, not features. A "Tell me when it's ready" email signup is fine |

There are no "coming soon" tiles without a launch commitment. Unreleased channels inside Automated Social Post (Threads, Pinterest, Google Business Profile) follow the same rules.

### Reusable pieces

- **Product card:** name, one line, status badge, accent edge, link. Used in the nav menu, homepage tiles and the `/products` index.
- **Product page template:** hero, value sections, how it works, feature specs, pricing summary, FAQ, CTA. The parts are reusable blocks: "media and text", "three steps", "spec grid", "trust band", "pricing band", "FAQ".
- **Launch checklist per product:** registry entry, accent colour, page copy (run through the humanizer), real screenshots, an OG image, JSON-LD offer, pricing data, FAQ, sign-up URL, analytics events, redirects, and a docs link.

### When to add categories

Not until there are about five products. Before that, each category would be close to empty.

---

## 7. Visual design direction

### Direction: "calm precision"

The premium feel comes from restraint:

- Lots of white space.
- Big, confident type.
- One idea per screen.
- The real product as the imagery.
- Almost no decoration.

This fits NegiFlow's rule against glowing AI effects, robots and stock AI images. It also suits your audience: busy small business owners would rather have calm than spectacle.

A design-system tool suggested the usual "AI purple and cyan" palette. I'd reject it, because every AI startup already looks like that.

### One design system for the website and the app

Move the website onto NDS (`@jeshapps/nds`), which the app already uses. Then:

- Product screenshots and website sections share the same type, colour and components.
- Click-through from site to app feels like one company.
- The hero demo can use the real `PostPreview` component instead of a mock-up.

Website-only needs, such as display sizes and marketing section blocks, go into NDS as a marketing layer, not as one-off CSS in this repo.

### Colour strategy: a neutral parent, an accent per product

- **The parent brand is ink and paper.** That's near-black text (the app's primary text colour, about `#0F172B`) on white and cool greys, which looks premium and won't date quickly.
- **Each product gets one accent.** Automated Social Post keeps the orange it already has in the app (`#FF6900`, with `#CA3500` for orange text).
  - Orange stays reserved for the main action: the app's rule is "orange only for calls to action".
  - Links stay black and underlined, as in the app.
- **Future products get their own accent** from the same scale, so the family is clearly related.
- **Retire the blue** (`#1A6FD4`). This is the biggest visual decision (D3), and it fixes contradiction 1.
- **Dark bands are used sparingly,** one per page at most, for the trust section, as Apple uses black tiles.
- **Status colours** (success, warning, error) come from NDS and always come with words.

### Logo

Use one logo everywhere: the app's mark, in ink on light and white on dark. Keep orange in the mark only if Automated Social Post is the only product for a while. Before product two, decide whether the mark goes fully neutral.

### Typography

Match the app so screenshots and pages feel the same:

- **Headings:** Manrope, with a display scale for marketing (about 56–96px desktop, 40–48px phone) and slightly tight tracking at large sizes.
- **Body:** Public Sans, 17–18px on desktop, 16px minimum on phones, line height about 1.6, lines of 60–75 characters.
- **Numbers:** Geist Mono for prices, times and counts (tabular figures).

Inter, the website's current font, goes. If Manrope feels too soft at very large sizes once mocked up, test a display cut, but keep one family per role across site and app.

### Layout

- **Grid:** 12 columns, content up to about 1200px, with wide media breaking out to about 1440px.
- **Section rhythm:** large vertical spacing (about 96–160px on desktop). One headline, one supporting line, one visual per section.
- **Product tiles:** large radius (about 24px), full-bleed backgrounds, product media centred.
- **Phones first:** every section works as a single column. No horizontal scrolling. Tap targets at least 44px.

### Imagery

- **The product's own interface,** shown in a clean frame (no fake laptops), at real scale where possible.
- **Sample posts** use clearly fictional businesses, labelled "Example", as `AGENTS.md` requires.
- **Channel logos** follow LinkedIn's and Meta's brand guidelines.
- **No:** stock photos of people at laptops, robots, neural networks or glowing gradients.
- **Later,** with permission: real customer posts and real people, but only real ones.

### Accessibility targets

- WCAG 2.2 AA throughout: 4.5:1 text contrast in both light and dark, visible focus, skip links, keyboard access to every menu and the demo.
- Focus must not be hidden behind the sticky nav or the cookie banner.

---

## 8. Motion and interaction

### The rule

Motion only where it explains something. It shows cause and effect: an idea becomes posts, a draft becomes approved, approved becomes scheduled. The site already follows this rule; keep it.

### Where motion earns its place

| Moment | What moves | Why it helps |
| --- | --- | --- |
| Hero demo | A typed idea becomes three channel previews, then each gets an "Approved" tick | Shows the whole product in about 6 seconds |
| How it works | One product frame changes state as you scroll (brand, then idea, then approve and calendar) | Makes three steps feel like one flow |
| Made for each channel | One image crops to 4:5, 1.91:1 and 1:1 | Shows a detail that's hard to describe in words |
| Calendar | A card drops onto a time slot | Explains scheduling without a paragraph |
| Micro-interactions | Button press, menu open, tabs, FAQ expand | Feedback within 100ms; never blocks input |

### Where it doesn't

- No entrance animations on every section.
- No scroll-jacking.
- No parallax.
- No autoplaying video with sound.
- No animated gradients.

### Technical rules

- **Animate only `transform` and `opacity`.** No layout shift; aim for CLS under 0.1.
- **Reduced motion:** every animated moment has a still final state, shown immediately. The hero's existing step-cycle hook (`useStepCycle`) already does this; reuse it.
- **Controls:** demos loop at most twice, then rest on the final frame, with a visible pause and replay control. They pause when offscreen.
- **Libraries:** CSS for small things. One small library at most for the scroll-linked demo. No heavy animation frameworks.
- **Budgets:** LCP under 2.5s on a mid-range phone over 4G. The hero demo is real HTML, not video, so it's sharp and light.

---

## 9. Content and copy

*Copy below has been reviewed for natural, plain writing. Every claim is checked against the shipped product. Lines that depend on a blocker are marked.*

### Voice

Keep the current voice: plain, specific, calm, Australian. The voice changes from "we'll build it for you" to "you're in charge, it does the busywork". The banned-phrase list in `AGENTS.md` stays.

### Hero headline options

**Option A: product spotlight** (recommended for the homepage hero)
1. "Your social posts, in your voice. Out when you say so."
2. "A calmer way to publish your social posts." (already used in the app; reusing it keeps one voice)
3. "One idea. A post for every channel. You approve it."

**Option B: company first** (for About, the company band and the meta description)
1. "AI products for small businesses. You make the calls."
2. "AI that does the busywork and asks before it acts."
3. "Useful AI for small businesses, with you in charge."

**Recommendation:**
- **Homepage hero:** A1 as the H1, with a NegiFlow Automated Social Post eyebrow.
- **Company band:** B2.
- **Meta title:** "NegiFlow Automated Social Post: AI social media posts for small businesses".

### Supporting copy

**Hero sub:**
> Tell Automated Social Post what you want to say. It writes a version for LinkedIn, Facebook and Instagram in your brand's voice, and nothing goes out until you approve it.

**Under the buttons:** "Free plan. No card needed."

**How it works:**
1. *Set up your brand.* Who's speaking, who you want to reach, and what you post about. Automated Social Post uses it every time it writes.
2. *Give it an idea.* Type a line or pick a suggestion. You get a post for each channel, sized for each one.
3. *Approve and schedule.* Edit anything, approve it, then post now or pick a time on the calendar.

**Trust band:**
> You're in charge. Every post waits for your approval. If a post claims something your brand details don't support, it's flagged before you can approve it. And we don't train AI models on your content.

**Channels:**
> Posts go out on their own on Facebook and Instagram. LinkedIn doesn't allow that for personal profiles, so we email you when it's time and you publish with one click.

**Company band:**
> NegiFlow makes AI products for small businesses. The AI does the busywork; you make the calls. Automated Social Post is the first.

### Product description (card and meta)

> **Automated Social Post.** Write, approve and schedule social posts for LinkedIn, Facebook and Instagram, in your brand's voice.

### Calls to action

| Context | CTA | Style |
| --- | --- | --- |
| Main action everywhere | **Start free** | The one orange button |
| Secondary | See how it works / See plans | Black outline or plain link |
| Existing users | Log in | Plain, in the header |
| Custom work | Talk to us | Black, only on the custom automation pages |

Don't use "Book a Call" in the main nav any more. Avoid "Get started" next to "Start free"; one name per action.

### Copy rules for the whole site

- Don't state numbers you can't prove: time saved, customers, posts published or ROI.
- Every "automatic" claim states the channel.
- Use one term per thing: brand (not profile), channel (not account), AI post (as the plans define it).
- The site and the app share the FAQ answers from one source, so they can't disagree.

---

## 10. Marketing and conversion

### The journey

```
Find  →  Understand  →  Trust  →  Try  →  First approved post  →  Pay
SEO, social,   Home / product   Approval, claim    Start free    Brand set up,      Hits the AI-post
referrals      page, demo       checks, plain      (no card)     first post         limit or wants
                                 pricing                          scheduled          more channels
```
The website's job ends at **Try**. The app's onboarding (the setup checklist and Overview) takes over from there. Measure both ends.

### Attract

- **Search:**
  - Product page and pricing on negiflow.com, not only on the console subdomain.
  - Phase 3 channel pages (LinkedIn, Facebook, Instagram), each describing real behaviour.
  - Practical guides for small businesses ("what to post on LinkedIn as a physio").
  - Keep the custom automation pages for their existing rankings.
- **Use the product on yourself.** Run NegiFlow's own social channels through Automated Social Post (the brand set up today) and say so. It's the most believable proof you have.
- **Paid ads:** once the Automated Social Post pages are live. Start with Meta and LinkedIn, targeting small business owners in Australia and other English-speaking markets, and send traffic to `/automated-social-posts`, never the homepage.
- **Structured data:** a SoftwareApplication with Offer entries from the plan data; FAQPage on the FAQ.

### Communicate value

- Lead with the outcome ("posts that sound like you, out when you say so"), then show it working, then the features.
- Show the real interface. A screenshot convinces people more than a claim does.

### Build trust (without inventing any)

**What you can say today, truthfully:**
- You approve everything.
- Claim checks and AI labelling.
- No training on your content; data handling explained.
- Based in Australia, AUD pricing, no GST, working with businesses anywhere.
- Free plan with no card.
- An honest list of limits.

**What to collect, with permission, from the start:**
- A quote from each early customer.
- Before-and-after examples (with their consent).
- One small case study once someone has used it for a month.

**Don't do:**
- Fake logos, made-up numbers, or "trusted by" bars.
- "Meta partner" or "LinkedIn partner" claims. App review approval isn't a partnership.

### Convert

- One main action per screen: Start free.
- The pricing page answers the top questions on the page: card, limits, cancelling, refunds, currency.
- Sign-up keeps context: carry `?product=automated-social-posts` and UTM tags to the console so attribution survives the domain change.
- Fix the phone cookie banner first. Today it covers the headline for every new visitor.

### Measure

**Events:**
- Start free clicks, by section.
- Pricing views.
- Sign-ups (in the console).
- Brand set up.
- First approved post.
- First scheduled post.
- Upgrade.

**One north-star for the site:** visitors who reach a first approved post.

**Tools:** Vercel Analytics plus consent-gated events. Keep tools to what you need.

---

## 11. Implementation roadmap

Each phase ends with something shippable. Sizes are relative, not dates.

### Phase 0: decide and unblock (small) — done

- **Decisions:** D1–D6 settled on 2 November 2026 (section 13).
- **Rules:** `AGENTS.md` and `CLAUDE.md` revised from agency positioning to the product-led positioning and the Automated Social Post name.

*Exit:* reached. This document is approved, and the rules match it.

Three things are still open before Phase 1 can finish:

- Trademark protection for "NegiFlow" in classes 9, 35 and 42 (D2). The product names are descriptive, so they need no clearance of their own.
- A plan-data source on the platform side for the website to read (D5).
- Agreement with the platform repo on when the app adopts the Automated Social Post name.

### Phase 1: foundation (medium)

- **Brand system in NDS:** neutral parent, Automated Social Post accent, logo, type (Manrope, Public Sans, Geist Mono), marketing display scale.
- **Move the website onto NDS** tokens and components. Retire the blue.
- **Product registry** and page templates (section 6).
- **New global nav and footer.** Log in on desktop; Start free.
- **Cookie banner:** fix it on phones.
- **Redirect map** for `/services`.
- **A source for plan data** that the website reads (from the platform), so prices are never copied.

*Exit:* the current site renders in the new system, with no content change yet.

### Phase 2: Automated Social Post on negiflow.com (large)

- **Pages:** homepage (section 4), `/automated-social-posts`, `/automated-social-posts/pricing`, `/automated-social-posts/faq`, `/about`, `/custom-automation` (moved services).
- **Content Engine:** redirect it to Automated Social Post.
- **Hero demo** built from real NDS components; the step-by-step scroll frame.
- **Discovery:** per-page OG images, SoftwareApplication JSON-LD, sitemap and `llms.txt` rebuilt from the registry.
- **Privacy:** the policy covers or links to Automated Social Post's (F2).
- **Copy:** all of it through the humanizer, then checked against the product.

*Exit:* a visitor can understand Automated Social Post, see real prices, and start free from negiflow.com.

### Phase 3: acquisition (medium, ongoing)

- Channel pages, the first guides, and the measurement events.
- NegiFlow's own channels run on Automated Social Post.
- Collect the first customer quotes and examples.
- Small paid tests.

*Exit:* a measured funnel from first visit to first approved post to paid.

### Phase 4: ready for product two (small, when needed)

- The Products menu, `/products` index and the second product's accent.
- The console becomes the account home, with a product switcher. This is platform work, planned separately.
- Decide on the logo's neutral version.

*Exit:* product two launches by adding a registry entry and its content.

---

## 12. Final recommendation

**Make NegiFlow a calm, product-led brand with one strong idea, "AI that does the busywork and asks before it acts", and launch it honestly around Automated Social Post as its first product.**

What each perspective contributes:

- **Product designer:**
  - A branded house: NegiFlow plus descriptive product names.
  - A product registry with status rules, so nothing unbuilt gets shown.
  - One page template every product follows.
- **UX/UI designer:**
  - Two-level navigation: global, then a sticky product nav.
  - A spotlight homepage that grows by tiles, never by redesign.
  - Phones first, WCAG 2.2 AA.
  - One design system shared with the app (NDS).
- **Motion designer:**
  - Motion only where it explains the product (idea to posts to approved to scheduled), built from the real interface.
  - A still final state for reduced motion.
  - Nothing decorative.
- **Content strategist:**
  - The approval-first principle becomes the brand's central idea.
  - "Automated Social Post is our first" carries the bigger story without false claims.
  - One term per thing, one FAQ source, and no numbers you can't prove.
- **Growth:**
  - Start free (no card) as the single action.
  - Product pages and pricing on the main domain for search.
  - Use the product for NegiFlow's own social channels.
  - Measure to the first approved post.

What I'd do first:
1. Settle D1 (services) and D3 (colour).
2. Build the NDS foundation.
3. Ship the Automated Social Post pages.

---

## 13. Decisions made

All six were settled on 2 November 2026. Every recommendation was accepted except D2, which went further than recommended: rather than giving the product a name of its own, NegiFlow is the brand and the product, and the automation products underneath it carry descriptive names.

| # | Decision | Outcome |
| --- | --- | --- |
| D1 | What happens to the automation services | **Secondary line.** They move to a "Custom automation" section reachable from the footer and About, not the header. All 17 service pages stay for their existing rankings. Content Engine is retired and redirected to Automated Social Post. The public agency pricing goes, replaced by "scoped and quoted", so "Growth" means one thing. |
| D2 | Product naming | **No invented product names.** NegiFlow is the brand and the product. The automation products under it are named for what they automate, and the first is Automated Social Post at `/automated-social-posts`. A coined sub-brand was considered and rejected after a trade mark search. Descriptive names need no clearance, so "NegiFlow" is the only name left to protect. |
| D3 | Visual identity | **Neutral parent, one accent per product.** Ink and white as the parent brand, orange reserved for calls to action as Automated Social Post's accent, and the app's logo everywhere. The blue is retired. |
| D4 | Homepage hero | **Product spotlight.** Lead with Automated Social Post; the company story sits in a band lower down. |
| D5 | Pricing source | **Read from the platform.** Prices are never typed into the website. This needs a plan-data source on the platform side. |
| D6 | Docs location | **Stay on console.negiflow.com,** linked from the site. Revisit after Phase 3. |

### What these decisions commit you to

- **Work in the platform repo, not this one:** a plan-data source for the website to read (D5), and adopting the Automated Social Post name in the app (D2).
- **A rename across both properties.** The app calls itself "NegiFlow" today, with no product name. Automated Social Post is new to the site and the app, so both need to adopt it together or the click-through is confusing.
- **Retiring the blue touches every page in this repo** (D3). It's the largest single piece of visual work.
- **Dropping the public agency pricing changes how automation leads qualify themselves** (D1). Expect more enquiries that don't fit, and a shorter path for the ones that do.

### Next

A design spec: page wireframes and the NDS marketing layer. Then an implementation plan, phase by phase.
