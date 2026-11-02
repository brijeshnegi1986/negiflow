# NegiFlow Website — Project Instructions

## Project

This repository contains the NegiFlow marketing website.

NegiFlow is an AI implementation and automation business that helps businesses identify, design, and implement practical AI agents and automated workflows around the way their business actually works.

The website should communicate that NegiFlow is a **practical AI implementation partner**, not a generic AI tools catalogue or an AI hype website.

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

> NegiFlow helps businesses identify, design and implement practical AI agents and automated workflows around the way their business actually works.

The brand should communicate:

* Practical AI implementation
* Business automation
* AI agents
* Workflow automation
* Integration with existing business processes
* Reduced repetitive manual work
* Clear business value
* Human oversight where appropriate
* Implementation rather than AI experimentation for its own sake

The website should reinforce the principle:

> Not AI for the sake of AI.

Do not position NegiFlow as a generic chatbot company.

Do not make the website feel like an AI model marketplace.

Do not imply that every business needs AI.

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

NegiFlow may serve:

* Startups
* Growing businesses
* Mid-sized businesses
* Non-technical businesses
* Businesses with repetitive manual workflows
* Businesses that want practical AI implementation without building an AI team internally

Do not assume that all customers have the same technical maturity.

Copy should explain complex AI concepts in plain business language.

---

## 5. Website Messaging

The website should answer quickly:

1. What is NegiFlow?
2. Who is it for?
3. What business problems can it solve?
4. What can NegiFlow implement?
5. How does the engagement work?
6. What does it cost?
7. How can a potential client get started?

Prioritize clarity over cleverness.

Avoid vague statements such as:

* "Unlock the future of AI"
* "Revolutionize your business with AI"
* "Harness the power of intelligent automation"
* "Transform your business with cutting-edge AI"

unless they are replaced with specific, meaningful information.

Prefer concrete explanations of what the automation actually does.

---

## 6. Services

Potential NegiFlow services include practical business automation such as:

* AI content workflows
* Social content automation
* Invoice workflows
* Lead management
* Customer feedback processing
* Review aggregation
* Real-estate workflows
* Booking workflows
* AI agents
* Business process automation
* Internal knowledge workflows
* AI-assisted operational processes

These are examples, not a fixed service catalogue.

Do not invent services, integrations, capabilities, client results, or guarantees.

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

Where pricing is displayed:

* Keep it clear and easy to understand.
* Distinguish implementation/setup costs from recurring subscription or automation costs where applicable.
* Distinguish NegiFlow fees from third-party AI/API/infrastructure costs when relevant.
* Do not invent prices.
* Do not hide material recurring costs.
* Do not describe a service as free when ongoing infrastructure or API costs exist.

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

The website should make it easy for a potential client to understand the next step.

Use clear calls to action such as appropriate:

* Get started
* Book a consultation
* See how it works
* Explore automation
* Talk to NegiFlow

Do not overload every section with calls to action.

Important conversion paths should be obvious and accessible.

Forms should:

* Validate input
* Provide clear feedback
* Handle errors gracefully
* Avoid unnecessary fields
* Protect credentials and submitted information

---

## 15. Design Direction

NegiFlow should look like a credible modern technology/automation business without becoming a generic AI website.

Use the existing NegiFlow visual identity.

Primary brand references:

* Primary: `#1A6FD4`
* Dark: `#1E2235`
* Accent: `#D97706`

Do not arbitrarily change the brand palette.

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

The interface should communicate the business value of automation rather than simply showing that the website is technically sophisticated.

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
