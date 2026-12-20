# NegiFlow website

The marketing site for NegiFlow (negiflow.com): practical AI automation for small businesses, plus NegiFlow's own products, starting with Automated Social Post.

Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS v4 and the NegiFlow design system (`@jeshapps/nds`). Hosted on Vercel.

Before changing anything, read `CLAUDE.md` and `AGENTS.md`. They hold the positioning, content, pricing and brand rules.

## Getting started

You need Node.js 22 or later.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

`.env.example` lists every environment variable with a comment on what it does. The defaults there use Cloudflare's always-pass Turnstile test keys, so the forms work locally once you add a Resend key and the two email addresses. Without them, the forms answer with a 500 and log an alert.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no output |
| `npm test` | Vitest, once |
| `npm run test:watch` | Vitest in watch mode |
| `npm run check` | Lint, typecheck and tests together |
| `npm run format` | Prettier, writes changes |
| `npm run format:check` | Prettier, fails on unformatted files |

CI (`.github/workflows/ci.yml`) runs lint, typecheck, a Prettier check, tests, a production build and a production dependency audit on every push to `main` and every pull request.

## How it fits together

- `src/app`: routes. Pages are statically generated server components. Each page wraps itself in `PageShell` (skip link, header, `main`, footer, JSON-LD).
- `src/lib/catalogue`: the solutions catalogue. One typed source for the Solutions menu, solution, category and industry pages, the enquiry form, the sitemap, redirects and `llms.txt`. `catalogue.test.ts` enforces its rules.
- `src/lib/self-serve.ts`: the self-serve products (Automated Social Post) and their console sign-up links.
- `src/lib/routes.ts`: route paths and console URLs.
- `src/lib/site.ts`: site-wide constants, including the one published custom automation price.
- `src/components`: page sections; `ui/` holds primitives (Button, Container, form fields, icons); `forms/` holds the shared form hook and parts.

### Lead capture

Two forms send leads by email:

| Form | Endpoint | Schema |
| --- | --- | --- |
| Discovery form (homepage) | `POST /api/discovery` (old address `/api/contact` still works) | `src/lib/discovery.ts` |
| Enquiry / register interest (solution pages) | `POST /api/enquiry` | `src/lib/enquiry.ts` |

Both routes use `handleFormPost` (`src/lib/form-route.ts`), which:

1. rate limits per IP (5 submissions per 10 minutes, per instance),
2. refuses bodies over 32 KB, then validates the body against the schema the client form also uses,
3. verifies the Cloudflare Turnstile token on the server (fails closed, 5 second timeout),
4. emails the team through Resend (`src/lib/email.ts`), with every value HTML-escaped. Network errors, rate limits and Resend server errors are retried twice with the same idempotency key, so a retry can't send a lead twice.

Leads aren't stored anywhere else: if Resend is still failing after the retries, the visitor sees an error that suggests emailing instead, and an alert fires.

A rejected field comes back as `{ ok: false, field }`, and the form shows the message beside that field.

### Configuration and alerts

- Server-only variables are read in `src/lib/env.ts`. Browser-safe ones (`NEXT_PUBLIC_*`) are in `src/lib/public-config.ts`.
- A Vercel **production** build fails if a variable the forms need, or `ALERT_WEBHOOK_URL`, is missing, or if either Turnstile variable holds a Cloudflare test key. A deploy can't silently drop leads.
- Delivery and Turnstile failures go through `reportError` (`src/lib/monitoring.ts`): one JSON log line tagged `negiflow-alert`, plus a message to `ALERT_WEBHOOK_URL`. Ordinary Turnstile rejections (bots) are logged only; a solved challenge for the wrong hostname or action is alerted on, because it usually means a configuration mistake.

## Deploying

Vercel deploys `main` to production and every branch to a preview.

1. Set every variable from `.env.example` in the Vercel project's Environment Variables, using the real Turnstile keys from Cloudflare. A production build refuses the test keys.
2. Set `ALERT_WEBHOOK_URL` to a Slack or Discord incoming webhook so someone hears about a broken form. The production build fails without it.
3. Apply the Firewall rate-limit rule with `scripts/firewall-rate-limit.sh` (10 POSTs a minute per IP to `/api/*`). Stage it in log mode, review the Firewall traffic page, then run it again with `enforce` and publish. The in-app limiter only counts per function instance.
4. Protect `main` on GitHub so a pull request can only merge when the CI check ("Lint, typecheck, test and build") passes. Vercel deploys whatever lands on `main`, so this is what stops a red build going live.
5. If previews should accept form submissions, add their hostnames to `TURNSTILE_HOSTNAMES` for the Preview environment and to the Turnstile widget in Cloudflare.

`@jeshapps/nds` installs from a GitHub tarball of the public `brijeshnegi1986/nds` repo, with an integrity hash in `package-lock.json`. If that repo ever goes private, `npm ci` fails in CI and on Vercel: publish NDS to a registry and add the token to both first.

Security headers (CSP, HSTS, `frame-ancestors`, referrer and permissions policies) are set in `next.config.ts`. If you add a third-party script, image or frame, add its origin to the CSP there.

## Tests

Vitest with Testing Library, in jsdom. Tests sit next to the code they cover (`*.test.ts(x)`): the API routes, validators, Turnstile, rate limiting, UTM handling, cookie consent, the catalogue rules, and the client forms.
