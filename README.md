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

CI (`.github/workflows/ci.yml`) runs lint, typecheck, tests, a production build and a production dependency audit on every push to `main` and every pull request.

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
| Discovery form (homepage) | `POST /api/contact` | `src/lib/discovery.ts` |
| Enquiry / register interest (solution pages) | `POST /api/enquiry` | `src/lib/enquiry.ts` |

Both routes use `handleFormPost` (`src/lib/form-route.ts`), which:

1. rate limits per IP (5 submissions per 10 minutes, per instance),
2. validates the body against the schema the client form also uses,
3. verifies the Cloudflare Turnstile token on the server (fails closed, 5 second timeout),
4. emails the team through Resend (`src/lib/email.ts`), with every value HTML-escaped.

A rejected field comes back as `{ ok: false, field }`, and the form shows the message beside that field.

### Configuration and alerts

- Server-only variables are read in `src/lib/env.ts`. Browser-safe ones (`NEXT_PUBLIC_*`) are in `src/lib/public-config.ts`.
- A Vercel **production** build fails if a variable the forms need is missing, so a deploy can't silently drop leads.
- Delivery and Turnstile failures go through `reportError` (`src/lib/monitoring.ts`): one JSON log line tagged `negiflow-alert`, plus a message to `ALERT_WEBHOOK_URL` if it's set.

## Deploying

Vercel deploys `main` to production and every branch to a preview.

1. Set every variable from `.env.example` in the Vercel project's Environment Variables, using the real Turnstile keys from Cloudflare. The test keys are refused in production.
2. Set `ALERT_WEBHOOK_URL` to a Slack or Discord incoming webhook so someone hears about a broken form. Alternatively, add a Vercel log alert on `negiflow-alert`.
3. Add a Vercel Firewall rate-limit rule for `/api/*`. The in-app limiter only counts per function instance.
4. If previews should accept form submissions, add their hostnames to `TURNSTILE_HOSTNAMES` for the Preview environment and to the Turnstile widget in Cloudflare.

Security headers (CSP, HSTS, `frame-ancestors`, referrer and permissions policies) are set in `next.config.ts`. If you add a third-party script, image or frame, add its origin to the CSP there.

## Tests

Vitest with Testing Library, in jsdom. Tests sit next to the code they cover (`*.test.ts(x)`): the API routes, validators, Turnstile, rate limiting, UTM handling, cookie consent, the catalogue rules, and the client forms.
