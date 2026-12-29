# BDM Trans One-page Landing — Engineering Checklist

## Scope and content
- [x] One static HTML page; navigation uses in-page anchors.
- [x] Private Tour Bali with professional Muslim driver is the primary positioning.
- [x] Vehicle cards remain supporting information, not separate service pages.
- [x] Instagram feed area reserved for the real authorized @bdmtrans feed.
- [x] Customer Service is isolated in its own CSS component and TypeScript module; no component-specific rules or handlers are appended to the global stylesheet or site interaction module.
- [x] Footer social row uses one flex layout: social icons stay left and the single Customer Service launcher stays right; the compact panel opens upward without overlapping either control.
- [x] Removed obsolete testimonial/commitment styling from the active stylesheet.

## Responsive layout refinement — 29 December 2026
- [x] About section uses a single-column tablet/mobile flow with larger, consistent vertical spacing and a fluid photo composition.
- [x] Advantages section uses a balanced four-card grid at tablet/mobile widths, with separate intro spacing, minimum card height, internal padding, and readable text line-height.
- [x] Desktop About and advantages sections use fluid section padding, safe minmax grid tracks, and wider internal spacing to prevent content collisions.
- [ ] Verify the updated live layout visually at 320, 360, 390, 768, 1024, and 1440 CSS pixels; do not mark complete until browser verification.

## Frontend foundation
- [x] Semantic HTML, responsive CSS, and small native browser interactions.
- [x] TypeScript strict configuration introduced for browser interaction source.
- [x] Compiled JavaScript retained for direct static GitHub Pages hosting.
- [x] No UI framework or unnecessary runtime dependency.
- [ ] Confirm the new GitHub Actions quality workflow passes dependency audit, TypeScript checks, and compiled-output consistency.
- [ ] Add ESLint/format checks after the initial toolchain is installed and verified.
- [ ] Add Vitest unit tests and Playwright browser tests before interactive features expand.
- [ ] Verify layout at 320, 360, 390, 768, 1024, and 1440 CSS pixels.

## Backend readiness — future Go service
- [x] Direction selected: Go backend, frontend TypeScript.
- [x] API contract direction selected: OpenAPI with generated TypeScript client.
- [ ] Define API boundaries and authentication model before implementing backend.
- [ ] Add server-side validation, authorization, rate limiting, secure session/token handling, audit logging, and parameterized database access.
- [ ] Configure TLS, security headers, secret management, backups, and monitoring at backend hosting layer.
- [ ] Select PostgreSQL hosting and migration strategy when backend scope is approved.

## Security and quality
- [x] No dynamic HTML injection or eval in current browser interaction code.
- [x] Referrer policy set to strict-origin-when-cross-origin.
- [ ] Add Content Security Policy and other response security headers at hosting layer after approved external asset origins are inventoried.
- [ ] Add automated dependency and vulnerability scanning.
- [ ] Verify keyboard navigation, focus visibility, contrast, and reduced-motion behavior.

## Deployment
- [x] Preserve root-based static GitHub Pages compatibility; compiled browser JavaScript remains in the published tree.
- [ ] Verify latest Pages deployment succeeds after this commit.
- [ ] Verify published site visually on mobile and desktop.

- [x] Footer has one visible Customer Service launcher; the opened panel identifies the team without repeating the launcher title.

- [x] Removed the unpositioned helper text that crowded the social icons; the Customer Service control uses a clean chat icon and a fixed right-aligned launcher.


## Footer cleanup — 29 December 2026
- [x] Removed duplicated `.social-links` styling from the global stylesheet and centralized social/Customer Service component styling.
- [x] Consolidated footer social controls into one flex row with explicit mobile and narrow-mobile sizing.
- [x] Confirmed Customer Service has one TypeScript source module and one compiled module; no duplicate click handlers were added.
- [ ] Verify footer visually at 320, 360, 390, 768, 1024, and 1440 CSS pixels after Pages deployment.


