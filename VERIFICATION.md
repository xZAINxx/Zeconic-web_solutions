# Zeconic Web Solutions verification

30 December 2026 · Local production build on macOS · Next.js 16.5.3 · React 19.3.1 · Node 22.19.0

## Release checks

The six public pages and the missing-page response passed the local checks. The redesign is on a local branch. The public domain still serves its existing site.

| Check | Observed result |
|---|---|
| Build | ESLint, TypeScript with no emit, the Next.js production build and Git whitespace checks passed. |
| Page coverage | Home, Services, Portfolio, About, Pricing and Contact returned 200. A missing URL returned 404. Each page has one main heading. The six canonical URLs and social previews point at their public paths without query data. |
| Visual review | Inspected all sections at 1366 × 870 and 390 × 844. Reviewed the pinned sections at multiple positions and the homepage in normal flow with reduced motion. Checked the opening views, gallery and build scene again in WebKit and Firefox. |
| Responsive sizing | A Chrome sweep covered 348 combinations of route, width, input and motion preference. The 15 touch widths and 14 desktop widths ranged from 320 to 1920 CSS px. No page overflow or clipped text was reported. Checked the build texture at 1×, 1.5×, 2× and 3× after fixing a crop on high-density displays. |
| Content and visual exclusions | Removed unverified metrics, quotes and popularity claims. Reviewed the rendered pages and searched application, component and mail sources for the banned terms and gradient lettering. The remaining masks protect reading contrast or limit the drawing grid. Project images reproduce the sites as captured. |
| Link integrity | The [original audit](AUDIT.md) checked all six destinations on the public site and five live project sites. Local checks covered the service fragments, inquiry links, project index, menu and footer. |

## Browser and accessibility checks

The same [browser suite](tests/site.mjs) passed in Chrome 159, Playwright WebKit 27.2 and Firefox 162.0.1. Each engine ran the six routes and 404 at two widths with reduced motion. The 42 route scans reported zero violations under the configured axe-core 4.14.1 WCAG A/AA and best-practice rules. Additional Chrome scans covered normal motion and interactive states. The narrow Firefox profile used a touch-enabled viewport. Phone views are emulated. This work does not certify all WCAG criteria or replace testing with assistive technology and physical phones.

| Journey | What was exercised |
|---|---|
| Keyboard | Skip to main, mobile menu, outside dismissal, Escape, tab order, gallery focus, Radix arrow keys and modal focus return. WebKit on macOS used Option-Tab for links. Explicitly focusing the opener fixed WebKit returning focus to the wrong element after a click. |
| Motion | Pointer response, pause and resume, scrolling in both directions, direct project selection, swipe, stage shortcuts and switching reduced motion on while the page was open. Checked that the wheel engine, pinning and parallax stop. Turning off WebGL left the stills available. |
| Services and work | Checked all three in-page links and service prefills. Switched desktop and phone captures, zoomed, panned and restored fit at 320, 390, 768, 1366 and 1920 CSS px. Scrolling inside the dialog left the page in place. Checked a failed image, the scripted chat, sample posts and the About drawing. |
| Pricing | Checked an empty selection, the editor and the chatbot options. Recommendations advanced from Starter through Growth to Pro. Selections survived switching views. The comparison contained seven rows. Checked package links, FAQ controls and unrecognized prefill values. |
| Inquiry | Checked required fields, invalid entries, transfer of the project scope, service changes, disabled submission, simulated failure, draft preservation, retry, confirmation and reset. Malformed requests returned 400. Inspected the escaped HTML and plain-text notification using example data. |
| Fallbacks | Without JavaScript, phone navigation and direct email remained available. During WebGL loading or unavailability, the first frame remained visible. A failed project capture still had an external destination. |

### Contrast

Compared the rendered content and the opaque sRGB pairs below. The [WCAG text target](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) is 4.5 to 1 for normal text and 3 to 1 for large text. [Essential control boundaries](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) need 3 to 1. The pale form outline originally measured 2.83 to 1 and was darkened.

