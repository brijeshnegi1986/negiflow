# NegiFlow Website — Project Instructions

## Project

This repository contains the NegiFlow marketing website.

NegiFlow designs and implements practical AI agents and automated workflows around the way a business already runs. That automation work is the business, and it leads the website.

Alongside it, NegiFlow builds its own products. The first is **NegiFlow Automated Social Post**: it writes social posts in a business's own voice, waits for approval, then publishes them to the channels the customer has connected. It is one product inside the automation business, not the front door.

The website should communicate that NegiFlow is a **practical AI implementation partner that also builds its own products**, not a generic AI tools catalogue or an AI hype website.

The agreed positioning, information architecture, visual direction and roadmap are in `docs/strategy/2026-11-02-product-led-website-strategy.md`. Decisions D1–D6 in section 13 of that document are settled. Do not reopen them unless asked.

---

## 1. Repository Rules

* Treat this repository as an independent Git repository.
* Do not assume architecture, dependencies, commands, design systems, or deployment rules from other JeshApps projects.
* Inspect the repository before making changes.
* Read the project `CLAUDE.md` before modifying code.
* Keep changes isolated to this repository.
* Do not modify sibling projects in `~/JeshApps/` unless explicitly requested.
* Reuse existing components, styles, utilities, and patterns where appropriate.
* Do not introduce unnecessary dependencies.
* Avoid unrelated refactoring.

---

## 2. NegiFlow Positioning

The core positioning is:

> NegiFlow helps businesses identify, design and implement practical AI agents and automated workflows around the way their business actually works, and builds its own AI products alongside that work.

The brand's central idea is **AI that asks before it acts**. Every product inherits it.

The brand should communicate:

* Useful AI products, not AI experiments
* Approval before action: nothing goes out until the customer says so
* Work that sounds like the customer, not like a robot
* Plain speech about what the software can and cannot do
* Based in Australia and priced in AUD, working with businesses anywhere
* Clear business value

The website should reinforce the principle:

> Not AI for the sake of AI.

Lead with the automation work. Automated Social Post is a product within it and gets a spotlight on the homepage plus its own page; it does not take over the front door.

Do not position NegiFlow as a generic chatbot company.

Do not make the website feel like an AI model marketplace.

Do not imply that every business needs AI.

Do not limit the audience to Australia. Being based in Australia and pricing in AUD are facts to state plainly, but titles, metadata, structured data and copy should speak to small businesses anywhere, not "Australian businesses".

"Autopilot" framing is allowed in headlines and marketing copy, for example the homepage hero "Your business, on autopilot." It describes routine work running automatically. Where a specific workflow includes a human approval step, the detailed copy for it (product pages, workflow steps, FAQs) must still say so accurately.

---

## 3. Brand Separation

NegiFlow and Jesh Negi are related but distinct brands.

* `jeshnegi.com` represents Jesh Negi personally and professionally.
* `negiflow.com` represents NegiFlow as the AI/automation business.

Do not merge the brands unnecessarily.

When mentioning Jesh on the NegiFlow website, use only information that is supported by the repository or explicitly provided by Jesh.

Do not turn the NegiFlow website into a personal portfolio.

---

## 4. Target Customers

Automated Social Post is for **small businesses that have to post on social media and have no marketing team.** Typically:

* Owner-operators and sole traders
* Small service businesses: trades, clinics, cafés, studios, small agencies
* Businesses where the owner writes the posts themselves, usually at night
* Businesses already paying someone to post, who want more control over it

The custom automation line serves larger businesses with repetitive manual workflows.

Do not assume customers are technical. Most are not.

Copy should explain AI concepts in plain business language, and must never assume the reader knows what a prompt, a model or a token is.

---

## 5. Website Messaging

The website should answer quickly:

1. What does Automated Social Post do?
2. Who is it for?
3. What does it cost, and is there a free plan?
4. What happens automatically, and what stays with me?
5. Which channels does it support?
6. How do I start?
7. Who is NegiFlow, and what do they stand for? Lower down the page, never in the hero.

Product names are descriptive, never invented. NegiFlow is the brand and the product, and each product under it is named for what it automates. Write "NegiFlow Automated Social Post" on first mention, in page titles and in metadata, then "Automated Social Post" after that. Do not coin a brand name for a future product.

Use one term per thing: brand (not profile), channel (not account), AI post (as the plans define it).

Prioritize clarity over cleverness.

Avoid vague statements such as:

* "Unlock the future of AI"
* "Revolutionize your business with AI"
* "Harness the power of intelligent automation"
* "Transform your business with cutting-edge AI"

unless they are replaced with specific, meaningful information.

Prefer concrete explanations of what the automation actually does.

---

## 6. Products & Services

### The automation catalogue

