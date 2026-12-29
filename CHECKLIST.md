# BDM Trans One-page Landing — Checklist

## Page scope
- [x] One static HTML page only.
- [x] Header navigation uses in-page anchors.
- [x] No catalogue, vehicle detail, blog, checkout, or extra routes.
- [x] Sections: hero, about, fleet, service strengths, Instagram feed, contact CTA, footer.

## Business positioning
- [x] Hero and primary page copy focus on private tour Bali with a professional Muslim driver.
- [x] Rental vehicles are supporting options for private tours, not the primary headline offer.
- [x] Remove the decorative hero car illustration completely; Bali destination photography remains the hero visual.

## Visual reference implementation
- [x] Transparent header over hero with brand, navigation, CTA, and IDR indicator.
- [x] Bali landscape hero with private-tour message; no decorative vehicle image.
- [x] Four translucent service benefit items at hero bottom.
- [x] Editorial about section with three angled image panels.
- [x] Three white fleet cards with soft shadows.
- [x] Navy service-strength band with four icon points.
- [x] Dedicated Instagram feed section replaces the service-commitment panel; profile link points to @bdmtrans.\n- [ ] Connect the Instagram feed provider after owner authorization; the feed container is intentionally empty until a real feed is available.
- [x] Photo contact banner and dark footer.
- [x] Navy/blue/white palette, gradients, shadows, rounded corners, and section transitions.

## Responsive and interaction
- [x] Mobile navigation toggle.
- [x] Fleet cards horizontally scroll on narrow screens.
- [x] Previous/next controls move fleet carousel.
- [x] Reduced-motion preference respected.
- [x] Refine mobile spacing rules for 320–370px and 371–680px layouts; adjust header density, hero vertical rhythm, benefit panel, section spacing, fleet card sizing, 2×2 service benefits, testimonial, CTA, and footer.
- [x] Apply screenshot-based mobile hero correction: shift temple background away from headline, strengthen top text contrast, and reduce hero height and vertical gaps.
- [x] Remove the inline vector MPV hero illustration completely and rebalance hero height and text width.
- [x] Replace generic temple glyph branding with a deliberate BDM monogram placeholder, ready for the official logo asset.
- [x] Correct the hero CTA icon to match its email action; refine button typography, color treatment, and mobile benefit icon spacing.
- [ ] Verify at 320, 360, 390, 768, 1024, and 1440 CSS pixels in a rendered browser.
- [ ] Verify image loading and crop on real devices.
- [ ] Check keyboard focus and text contrast.

## Business data integrity
- [x] Use known contact email only.
- [x] Do not invent a WhatsApp phone number.
- [x] Do not fabricate named customer testimonials or ratings.
- [ ] Replace external editorial and fleet image URLs with approved BDM Trans-owned assets.
- [ ] Add verified WhatsApp number when supplied.

## Deployment
- [x] Confirm latest GitHub Pages workflow succeeds (run 52503882796; build and deploy jobs both success).
- [x] Verify main-branch source contains the new one-page layout and cache version `bdm-reference-layout-20261229`.
- [ ] Visually inspect the published page on mobile and desktop; rendered browser verification remains outstanding.

## Legacy cleanup
- [x] Removed previous landing-page markup by replacing `index.html` with the new one-page structure.
- [x] Replaced the old stylesheet wholesale; no appended legacy overrides remain in `assets/css/site.css`.
- [x] Replaced old page interactions with only mobile navigation and the fleet carousel in `assets/js/site.js`.
- [x] Confirmed the repository tree contains only `index.html`, the single CSS/JS pair, and project documentation; no old page templates or duplicate design assets remain.
