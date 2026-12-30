# Zeconic Web Solutions · functional and design audit

Reviewed 30 December 2026. Baseline source is `a3d2bb7`. The public site is [websolutions.zeconic.com](https://websolutions.zeconic.com/). The first local design iterations were already underway when the phased brief arrived. This review compares the public site and original code, independently of those iterations.

## Decision

**Rebuild the visitor experience and retain the working application foundation.** The six public URLs, Next.js routing, Resend integration, sitemap, logo and actual project screenshots are useful. Wiping the repo would discard working delivery and deployment configuration without improving the customer journey. Replace the page compositions, type, copy, interaction model, portfolio presentation, visual effects and inquiry handoff. Keep the original in Git for comparison. Use a shared, validated list of scope options and a server-rendered contact page. Keep browser state local until someone submits the form.

## Evidence and priorities

I checked all six [sitemap](https://websolutions.zeconic.com/sitemap.xml) destinations in Chrome at 1366 × 870 and 390 × 844 with motion enabled. I inspected the source, scrolled each route, checked image loads, captured full pages and ran axe-core. The following counts are contrast findings per capture. A repeated element may count on multiple pages.

| Public page | Desktop | Phone | What to change |
|---|---:|---:|---|
| [Home](https://websolutions.zeconic.com/) | 19 | 20 | A moving network runs through mobile copy. Two metric rows delay the first example. Keep the network outside reading areas and move work up. |
| [Services](https://websolutions.zeconic.com/services) | 12 | 13 | Feature tiles and labels compete with the deliverables. Three skipped heading levels. Pair each service with its scope, process and own inquiry link. |
| [Portfolio](https://websolutions.zeconic.com/portfolio) | 25 | 27 | Dark overlays obscure client screenshots. Copy says little about the work. Show the actual page, its audience and what visitors can accomplish. |
| [About](https://websolutions.zeconic.com/about) | 8 | 10 | Slogans and technology tags leave the construction connection buried. Explain how a contractor requests a takeoff and what the owner reviews before launch. |
| [Pricing](https://websolutions.zeconic.com/pricing) | 16 | 17 | A popularity claim appears twice. Packages require long vertical comparisons on mobile. Explain custom pricing, add a feature table and recommend scope with explicit rules. |
| [Contact](https://websolutions.zeconic.com/contact) | 19 | 21 | Low contrast on labels, disconnected incoming links and repetitive instructions. Preserve selected services and packages, then show the next step once. |

### Highest priority

- **Lost inquiry context.** `PricingTiers` and `ServiceBlock` link to the same blank form. “Book a call” has no scheduling step. Carry approved choices into an editable message. Name the action “Request a call”. Do not imply an appointment has been booked.
- **Recovery and delivery.** The original form has sending, error and success branches. It lacks a timeout, focus transfer to confirmation, matching client/server limits and an explicit no-script path. The API accepts arbitrary value coercion and exposes configuration details on errors. Validate types, retain drafts on failure, disable duplicate sends and offer direct email. Keep server credentials private. Test failures with intercepted requests.
- **Navigation.** The original header repeats Contact and Book a call. Mobile navigation lacks Escape recovery. Consolidate destinations, provide skip navigation, handle Escape and outside focus, and keep anchor targets below the fixed header.
- **Evidence.** Remove unverified launch counts, testimonials, average delivery claims and popularity labels. The public two-week and 2–4 week timelines cover different scopes. Identify the animated timeline as an example, preserve the quote process and avoid promising a date or dollar amount.

### Interaction and performance

- No dead destinations found among the six primary pages or the five project sites. All returned HTTP 200 after redirects. All observed images loaded. The three service fragments map to service IDs. Mail and phone links have valid destinations in markup. I did not send a live inquiry or dial the number.
- No document-wide horizontal overflow at the two baseline sizes. The mobile homepage measured 7,826 CSS px tall. Phone text and the chat launcher share a narrow reading area. Animated elements can leave blank gaps during fast scrolling. Keep content present before scripts, reserve the chat corner on phones, and preserve native touch scrolling.
- The original hero loads a CDN Three.js runtime (123,928 transferred bytes in the desktop capture), a Vanta CDN script and a separately bundled globe. The largest two first-party script transfers measured 103,023 and 88,410 bytes. These are request sizes on one visit, not a speed score. Replace both hero engines with SVG and Canvas. Defer Three.js to the below-fold timeline and keep a screenshot fallback.
- The original home has an ARIA attribute finding on its rating group. Services, About and Contact have heading-order findings. Use native named controls, semantic headings and captions. Recheck contrast after both scroll and interaction.

## Acceptance

Verify all six pages and a missing URL, normal and reduced motion, forward and reverse scrubbing, keyboard focus and resize, comparison and recommendation state, service links and form recovery. Inspect desktop and phone captures and measure local LCP, INP and CLS. Separate lab results from field data. Record evidence in [VERIFICATION.md](VERIFICATION.md).

## Second visual review

The first local pass made basic actions usable but left too many surfaces at the same visual level. Five pages opened with the same text split. The small flat rectangles for primary and secondary actions read like inputs. The stacked Z showed little variation in material as it moved. The website gallery displayed multiple competing thumbnails but barely explained each job. The process animation had no direct navigation.

Keep the useful quote, inquiry, timeline and accessibility work. Replace the flat control system, hero rendering, repeated page introductions and portfolio reading order. Add a useful sample of every service, visibly separate the active project, and let people step through the process or scroll past it. Leave browser and touch gestures available.

## Final implementation decisions

- The reference review changed the first plan for the hero. A single local Three.js dependency now serves both the beveled Z and the build story. The first paint uses a responsive still rendered from the same geometry. A separate Canvas layer draws the ribbon and nodes. The original CDN scripts and duplicate globe are gone. The process scene loads near its section. See [the design specification](DESIGN.md).
- The opening leads to work, then to services visitors can try. On desktop, vertical scrolling moves through four projects sideways. Narrow screens get a native swipe area. The portfolio index also includes Zeconic’s own construction site. Each case shows separate phone and desktop layouts, an explanation of the page and a link to the actual site.
- We replaced the five old PNGs with ten current WebP captures. Their combined source size went from 6,493,164 to 667,160 bytes. A small preview loads separately from the full-size viewer. The first contact with the site, including its shared link image, uses the same typography and artwork.
- The service and package forms now carry their context into the inquiry. Changing from a website to another type removes only untouched package copy. A typed message survives a change, timeout or unsuccessful delivery. The confirmation describes a follow-up by email.
- An alternate layout without animation, compact touch controls, a phone menu and a working fallback for inaccessible project images address device and input differences. Tests uncovered a collapsed mobile Services preview, a horizontal overflow in the project rail and an incorrect high-density image crop in the 3D scene. All three were fixed and rechecked.
- The App Router and delivery integration were retained. The installed Next.js 14 release was [outside the support window](https://nextjs.org/support-policy), so an isolated copy was migrated to Next.js 16 and React 19. All twelve desktop and mobile page comparisons retained the same dimensions. The inquiry flow, keyboard and accessibility tests passed in three engines before the change was applied to the main working folder.