The website shows NegiFlow's full solutions catalogue: four groups of work, named for the outcome (Get found, Win more work, Look after customers, Run the business), each with its solutions. Industries are a second way in (`/industries`), pointing back to the same solutions rather than listing products of their own. The data lives in `src/lib/catalogue/` and drives the Solutions menu, `/solutions`, the category pages (`/solutions/<category>`), the solution pages (`/solutions/<category>/<slug>`), the industry pages, the discovery and enquiry forms, the sitemap and `llms.txt`.

Route paths and console URLs are constants in `src/lib/routes.ts`; use them instead of typing paths. The catalogue is the source of truth for what NegiFlow offers. `src/lib/self-serve.ts` is a separate, smaller registry that only holds what the self-serve product pages need (slug, sign-up URL); do not add catalogue data to it.

Showing the whole catalogue is deliberate: it presents the full NegiFlow vision. It must never imply that an unfinished product is ready to use.

### Product status rules

Every catalogue product has exactly one status.

| Status | Meaning | Primary CTA | Rules |
| --- | --- | --- | --- |
| `available` | Fully built and ready to use | Get started | Only for a shipped product with its own live page. Describe only shipped features, as in the product's own docs |
| `custom-build` | NegiFlow designs, builds and runs it for the customer | Enquire (enquiry form) | Write "NegiFlow builds...". Never imply an off-the-shelf product, a sign-up or a trial. Pricing is the published "from" price (see the Pricing section), with the exact figure quoted after a discovery call |
| `in-development` | Planned for the NegiFlow platform | Register interest | Label it clearly. Never describe it as usable, and give no launch date unless one is committed |

The status badge appears on every product card and page. Change a product's status only when its real development state changes.

Today, **NegiFlow Automated Social Post** is the only `available` product. Everything else is `custom-build`.

### Automated Social Post

Market only what has shipped. For Automated Social Post that currently means brands and brand voice, AI and manual post creation, a version per channel, tone and length options, claim and safety checks, review and approval, image upload with per-channel cropping, the calendar, automatic publishing on Facebook and Instagram, reminder publishing on LinkedIn, retries, connection-expiry warnings, multiple brands on paid plans, and bring-your-own AI key on paid plans.

Threads and Pinterest are built but switched off by default. They can be switched on for an individual account, so describe them only that way (as the product FAQ does). Never list them alongside LinkedIn, Facebook and Instagram as channels every account gets.

Do not market any of the following, because they are not available: Google Business Profile, LinkedIn Company Pages, personal Facebook profiles, team members, or Team and Organisation plans.

Describing a product, feature, channel or plan as available when it isn't is the most serious content error possible in this repository.

### Custom automation services

`/custom-ai-agents` is the custom automation page, for work beyond the catalogue. It positions NegiFlow as an implementation partner that finds where AI fits, then designs, builds and runs custom AI agents and workflows. It is linked from the Solutions menu, the footer and the catalogue pages. `/services` redirects to it permanently.

The old `/services/<slug>` solution pages redirect permanently to the catalogue solutions that replaced them (`src/lib/catalogue/legacy-redirects.ts`). `/services/ai-content-automation` redirects to the Automated Social Post page.

Do not invent services, integrations, capabilities, client results, or guarantees. Product pages may name only tools from the `INTEGRATIONS` list in `src/lib/catalogue/types.ts`, as examples confirmed during discovery.

---

## 7. Automation Examples

When showing an automation example, explain the actual workflow.

For example:

```text
Business event
    ↓
NegiFlow automation
    ↓
AI processing
    ↓
Business system / integration
    ↓
Human approval when required
    ↓
Completed action
```

Where appropriate, explain:

* Trigger
* Inputs
* AI processing
* Integrations
* Human approval
* Output
* Business benefit

Do not make an automation appear fully autonomous when human review is actually required.

---

## 8. AI Model & Provider Neutrality

NegiFlow should not be tied publicly to a single AI model unless there is a specific strategic reason.

The underlying implementation may use:

* OpenAI
* Anthropic
* Google
* Qwen
* DeepSeek
* Mistral
* OpenAI gpt-oss
* Other suitable providers/models

The actual model should be selected based on the workflow requirements.

Do not claim that a particular model is the "best" model.

Do not make unsupported claims about model performance.

Prefer language such as:

> We choose the AI model and infrastructure based on the workflow, privacy requirements, performance needs and budget.

---

## 9. AI Model Licensing & Commercial Use

Follow the global AI model rules defined in the workspace `CLAUDE.md`.

Before introducing an AI model into a commercial/client-facing implementation:

* Verify its current license.
* Verify commercial-use permissions.
* Verify API terms where applicable.
* Verify current pricing.
* Verify relevant data/privacy policies.
* Distinguish free API tiers from genuinely free/open-weight models.
* Distinguish model licensing from hosting/infrastructure costs.

