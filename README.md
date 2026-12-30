# Zeconic Web Solutions

Marketing website for Zeconic Web Solutions, a division of Zeconic LLC. See [audit and architecture decision](AUDIT.md), [design system](DESIGN.md) and [verification](VERIFICATION.md).

## Development

Run `npm ci` and `npm run dev`. Open [the local site](http://127.0.0.1:3001/). Stop the dev server before building because both use the same Next.js output directory. Run `npm run lint`, `npx tsc --noEmit` and `npm run build`. Preview the production build with `npm start -- -p 3001 -H 127.0.0.1`.

- Next.js 14 App Router serves six pages and the contact endpoint. Server components handle static content. Client components own interactive state.
- Tailwind maps the semantic tokens in `app/globals.css`. The fonts are self-hosted Geist and Bricolage Grotesque. Lucide supplies interface icons.
- Keep service IDs in `lib/services.ts` stable for fragment links. Project data lives in `lib/projects.ts` with images in `public/screenshots`. Use documented work. Unverified testimonials and aggregate statistics were removed.

## Homepage motion

- `HeroNetwork` manages the 30 fps Canvas background and the rotation of the layered SVG in `Sculpture`. The pause control stops autonomous motion. Visibility, intersection and reduced motion settings suspend rendering.
- `HomeScroll` enables Lenis for desktop wheels. Touch and keyboard scrolling stay native. Motion drives the hero parallax, horizontal project row and example build timeline. Sticky breakpoints live in `app/home-motion.css`.
- `ProcessScene` loads the Three.js model in `components/3d/siteModel.ts` near the viewport. The Atif Solutions preview is the fallback. Reduced motion uses normal document flow.
- Check the project row with Tab and Shift+Tab at desktop width. On touch devices all four projects should be available in the grid.

## Contact and pricing

Radix tabs in `components/pricing/PricingTiers.tsx` present packages, comparison and the finder. Keep the table and package definitions aligned. `lib/scope.ts` defines the allowed options, tiers and text used by the finder and server-side inquiry prefill. Only approved identifiers enter the URL. Visitor contact information and free text stay out of it.

Try `/contact?plan=Growth&needs=editor,analytics`, `/contact?service=ai-chatbot` or `/contact?request=call`. The inquiry is editable. A call request still needs a reply to agree on a time.

Use `.env.example` for variable names and keep local values in `.env.local`. Resend uses `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`. The HTML notice shows Central time. Test delivery states by intercepting `POST /api/contact` to avoid sending email. Chatbase loads only with `NEXT_PUBLIC_CHATBASE_BOT_ID`.

## Deployment

Vercel deploys pushes to main. Configure the public site URL and integration settings in the deployment environment.
