# Zeconic Web Solutions design specification

The site helps a small-business owner inspect actual work, try a service, decide what belongs in a quote and contact Zeconic without repeating their choices. The first design pass and the response to it are recorded in [the audit](AUDIT.md). This is the consolidated specification for the revised build.

## Visual system

A cut-metal Z and a thin moving wire pattern link the original Zeconic identity to this site. Light follows the bevels of four real surfaces. Keep the outline intact, give the object room to turn and keep its linework away from text. The closing composition uses a close view of the same plates. Use real, unframed browser captures of the work and a custom isometric drawing of a building on About.

### Color

These are the opaque hex equivalents of the CSS variables in `app/globals.css`. Space-separated RGB channels support Tailwind opacity modifiers. A pale section overrides local ink and border variables.

| Token | Dark surface | Light section | Purpose |
|---|---|---|---|
| `--canvas` | #07090e | | Main background |
| `--bg-deep` | #040509 | | Footer |
| `--surface` | #11141b | | Comparison table, stage controls |
| `--surface-elevated` | #181c25 | | Menu, header row, icon controls |
| `--paper` | | #f4f6f9 | Service sampler, inquiry and case study |
| `--ink` | #f5f7fa | #11151b | Headings and high priority text |
| `--ink-muted` | #c6ccd7 | #3a4352 | Body |
| `--ink-quiet` | #a8b1c1 | #485366 | Captions |
| `--accent` | #aecfff | #1c4992 | Active text, progress and focus |
| `--action` | #2c5ed2 | | Main action on dark backgrounds, white text |
| `--action-hover` | #3364db | | Main action on hover |
| `--action-edge` | #779cf1 | | Main action border |
| `--border-hairline` | #2b303b | #c9cfd9 | Decorative 1px rules |
| `--border-control` | #737d8f | #788498 | Functional control outlines |
| `--tint` | #263349 | | Active selector background |
| `--error` | #ffafa6 | | Error text on dark |

On paper, actions have #11151d backgrounds, white text and a #263349 hover state. Use #122f5f on #d7e6fc for selected inquiry options and #8b211b on #fee9e8 for delivery errors. Keep preview controls dark inside light sections. The scope result uses #e3edf9. The fixed Contact link uses #101319 on #f5f7fa. It stays visually distinct from the inline project action.

### Depth and shape

| Level | Construction |
|---|---|
| Page | Flat canvas or paper, 1px rules and space between sections |
| Work and input surfaces | `--radius-control: 12px` for inputs, `--radius-panel: 22px` for project and comparison surfaces, 26px for the inquiry sheet. The preview image itself has a 6px corner. |
| Raised controls | Fully rounded ends on 44–55px actions. `--lift-dark` is `inset 0 1px #ffffff1a, inset 0 -2px #0002, 0 4px 8px #0002`. The primary action uses `inset 0 1px #bed5ff99, inset 0 -2px #00000024, 0 4px 12px #0003`. |
| Fixed controls | `--frost: #0f131ceb` with `--blur-overlay: 20px` and 125% saturation on the header and pause control. Use opaque fills if unsupported or transparency is reduced. `--shadow-overlay` is `inset 0 1px #ffffff0f, 0 8px 32px #0003`. |
| Viewer | A native dialog covers the page. Keep a 74px toolbar outside the pan area. Fit both layouts before zoom. Escape restores focus. |

### Type and spacing

- Use locally hosted Bricolage Grotesque for display and Geist for body and interface text. Use Lucide at 1.8 stroke width. Use tabular numerals throughout.
- Hero display is 605 weight, 48–98px at desktop, 0.985 leading, −0.048em tracking. The compact version uses 12.7vw capped at 74px with a small-screen adjustment. Interior titles are 46–85px at 575 weight, 1.02 leading, −0.055em tracking. The inquiry title reaches 104px.
- Section titles use 32–56px and −0.04em tracking. The large process title reaches 82px. Reading text uses 16–20px with 1.55–1.65 leading. Most control labels use 14–16px. Reserve 12–13px for comparison cells, short support text and the narrowest controls.
- Use 4px subdivisions and an 8, 12, 16, 24, 32, 40, 56, 80px rhythm. `--gutter` is `clamp(24px, 5.6vw, 84px)`. `--measure` caps the content at 1240px. The navigation reaches 1304px and pricing stays within 1120px.
- Target [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) of at least 4.5 to 1 for normal text and 3 to 1 for large text. Use at least 3 to 1 for [essential visual control boundaries](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). Provide a 2px focus outline and 3px offset. Keep controls operable without hover or a pointer.