## Desktop hero-to-About spacing — 29 December 2026
- [x] Increase desktop hero vertical space so the hero CTA and four-item benefit strip do not collide.
- [x] Increase hero benefit strip height and provide more top breathing room before About content.
- [x] Preserve existing mobile-specific hero sizing and spacing overrides.
- [ ] Verify visually at 1024, 1280, and 1440 CSS pixels; confirm the CTA, benefit strip, and About boundary are clearly separated.
- [ ] Verify the updated GitHub Pages deployment and published appearance.


## Fleet carousel — 29 December 2026
- [x] Add Toyota Rush and Mitsubishi Xpander using the matching Bali Trans catalogue image sources.
- [x] Desktop laptop layout displays four fleet cards; wide desktop (1440px+) displays five; tablet displays three.
- [x] Mobile layout uses horizontal swipe/scroll snap with one nearly full card and a visible next-card preview; remove arrow controls.
- [x] Mobile autoplay advances every three seconds, skips while the page is hidden, and respects reduced-motion preference.
- [ ] Verify interaction and card visibility on 320, 360, 390, 768, 1024, 1280, and 1440 CSS-pixel viewports.
- [ ] Verify GitHub Pages deployment and published fleet images.


## Carousel and mobile typography correction — 29 December 2026
- [x] Use a horizontal scroll carousel on desktop, tablet, and mobile; never stack the fleet cards into a static grid.
- [x] Laptop shows four cards; wide desktop (1440px+) shows five; mobile shows one near-full card and a preview of the next.
- [x] Autoplay advances every three seconds at every viewport and loops to the start.
- [x] Increase mobile fleet title/body copy and supporting page typography to conventional readable sizes.
- [ ] Verify drag/swipe, autoplay, looping, and typography visually at 320, 360, 390, 768, 1024, 1280, and 1440 CSS pixels.
- [ ] Verify GitHub Pages deployment and inspect the published page before marking complete.


## Benefits section separation — 29 December 2026
- [x] Remove the four advantages from inside/overlaid on the hero.
- [x] Place a dedicated four-item benefits section directly after the hero and before About.
- [x] Use transparent backgrounds and an individual subtle border around each benefit.
- [x] Keep four columns on desktop and two columns on tablet/mobile, with a narrow-screen adjustment.
- [ ] Verify spacing and card alignment visually at 320, 360, 390, 768, 1024, and 1440 CSS pixels after Pages deployment.
- [ ] Verify latest GitHub Pages deployment and published appearance.


## Layout/CSS/JS consistency review — 29 December 2026
- [x] Remove the second repeated four-benefit section to prevent duplicate messaging.
- [x] Remove its obsolete CSS rules and retarget the About CTA to the fleet section.
- [x] Keep TypeScript and compiled JavaScript autoplay logic aligned.
- [x] Disable automatic carousel movement when reduced-motion preference is active.
- [x] Re-run quality workflow for this cleanup commit (dependency audit, type-check, build, compiled JS parity all passed).\n- [x] GitHub Pages build and deploy workflow completed successfully for this cleanup commit.
- [ ] Visually verify published layout on mobile, tablet, laptop, and wide desktop (not yet confirmed; browser/network inspection could not open the published URL).


## Benefits transparency and section rhythm — 29 December 2026
- [x] Four benefits cards use transparent backgrounds with individual subtle borders.
- [x] Benefits section itself remains transparent.
- [x] About section uses solid white (`#fff`), not the previous tinted surface.
- [x] Removed the decorative curved pseudo-element that visually blurred the section boundary.
- [x] Defined responsive top/bottom spacing for benefits and About at desktop, tablet, mobile, and narrow mobile widths.
- [x] Updated CSS cache version in HTML so browsers fetch the corrected stylesheet.
- [ ] Verify the published appearance at 320, 360, 390, 768, 1024, and 1440 CSS-pixel widths.