Never assume that a model is commercially usable simply because it is free to download.

---

## 10. Client Data & Privacy

NegiFlow may process business and customer data.

Design integrations with data minimization and security in mind.

* Send only the data required for the AI task.
* Never expose client credentials.
* Never expose API keys in browser code.
* Keep provider credentials server-side.
* Follow the project's established secret-management approach.
* Do not log sensitive client information unnecessarily.
* Do not claim that client data is private, encrypted, never stored, or never used for training unless that claim has been verified for the actual infrastructure and provider.

When privacy requirements are unclear, flag them rather than making assumptions.

---

## 11. Pricing

Pricing is an important part of the NegiFlow website.

**Automated Social Post prices are never typed into this repository.** The website reads plan data from the platform, so the site and the app cannot disagree. A hard-coded plan price is a bug, not a shortcut.

Where pricing is displayed:

* Keep it clear and easy to understand.
* Lead with the free plan: no card, no end date.
* State the currency. Prices are in Australian dollars, and no GST applies.
* Distinguish NegiFlow fees from third-party AI/API/infrastructure costs when relevant.
* Do not invent prices.
* Do not hide material recurring costs.
* Do not describe a service as free when ongoing infrastructure or API costs exist.

Custom automation shows one "from" price: **from $299 a month, plus setup from $750** (AUD, no GST). It lives in `CUSTOM_PRICING` in `src/lib/site.ts`; never type it anywhere else. Always label it as custom automation pricing and say beside it that Automated Social Post has its own plans, so the two are never confused. The exact price is quoted after a discovery call. Do not publish named plans or tiers for custom work: the old agency plan names clashed with Automated Social Post plan names, which is how "Growth" came to mean two different prices. That must not happen again.

Custom automation plans are month to month with no lock-in contract, and can be cancelled at any time.

Pricing should be easy for a non-technical business owner to understand.

---

## 12. Claims & Evidence

NegiFlow is a commercial business website.

Never fabricate:

* Client names
* Testimonials
* Reviews
* Case studies
* Revenue results
* Cost savings
* Hours saved
* Conversion improvements
* ROI
* Performance metrics
* Customer numbers
* Partnerships
* Certifications
* Awards
* AI performance claims

If an example is fictional, label it clearly as an example.

If a result is estimated rather than measured, label it as an estimate.

---

## 13. Marketing Content

All user-facing content must follow the global workspace humanization rule.

For content that is created, rewritten, expanded, or substantially edited:

```text
/humanizer:humanizer
```

must be used before finalizing the content.

Content should sound:

* Natural
* Specific
* Confident
* Practical
* Human
* Business-focused

Avoid generic AI-generated marketing language.

Do not add awkward wording or artificial mistakes simply to make text appear human.

Humanization must not change factual claims.

---

## 14. Conversion & UX

Every screen has one main action. On product pages that action is **Start free**.

| Context | Call to action |
| --- | --- |
| The main action, everywhere | **Start free** |
| Secondary | See how it works / See plans |
| Existing users | Log in |
| Custom automation pages only | Talk to us |

Rules:

* One name per action. Never mix "Start free" and "Get started" on the same site.
* "Book a Call" does not belong in the main navigation.
* Log in must be visible on desktop, not hidden in the mobile menu and the footer.
* Do not overload every section with calls to action. Some sections exist to build belief and carry no action at all.
* Carry `?product=automated-social-posts` and any UTM parameters through to the console, so attribution survives the move between domains. Render every sign-up link with `SignUpButton` (`src/components/SignUpButton.tsx`), which adds the current page's `utm_*` parameters.

Important conversion paths should be obvious and accessible.

Forms should:

* Validate input
* Provide clear feedback
* Handle errors gracefully
* Avoid unnecessary fields
* Protect credentials and submitted information

---

## 15. Design Direction

The direction is **calm precision**. The premium feel comes from restraint: generous white space, large confident type, one idea per screen, the real product as the imagery, and almost no decoration.

The website and the platform share one design system, NDS (`@jeshapps/nds`). Website-only needs, such as display type sizes and marketing section blocks, belong in NDS as a marketing layer, not as one-off CSS in this repository.

### Colour

A neutral parent brand, with one accent per product.

* Parent brand: near-black ink on white and cool greys. Ink is approximately `#0F172B`.
* Automated Social Post accent: `#FF6900`, with `#CA3500` for orange text.
* Orange is reserved for the main call to action. Nothing else uses it.
* Links are black and underlined.
* Dark bands are used sparingly: at most one per page.
* Status colours come from NDS and always carry words, never colour alone.

### Light and dark mode