## Interaction and motion

Use `--ease-out: cubic-bezier(0.2, 0.75, 0.25, 1)`. Hover and press movement stays within 2px on major actions, with a 0.97 press scale. Shared selections travel in 200–235ms. Page entry takes 260ms. Animate transform and opacity only for these effects. Changes to control colors and borders are immediate.

- **Home** pairs a fixed reading position within the opening composition with two independently moving layers. Scroll turns and separates the Z while the wire ribbon drifts behind it. Cap the idle loop at 30 fps, pause out of view and offer a visible pause control. Show the first frame without waiting for the optional WebGL model.
- **Work** follows the hero. In a wide, fine-pointer viewport of at least 960 × 700, vertical progress drives a reversible horizontal track. Hold each finished composition briefly. Provide direct selection, previous and next, keyboard focus recovery and a route to its project. Use horizontal swipe on compact screens. Reduced motion and script-free layouts show every project in normal flow.
- **Services** pairs the definition of each service with something to try. The site viewer uses separate desktop and mobile captures. The chatbot is a clearly labeled sample using written questions and answers. The social example is a manual sequence of three posts.
- **Process** pins the visual while four stages of an example build pass alongside it. Scrub the camera, design layers, progress meter and stage in both directions. Direct controls take the reader to the corresponding paragraph. A native view timeline clears text at the edges of the desktop viewport. Use a still when WebGL is unavailable.
- **Scrolling** uses Lenis on the homepage only for fine-pointer wheels at widths from 960px. Route links, touch gestures, native dialog scrolling and keyboard navigation remain available. Reduced motion disables inertia, pinning, animation loops, animated reveals, parallax and animated shared selections.
- **Portfolio** uses a project index tied to the visible work. Preserve the device selection across opening and closing the viewer. Keep the live destination accessible on image failure.
- **About** shows the relationship between an actual takeoff example and the sites Zeconic builds. A facade control exposes the structure. The drawing responds to scroll.
- **Pricing and inquiry** use one rule set. Multiple pages, analytics or an editor suggest Growth. A chatbot or sign-in suggests Pro. Otherwise show Starter. Provide a keyboard-controlled comparison table and package descriptions. Transfer only approved choices to Contact. Retain edited notes on service changes and delivery errors. A call request needs confirmation by email. No quote or calendar slot is promised by the interface.
- **Delivery and chat** reserve the confirmation view for a provider receipt. Offer a clearly labeled email draft when direct delivery is unavailable. Keep Zenix beside the direct contact links on the inquiry page. Elsewhere leave room for its floating launcher beside the motion control.

## References applied

The supplied screenshots set the starting point for the asymmetric opening, the network, the color of the primary action and the proportions of the Z. [Raycast](https://www.raycast.com/), [Linear](https://linear.app/) and [Arc](https://arc.net/) informed surface depth, restrained header selection and action shapes. [Figma](https://www.figma.com/) and [Perplexity](https://www.perplexity.ai/) informed the emphasis on direct manipulation and one clear task per view. [Bluebeam](https://www.bluebeam.com/), [PlanSwift](https://www.planswift.com/) and [Togal.AI](https://www.togal.ai/) informed how previews, controls and comparable scope sit together.

The scroll studies covered the [Awwwards collection](https://www.awwwards.com/websites/scrolling/), [A1 Gallery](https://www.a1.gallery/websites/scroll-animation-design), [Details](https://www.details.so/inspo/category/scroll-animations), [One Page Love](https://onepagelove.com/style/scroll-effects), [Made in Webflow](https://webflow.com/made-in-webflow/scrollytelling) and [Framer’s parallax examples](https://www.framer.com/blog/parallax-scrolling-examples/). The most useful patterns here were a stable reading area, a moving object with a clear beginning and end, and a visible way to skip ahead.

For 2026, [Webflow’s design survey](https://webflow.com/blog/web-design-trends-2026) informed the custom brand treatment and short introduction. [Figma’s review](https://www.figma.com/resource-library/web-design-trends/) informed the reversible 3D build example. [Wix’s overview](https://www.wix.com/blog/web-design-trends) informed the emphasis on distinctive interactions. The [project exclusions](AGENTS.md) apply to every route. Keep the visuals tied to identifiable work, avoid promotional number bands and use only substantiated claims.
