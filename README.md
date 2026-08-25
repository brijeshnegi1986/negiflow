# NegiFlow

Marketing site for NegiFlow — an independent product & AI studio. Built with Next.js (App Router), TypeScript and Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

- `src/app` — routes, layout, global styles, the `/api/contact` route
- `src/components` — one component per homepage section, plus `ui/` primitives (Button, Container, Reveal, icons)
- `public/brand` — logo assets

## Notes

- The contact form posts to `src/app/api/contact/route.ts`, which currently just validates and logs the submission — it isn't wired to a real email provider yet. Plug in something like Resend or SendGrid before relying on it in production.
- Footer social links (`src/components/Footer.tsx`) use placeholder URLs — update with the real LinkedIn profile.
- The contact email (`contact@negiflow.com`, in `src/components/ContactSection.tsx`) is a placeholder — update once the domain/inbox exists.
