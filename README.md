# Zeconic Web Solutions

Marketing website for Zeconic Web Solutions, a sub-brand of Zeconic LLC.

## Development

Run `npm ci` followed by `npm run dev`. Open [the local site](http://localhost:3001).
Use `npm run lint` and `npm run build` for checks. Stop the dev server before building because both use the same Next.js output folder.

- Next.js 14 App Router serves six pages and the contact endpoint.
- Tailwind uses theme variables from `app/globals.css`. The Geist fonts live in `app/fonts`.
- CSS and Framer Motion handle transitions. The homepage uses `public/zeconic-glass.webp` for the hero.
- Portfolio data lives in `lib/projects.ts`, with images in `public/screenshots/`.

## Contact and pricing

Pricing cards and the comparison table live in `components/pricing/PricingTiers.tsx`. Keep their details in sync. The contact page recognizes `?plan=Growth`, `?service=ai-chatbot`, and `?request=call` as examples of editable prefills. A request for a call sends an inquiry and leaves scheduling to the team.

Use `.env.example` for environment variable names. Keep local settings in `.env.local`. The contact endpoint uses Resend. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` for delivery. To test success and failure without delivering mail, intercept `POST /api/contact` in the browser test. Chatbase loads only when `NEXT_PUBLIC_CHATBASE_BOT_ID` is configured.

## Deployment

Vercel auto-deploys pushes to main. Configure the integration settings and `NEXT_PUBLIC_SITE_URL` in the deployment environment.
