# NegiFlow Website — Claude Code Instructions

This is the NegiFlow marketing website.

Read `AGENTS.md` before making changes and follow the project requirements defined there.

The agreed positioning, information architecture and roadmap are in `docs/strategy/2026-11-02-product-led-website-strategy.md`. Read it before any work touching positioning, navigation, the homepage, pricing or the brand.

Also follow the workspace-level instructions in:

```text
~/JeshApps/CLAUDE.md
```

The workspace instructions apply globally unless this project's more specific requirements override them.

---

## Claude Workflow

For meaningful changes use:

```text
Understand
→ Inspect
→ Plan
→ Implement
→ Humanize content
→ Test
→ Review
→ Report
```

Do not make large changes before understanding the existing implementation.

---

## 1. Before Coding

Inspect:

* Repository structure
* `package.json`
* Framework configuration
* Existing components
* Existing styles/design tokens
* Existing routes/pages
* Existing content
* Existing API/integration patterns

Before creating a new component, check whether an existing component can be reused.

Before adding a dependency, determine whether the project already has an equivalent capability.

---

## 2. Content Workflow

Whenever you create or substantially modify user-facing content:

1. Draft or edit the content.
2. Run:

```text
/humanizer:humanizer
```

3. Review the humanized content yourself.
4. Verify that factual claims have not changed.
5. Check that the content fits NegiFlow's positioning and voice.
6. Finalize.

Never skip the humanizer step for convenience.

If the command is unavailable, do not pretend it was run. Perform a manual human-writing review and report that the command was unavailable.

---

## 3. NegiFlow Voice

Write like a knowledgeable person explaining practical technology to a business owner.

Prefer:

> Tell NegiFlow what you want to say. It writes a version for LinkedIn, Facebook and Instagram in your brand's voice, and nothing goes out until you approve it.

over vague AI marketing language.

"Autopilot" framing is fine in headlines and marketing copy. When describing how a specific workflow works, be accurate about where a person approves: "you approve it, then it goes out on schedule".

Be:

* Clear
* Direct
* Specific
* Practical
* Confident
* Human

Avoid:

* AI hype
* Buzzword-heavy copy
* Empty claims
* Generic SaaS language
* Overly polished corporate language
* Fake urgency
* Unsupported ROI claims
* Claiming a specific workflow runs without approval when it actually includes an approval step
* Numbers you cannot prove: time saved, customer counts, posts published, ROI

---

## 4. Positioning

Keep NegiFlow positioned as a **practical AI implementation partner that also builds its own products**.

The automation work leads: it is the business and the homepage. **NegiFlow Automated Social Post** is one product inside it, with a spotlight on the homepage and its own page.

The site should communicate:

> Not AI for the sake of AI.

When adding a feature or section, ask:

* What business problem does this solve?
* Who would use it?
* What does the product actually do?
* What happens automatically, and on which channel?
* Where does the customer stay in control?
* What does the customer need to provide?
* What do they get?
* What is its status: available, custom build or in development?

If the answer is unclear, improve the explanation rather than adding more marketing language.

Only an available product may be described as ready to use. A custom build is something NegiFlow builds for the customer, and an in-development product is not usable yet. The status rules are in `AGENTS.md` section 6.

---

## 5. AI Provider Selection

When implementing AI functionality:

* Do not automatically choose the most familiar provider.
* Consider local/open-weight models when appropriate.
* Consider API models when they provide a meaningful advantage.
* Check current pricing and licensing for commercial use.
* Consider client privacy and data requirements.
* Keep provider-specific implementation isolated where practical.
* Never expose API keys in client-side code.

Follow the AI model rules in the workspace-level `CLAUDE.md`.

---

## 6. UI Changes

For UI work:

* Reuse existing components, and prefer NDS components over new local ones.
* Follow the brand direction in `AGENTS.md` section 15: a neutral ink parent brand, with orange reserved for the main call to action.
* Do not reintroduce the retired blue palette.
* Check desktop and mobile behavior.
* Consider accessibility.
* Consider loading, empty, error, and success states where applicable.
* Avoid decorative UI that does not improve understanding.

Do not redesign unrelated sections while implementing a focused request.

---

## 7. Forms & Lead Generation

For contact/get-started forms:

* Keep the number of fields appropriate.
* Validate inputs.
* Provide clear error messages.
* Provide clear success feedback.
* Do not expose credentials.
* Follow the existing email/integration architecture.
* Do not silently change recipient addresses, sender addresses, or production integrations.

When modifying a form integration, inspect the existing environment variables and API implementation first.

---

## 8. Pricing

Pricing is part of NegiFlow's product communication.

When changing pricing content:

* Read Automated Social Post plan data from the platform. Never type a plan price into this repository.
* Do not invent new prices.
* Make recurring costs clear, and state that prices are in Australian dollars with no GST.
* Lead with the free plan: no card, no end date.
* Custom automation shows only the "from" price in `CUSTOM_PRICING` (src/lib/site.ts): from $299 a month plus setup from $750, with the exact price quoted after a discovery call. No named plans or tiers. Plans are month to month, no lock-in.
* Distinguish NegiFlow charges from third-party usage costs where relevant.

If the requested pricing conflicts with existing business requirements, flag the conflict before changing it.

---

## 9. Visual & Brand Review

After significant UI changes, verify:

* Typography
* Spacing
* Alignment
* Hierarchy
* Responsive behavior
* CTA visibility
* Form states
* Accessibility
* Brand consistency

Do not judge a UI change solely by whether the page compiles.

---

## 10. Testing

After implementation:

* Run relevant tests.
* Run lint/type checks where configured.
* Run the production build when appropriate.
* Verify affected routes/pages.
* Review the Git diff.
* Confirm that no secrets were introduced.

If something could not be tested, say so explicitly.

---

## 11. Git Safety

* Do not amend commits unless explicitly requested.
* Do not rewrite history.
* Do not force-push.
* Do not create commits unless requested.
* Before a requested commit, inspect the diff.
* Keep commits focused.
* Do not include unrelated changes.

---

## 12. Reporting

When complete, report briefly:

* What changed
* Important implementation decisions
* Tests/checks performed
* Any limitations
* Any follow-up work

Do not claim that a feature is production-ready unless the relevant verification has actually been performed.
