# Zeconic Web Solutions

Six public pages and a project inquiry endpoint for Zeconic Web Solutions. The [site audit](AUDIT.md) explains what changed, [DESIGN.md](DESIGN.md) specifies the interface and [VERIFICATION.md](VERIFICATION.md) records browser tests and remaining limits.

## Local development

Use Node.js 22.19 or later in the 22.x line and npm. Run `npm ci` and `npm run dev`. Open [the local site](http://127.0.0.1:3001/). Stop the dev server before testing the production build on the same port.

```sh
npm run lint
npm run typecheck
npm run build
npm start -- -p 3001 -H 127.0.0.1
```

## Browser checks

Keep the production server running. In a second terminal, run `npm run test:site` for keyboard, accessibility, motion, route and inquiry checks in an installed Chrome browser. The suite intercepts form submissions. To repeat the checks in the other two engines, use the project copy of Playwright Core.

```sh
npx playwright-core install webkit firefox
TEST_BROWSER=webkit npm run test:site
TEST_BROWSER=firefox npm run test:site
```

On macOS, if Firefox reports a missing profile folder, give this run a [temporary home](https://github.com/microsoft/playwright/issues/42768) with `CFFIXED_USER_HOME="$(mktemp -d)" TEST_BROWSER=firefox npm run test:site`. The browser checks use disposable contexts. No personal browser profile is required.

Use `npm run --silent test:vitals > /tmp/zeconic-vitals.csv` for a separate 24-visit Chrome lab sample. Run it without other tests competing for CPU. See [verification](VERIFICATION.md) for the device and network conditions. Set `PORT` for a different local test server. Run `node scripts/share-image.mjs` against a running build to regenerate the 1200 × 630 social image after changing the hero.

## Where to work

- Next.js 16 and React 19 render the six pages. The contact route reads approved query parameters on the server. The other five pages are prerendered. Each page uses `lib/metadata.ts` to provide a canonical URL and a social preview without query parameters. This module also sets the public origin for the sitemap and robots file.
- Tailwind maps the semantic tokens in `app/globals.css`. Bricolage Grotesque and Geist are self-hosted. Lucide supplies the controls. Shared compositions, previews and service demos have separate style sheets. Pricing, About and Contact import their own styles.
- `components/home/HeroNetwork.tsx` coordinates the moving wire ribbon, the pointer, the pause button and the four plates of the Three.js mark in `components/3d/brandModel.ts`. A responsive first frame remains visible during loading, reduced motion and WebGL failure.
- `HomeScroll` enables Lenis on desktop wheels. Motion binds scroll position to the hero, project track, closing crop and build sequence. Native sticky layouts and the caption timeline live in `app/home-motion.css`. `ProcessScene` loads the second Three.js model on approach. The model uses the Atif Solutions page to show an illustrative build.
- `lib/projects.ts` pairs real desktop and mobile captures from `public/screenshots`. The portfolio and Services share the device switch and zoom dialog. Preserve alt text, real links and the image fallback when adding projects.
- Preserve the service anchors in `lib/services.ts`. `ServiceDemo` provides a scripted conversation, interactive layout preview and sample posts. The sample conversation uses fixed answers and is independent of Chatbase.

## Quote and delivery

`lib/scope.ts` supplies the options for the finder and the contact prefill. Radix tabs switch between the finder, comparison and packages. Keep comparison rows and package descriptions aligned. The query string carries approved service, plan or feature identifiers. Name, contact email and visitor-entered notes stay out of the URL.

Try [a Growth quote](http://127.0.0.1:3001/contact?plan=Growth&needs=editor,analytics), [a chatbot inquiry](http://127.0.0.1:3001/contact?service=ai-chatbot) or [a call request](http://127.0.0.1:3001/contact?request=call). A call request requires a follow-up to agree on a time.

See `.env.example` for configuration names. Keep local values in `.env.local`. Resend needs `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`. The internal email uses Central time. Without delivery settings, the endpoint reports failure and the page offers direct email. Chatbase loads only with `NEXT_PUBLIC_CHATBASE_BOT_ID`. The site is connected to Vercel through the main branch. The redesign remains on a local branch.
