# Redesign verification

30 December 2026 · Local Next.js production build · Chrome on macOS

## Findings

- Production build, ESLint, TypeScript with no emit and Git whitespace checks passed. Six public routes and the fallback page rendered. The deliberately missing route returned HTTP 404.
- Compared full-page captures of the homepage, Services, Portfolio, About, Pricing and Contact at 1366 × 870 and 390 × 844. Captured pinned regions at several scroll positions because a whole-page still cannot represent a sticky sequence. The review bundle includes stationary homepage views and a separate set of motion frames.
- With reduced motion, checked 320, 390, 640, 768, 820, 1024 and 1440 CSS px for horizontal overflow and clipped text. No document overflow or clipped labels detected. Touch tests used phone emulation.
- Removed promotional statistics, unverified quotes, popularity claims, mock browser chrome, ornamental numbering and decorative glow. A final search of app, component and mail sources found no banned sales terms or gradient text. The hero network uses a transparency mask for reading contrast. The project timeline uses a masked drafting grid.
- Checked the original live links in [AUDIT.md](AUDIT.md). All six main pages and all five project destinations responded. The review neither submitted a public form nor modified production.

## Accessibility and interactions

Chrome and axe-core reported no violations in the final tested WCAG A/AA and best-practice checks at desktop and phone sizes. The original contrast findings were absent. This work included keyboard checks and visual review. It does not certify conformance in every browser or assistive technology.

| Check | Result |
|---|---|
| Skip link, mobile navigation | Focus reaches main. Escape restores toggle focus. Outside click and navigation close the menu. |
| Motion | Pointer, pause, play and offscreen suspension worked. Switching reduced motion on removed the wheel engine, sticky sequence, parallax and active loop. |
| Project gallery | Scroll and arrow controls moved both ways. Keyboard focus brought clipped projects into view. Resizing to phone width cleared the horizontal translation. |
| Process | Desktop and touch emulation reached Discovery, Design, Build and Launch in both directions. With WebGL disabled the actual project image remained visible. |
| Services | All three fragment links reached the requested section below the header. Each quote opened the corresponding project type. |
| Pricing | Arrow keys switched Radix tabs. All seven comparison rows rendered. Empty scope suggested Starter, editor suggested Growth, adding chat suggested Pro. Selections survived switching tabs. The quote retained the approved choices. Unknown identifiers were ignored. |
| Contact | Required fields, invalid input, disabled submit, simulated delivery failure, retained draft, retry, success and reset passed. Malformed requests returned 400. Verified escaping, line breaks, recipient link, text fallback and the phone rendering of the email. |
| Fallbacks | Without JavaScript the phone navigation and contact email remained accessible. A failed project image left a usable live-site link. |
| Corrections after review | Replaced a tab ID containing spaces, fixed a project link whose accessible name omitted its domain, and corrected the FAQ toggle’s visual overflow. Reran affected checks. |

### Contrast

Ratios below use opaque sRGB token pairs and [WCAG relative luminance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). Browser scans also checked rendered content.

| Pair | Contrast |
|---|---:|
| Ink on canvas | 18.14:1 |
| Body on canvas | 12.72:1 |
| Quiet text on fields | 8.28:1 |
| Body on elevated surface | 9.44:1 |
| Active label on selection | 12.08:1 |
| Dark label on primary button | 11.43:1 |
| Field border on field | 4.60:1 |
| Error text on field | 9.63:1 |
| Service text on pale surface | 8.98:1 |

## Core Web Vitals

Used the web-vitals library in fresh Chrome page contexts against the local production server. Six routes per viewport with three homepage runs each, 16 visits total. Interactions included pausing the animation, opening the menu, switching pricing views, typing and keyboard focus. The ranges cover the sampled visits.

| Local measurement | Desktop | Emulated phone |
|---|---:|---:|
| Largest Contentful Paint | 28–244 ms | 24–72 ms |
| Interaction to Next Paint | 16–40 ms | 40–48 ms |
| Cumulative Layout Shift | 0 | 0 |

The samples were below the [Web Vitals good thresholds](https://web.dev/articles/vitals) of 2.5 seconds LCP, 200 ms INP and 0.1 CLS. Localhost, an unthrottled computer and short scripted interactions favor fast results. Production field status requires 75th-percentile measurements from actual visitors by device class. These figures cannot establish it.

## Release boundaries

This build is local. Resend success and failure were simulated. Chatbase and live email delivery require production configuration. No mail was delivered and no deployment, push or DNS change was made.