The site is dark by default, with a light mode the visitor can switch to from the header (`ThemeToggle`). Both come from NDS on `data-theme`, so:

* Use the site tokens (`ink`, `paper`, `surface`, `line`, `action`), never `white`, `black` or hex values, for anything that sits on the page. `ink/10` is the theme-safe version of `white/10`.
* Use `var(--shadow-deep)` for heavy drop shadows; it softens in light mode.
* Use `Logomark variant="auto"` anywhere the logo sits on the page background.
* `.on-dark` bands stay dark in both modes.
* Check every UI change in both modes.

The former palette (`#1A6FD4`, `#1E2235`, `#D97706`) is retired. Do not reintroduce it.

Do not arbitrarily change the brand palette, and do not reach for the purple-and-cyan palette that most AI products use.

### Typography

Match the app, so screenshots and pages feel like one product.

* Headings: Manrope
* Body: Public Sans, 16px minimum on phones
* Prices, times and counts: Geist Mono, tabular figures

Inter is retired.

### Feel

The design should feel:

* Professional
* Modern
* Clear
* Technical but approachable
* Confident
* Premium without being excessive

Avoid excessive:

* Gradients
* Glassmorphism
* Glowing AI effects
* Floating robot imagery
* Neural-network clichés
* Decorative animations
* Stock AI imagery

### Imagery

* Show the product's own interface, in a clean frame. No fake laptops or device mock-ups.
* Sample posts use clearly fictional businesses and are labelled "Example".
* Channel logos follow LinkedIn's and Meta's brand guidelines.
* No stock photos of people at laptops, no robots, no neural networks, no glowing gradients.
* Real customer posts and real people only with permission, and only if genuinely real.

### Motion

Motion is used only where it explains something: an idea becoming posts, a draft becoming approved, approved becoming scheduled.

* Animate `transform` and `opacity` only. No layout shift.
* Every animated moment has a still final state, shown immediately under reduced motion.
* No entrance animations on every section, no scroll-jacking, no parallax, no animated gradients, no autoplaying video with sound.
* Demos loop at most twice, then rest on the final frame, with a visible pause and replay control.

The interface should communicate what the product does, rather than showing that the website is technically sophisticated.

---

## 16. Accessibility

Prioritize:

* Semantic HTML
* Keyboard navigation
* Visible focus states
* Appropriate contrast
* Accessible forms
* Descriptive labels
* Meaningful link text
* Appropriate image alt text
* Reduced-motion support
* Responsive layouts

Do not sacrifice accessibility for visual effects.

---

## 17. Performance

Prioritize:

* Fast page loads
* Optimized images
* Efficient fonts
* Minimal unnecessary JavaScript
* Efficient animations
* Minimal third-party scripts
* Good Core Web Vitals

Do not add libraries or third-party services without considering their performance and privacy implications.

---

## 18. SEO

Maintain technically sound SEO:

* Accurate page titles
* Accurate metadata
* Logical heading hierarchy
* Descriptive URLs
* Canonical URLs where appropriate
* Open Graph metadata
* Sitemap
* Robots configuration
* Structured data where appropriate and accurate

Do not keyword-stuff content.

Do not create SEO pages that provide little genuine value.

---

## 19. Security

Never commit:

* API keys
* Passwords
* OAuth secrets
* Private keys
* Certificates
* Database credentials
* `.env` files containing secrets
* Production credentials

Do not expose server-side credentials to client-side JavaScript.

Follow the existing security architecture.

---

## 20. Production Safety

Do not modify production:

* DNS
* Email configuration
* Domain settings
* Vercel configuration
* Database infrastructure
* Authentication configuration
* API credentials
* Third-party integrations

unless explicitly requested.

Inspect the current configuration before making production-related changes.

---

## 21. Testing

Before reporting work as complete:

* Run relevant tests.
* Run linting where configured.
* Run type checks where configured.
* Run the production build when appropriate.
* Test affected pages.
* Test important responsive states.
* Test forms and error states when relevant.
* Review the final Git diff.

Do not claim tests passed if they were not run.

---

## 22. Git

* Treat this repository independently.
* Do not amend existing commits unless explicitly requested.
* Do not rewrite history.
* Do not force-push unless explicitly requested.
* Do not commit secrets.
* Do not create commits unless requested.
* Before a requested commit, inspect `git status` and `git diff`.
* Ensure unrelated changes are excluded.
* Use concise commit messages describing the actual change.

---

## 23. Completion Standard

A task is complete only when:

* The requested functionality or content is implemented.
* Existing functionality remains intact.
* Relevant checks have been run.
* User-facing content has been humanized using `/humanizer:humanizer`.
* The final diff has been reviewed.
* No secrets have been introduced.
* No unrelated projects have been modified.
* Known limitations are clearly reported.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