| Element | Foreground / background | Ratio |
|---|---|---:|
| Heading on canvas | #f5f7fa / #07090e | 18.56:1 |
| Body on canvas | #c6ccd7 / #07090e | 12.35:1 |
| Caption on raised surface | #a8b1c1 / #181c25 | 7.89:1 |
| Active selector | #aecfff / #263349 | 7.97:1 |
| Primary action | #ffffff / #2c5ed2 | 5.77:1 |
| Primary action on hover | #ffffff / #3364db | 5.27:1 |
| Header contact action | #101319 / #f5f7fa | 17.33:1 |
| Body on paper | #3a4352 / #f4f6f9 | 9.22:1 |
| Placeholder | #5c6674 / #ffffff | 5.82:1 |
| Error message | #8b211b / #fee9e8 | 7.74:1 |
| Selected service | #122f5f / #d7e6fc | 10.40:1 |
| Input outline against paper | #788498 / #f4f6f9 | 3.49:1 |
| Control outline on raised surface | #737d8f / #181c25 | 4.11:1 |

## Core Web Vitals

The [measurement script](tests/vitals.mjs) loads web-vitals in a fresh Chrome context for each visit. Each of the three profiles checked six routes, including two extra homepage visits, for 24 visits in total. The script opens the phone menu and exercises controls such as pause, switching the project layout, selecting a package and typing in the form. It never submits an inquiry.

The desktop profile is 1366 × 870. Both phone profiles use 390 × 844. The constrained phone uses 2× pixel density, disabled browser cache, 4× CPU slowdown, 150 ms latency, 1.6 Mbps downstream and 750 kbps upstream. These measurements use the local production build, software WebGL support and short scripted interactions.

| Observed range | Desktop | Emulated phone | Constrained phone |
|---|---:|---:|---:|
| Largest Contentful Paint (LCP) | 28–52 ms | 32–48 ms | 756–1,692 ms |
| Interaction to Next Paint (INP) | 32–48 ms | 32–112 ms | 32–48 ms |
| Cumulative Layout Shift (CLS) | 0 | 0 | 0–0.011418 |

The constrained homepage LCP samples were 1,684, 1,692 and 1,676 ms. Pricing had the highest observed CLS. The largest INP was 112 ms on the first unthrottled phone visit to the homepage.

The [Web Vitals good thresholds](https://web.dev/articles/vitals) are 2.5 seconds for LCP, 200 ms for INP and 0.1 for CLS. These ranges describe individual lab visits. Field status requires real traffic and 75th-percentile measurements by device class. The local run cannot establish that status.

## Handoff

See [README.md](README.md) for repeatable commands. Open `Compare.html` in the review folder to compare each original page with the rebuild at both widths. The folder also includes desktop and phone walkthroughs, section captures, browser logs, individual lab measurements and simulated inquiry states. Both silent videos were decoded end to end. The 12-day build shown on the homepage illustrates a sample project. Actual delivery dates are agreed after scoping.

The clean install reports peer version warnings from the import, JSX accessibility and React plugins nested under `eslint-config-next`. Their declared ranges end at ESLint 9. The project uses ESLint 10. The install, lint with zero warnings allowed, type checks, build and browser suite passed. These plugins run during development.

The design review above used simulated delivery and omitted the optional Chatbase widget. Physical iOS devices and live field metrics remain unverified.

## Production release preflight

Server delivery requires a project-specific Resend key, sender and recipient. The build switches to an explicit email draft if a setting is absent.

- An isolated Node 24 install passed lint, type checks, the production build and the package audit. Chrome, WebKit and Firefox each passed the first-party suite with server delivery enabled and disabled. The browser suite intercepts valid submissions and blocks third-party scripts.
- A separate local receiver exercised the built contact API and the Resend SDK for all four services. It checked recipient, reply address, HTML escaping, plain text, validation, provider rejection, missing receipt and missing configuration. Chrome exercised rejection, draft recovery, retry, successful receipt and reset through the same local transport on desktop and phone.
- Zenix opened on the existing public site. The release build used its public embed and displayed the greeting and an editable composer at 320, 390, 1024 and 1440 pixels. Escape returned focus to the contact control. The quote survived opening and closing chat. Returning home by logo showed the hero after the route-scroll fix.
- The public launch checker passed against the configured local build. It requires the redesigned public pages and server delivery mode to pass after deployment. Inbox receipt and an actual Zenix reply require separate live sends. No real inquiry or chat message was sent during preflight.
