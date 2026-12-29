# BDM Trans Landing Page — Audit Checklist

## Structure
- [x] Header, hero, intro, service values, destinations, activities, Instagram, closing CTA, footer follow one continuous page flow.
- [x] Navigation anchors point to existing sections.
- [x] Removed fabricated WhatsApp number placeholder; contact uses known business email.
- [ ] Add official WhatsApp number when supplied.
- [ ] Add a real destination catalogue target before changing “Lihat Semua” from its current contact fallback.
- [ ] Add a real activities catalogue target when available.

- [x] Three-step booking guide placed after Instagram and before closing CTA.
- [x] Refined three-step guide card hierarchy, spacing, SVG icon scale, and mobile layout.

## Copy
- [x] Hero short description is concise.
- [x] Supporting descriptions revised to a maximum of 80 characters.
- [x] Instagram copy explicitly requires customer permission.
- [ ] Review final brand terminology with business owner.

## Responsive
- [x] Desktop destination bento: one large card and three smaller cards.
- [x] Mobile destination grid: two columns, eight cards.
- [x] Activities carousel: four visible cards desktop, two mobile.
- [x] Consolidated mobile CSS into one canonical breakpoint block.
- [ ] Visual device verification at 320, 360, 390, 768, 1024, and 1440 CSS pixels.
- [x] Reordered component CSS before responsive breakpoints to prevent late desktop rules overriding mobile sizing.
- [x] Restored mobile destination and activity card dimensions after breakpoint cascade audit.
- [x] Corrected activity carousel previous/next arrow direction.
- [x] Refreshed CSS and JS cache versions after repair.

## Performance and accessibility
- [x] Hero image prioritized and delivery width reduced.
- [x] Below-the-fold images lazy-loaded and asynchronously decoded.
- [x] Activity autoplay pauses off-screen, on hidden tabs, after interaction, and respects reduced motion.
- [ ] Confirm third-party image host reliability and replace with optimized owned assets.
- [ ] Confirm contrast and keyboard focus visually.

## Deployment
- [ ] Confirm latest GitHub Pages workflow is successful.
- [ ] Confirm published HTML/CSS/JS reflects this commit.
- [ ] Verify the repaired layout visually on real mobile and desktop viewport sizes.
- [ ] Confirm the three-step guide visual refinement is live after Pages deployment.

- [x] Removed duplicate responsive overrides affecting destination and activity card dimensions; preserved their canonical component sizing.
- [ ] Verify destination/activity card dimensions and the booking guide visually after Pages deployment.
