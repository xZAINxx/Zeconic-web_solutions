# Zeconic Web Solutions design specification

## Direction

A small-business owner should be able to inspect a real project, decide what belongs in their own site and ask for a quote without repeating themselves. Use the original Zeconic network and the supplied Z silhouette. Extrude the mark from fine offset contours, echo the same line construction in the service drawings and leave text clear. Give the work more room than the studio’s claims.

Use the keyboard clarity of Linear and Raycast, restrained navigation of Arc and Perplexity, and precise canvas controls of Figma. Take the clear hierarchy of a Bluebeam, PlanSwift or Togal.AI estimate into the scope comparison. Actual websites and deliverables are the visual evidence.

## Locked tokens

Colors marked RGB are stored as space-separated channels for composable opacity. Hex values below are their opaque equivalents.

| CSS property | Value | Role |
|---|---|---|
| --canvas | #070E1B | Page |
| --surface | #101D2F | Fields, comparison |
| --surface-elevated | #1A2B41 | Table header, menu |
| --ink | #F5F8FD | Headings and controls |
| --ink-muted | #C4D3E8 | Body |
| --ink-quiet | #A3B7D1 | Captions |
| --accent | #A2CAFF | Primary actions, active and focus states |
| --border-hairline | #304157 | Decorative 1px rule |
| --border-control | #7187A4 | Interactive boundaries |
| --tint | #1C334E | Active control fill |
| --error | #FFAFA6 | Error text with an explicit message |
| --paper | #E3EDF7 | Service index with ink #091B31 and muted #28405B |
| --radius-control | 6px | Form fields and actions |
| --radius-panel | 10px | Comparison and menu |
| --shadow-overlay | 0 12px 32px rgb(0 0 0 / 22%) | Floating controls only |
| --blur-overlay | 16px | Fixed navigation and floating controls only |
| --ease-out | cubic-bezier(.2,.75,.25,1) | Controls |

Solid flat pages are level zero. Level one contains opaque fields and comparison rows with hairlines. Level two is reserved for the navigation, menu and pause control. Use a 92% opaque navy base with blur where supported, fully opaque for reduced transparency and fallback. Avoid blur behind reading text. Aim for [WCAG AA](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) with 4.5 to 1 normal text, 3 to 1 large text and active control boundaries, visible focus and 44px control targets.

## Composition

- Maximum width 1184px. Use gutters of clamp(24px, 6vw, 80px). Use a 4px base and 8, 12, 16, 24, 32, 40, 56, 80px rhythm. Stack the asymmetric introduction and multi-column scope rows on narrow screens. Use full-width pale stock for the service index.
- Use Bricolage Grotesque 600–660 at 36–86px for page headlines, 32–56px for section headings, and 24–36px for subheads. Track at −.052em for the hero and −.04em for section titles. Use Geist 400–600 at 16–19px for reading and 14px for labels. Allow 12px for narrow comparison cells only. Use tabular numerals.
- Home flows from mark to project gallery, services, example build and call request. Secondary pages answer one question each. Keep links descriptive, service descriptions specific and project images unframed.
- Pricing uses a grouped keyboard-controlled view selector and a scoped data table. The finder starts with Starter. Multiple pages, an editor or analytics select Growth. Chat or customer accounts select Pro. Keep selections editable in the inquiry. Prices require a proposal.

## Motion and interaction

- A stationary headline anchors a moving mesh and a pointer-sensitive layered Z. Cap the ambient loop at 30 fps, pause when hidden and provide a pause button. Use native sticky positioning and Lenis for fine-pointer desktop wheels only. Preserve touch, keyboard and browser history.
- The project row slides into view once and scrubs horizontally only when two previews and controls fit. Maintain arrow controls and move clipped focused links into view. A second pin assembles an actual project in four reversible stages. Load the Three.js scene near the viewport. Keep the image visible while loading and on WebGL failure.
- Use Motion for progress and shared selection. Use transform and opacity for 160–260 ms transitions. Reduced motion removes smoothing, pinning, pointer tracking, parallax, entrance effects and auto-play. Do not hide content awaiting animation.
- Reference studies include [Awwwards](https://www.awwwards.com/websites/scrolling/) and [A1](https://www.a1.gallery/websites/scroll-animation-design) for project pacing, [Details](https://www.details.so/inspo/category/scroll-animations) for pinned steps, [One Page Love](https://onepagelove.com/style/scroll-effects) for section rhythm and [Made in Webflow](https://webflow.com/made-in-webflow/scrollytelling) for story progress. Apply the [project exclusions](AGENTS.md) to all routes.
