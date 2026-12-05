# DuroGuard Steel Doors — Development Roadmap

**Current phase:** Step 6 Gallery and customer trust experience complete. Twelve supplied photos are included; approved catalogue content, product claims, and genuine reviews remain outstanding.

## Phase 1 — Discovery and approval — complete

**Depends on:** none.  
**Deliverable:** owner-approved requirements, site map, visual direction, asset plan, and content source.

- Review [PROJECT_REQUIREMENTS.md](./PROJECT_REQUIREMENTS.md), [UI_UX_DESIGN_SYSTEM.md](./UI_UX_DESIGN_SYSTEM.md), [WEBSITE_SITEMAP.md](./WEBSITE_SITEMAP.md), and [COMPONENT_ARCHITECTURE.md](./COMPONENT_ARCHITECTURE.md).
- Resolve the remaining owner questions below, especially catalogue facts, imagery, form delivery, and deployment domain.
- Confirm final page/routes and any optional Testimonials, FAQ, showroom, or policy pages.
- **Gate passed:** the owner explicitly requested implementation through Step 6.

## Phase 2 — Asset and content preparation

**Depends on:** Phase 1 approval and asset/content handoff.

- Inventory and preserve the original product photographs; collect filenames/model mapping, image usage permissions, and owner-approved alt descriptions.
- The supplied shield logo is integrated; collect any remaining brand guide/font materials, catalogue details, business story, feature claims, gallery images, testimonial permissions, and contact/legal text.
- Create optimized WebP/AVIF derivatives, retain a traceable manifest, and validate visual fidelity against originals.
- **Gate:** owner signs off on product-to-image mapping and all public copy.

## Phase 3 — Application foundation and design tokens — complete

**Depends on:** Phase 1 approval; Phase 2 content can proceed independently, but assets are needed before final visual QA.

- Initialized the React/Vite/JavaScript app with React Router and Lucide React.
- Added the shared responsive shell, CSS tokens, route skeletons, metadata hook, and not-found state.
- **Verification:** production build succeeded; browser checks covered routes, navigation, and viewport widths from 320px to 1280px.

## Phase 4 — Shared components and homepage — Step 3 complete

**Depends on:** Phase 3; approved content/assets from Phase 2 for final page population.

- Implemented the sticky responsive header, active navigation, mobile menu, home hero, featured-collections section, verified-benefits gate, About preview, Gallery preview, enquiry banner, and footer contact links.
- Step 2 routes remain `/`, `/about`, `/products`, `/products/:id`, `/features`, `/gallery`, and `/contact`.
- The owner supplied a WhatsApp number/link requirement in Step 3; original photos and approved product/benefit content were not present, so these sections display clear fallbacks or pending states.
- **Verification:** production build and viewport checks at 360, 390, 768, 1366, and 1920px; no horizontal overflow.

## Phase 5 — Product catalogue and details — Step 4 complete

**Depends on:** Phase 3 and approved catalogue data/assets from Phase 2 for populated listings.

- Added data-driven product cards, searchable product listings, and category filters derived only from product data.
- Search and category filters combine across approved names, categories, descriptions, and specifications.
- Added responsive product detail layouts with original-image support, non-empty specification rows, and direct Call/WhatsApp actions.
- Kept the catalogue empty because no verified products, categories, specifications, or original photos were present; no sample listings were added.
- **Verification:** production build, catalogue browser checks at mobile, tablet, laptop, and desktop sizes, unknown-ID 404 check, and filter-helper assertions. Populated product details still require owner-supplied data.

## Phase 6 — About Us and Features & Benefits — Step 5 complete

**Depends on:** Phase 4; verified company information and product claims are required to replace pending states.

- Added the About page with only the supplied business identity/location and owner-approval states for company history, philosophy, quality details, mission/vision, and imagery.
- Added the Features & Benefits page with proposed topics clearly marked pending; no product specifications or benefit claims are published.
- Added shared page hero, content, image/text, mission/vision, and feature-card components; reused the existing enquiry banner.
- Added subtle IntersectionObserver-based section reveal with a reduced-motion bypass.
- At Step 5 implementation time, no original photos were present; the pages used text-only pending notices rather than generated or stock imagery.
- **Verification:** production build and responsive browser checks at 360, 390, 768, 1366, and 1920px; route/navigation and reduced-motion behavior checks.

## Phase 7 — Gallery and customer trust experience — Step 6 implementation

**Depends on:** Phase 4; twelve gallery photos were supplied during Step 6 and ten additional photos were supplied afterward. Owner-approved product mapping and permission-cleared reviews are still needed to populate product collections and testimonials.

- Added the `/gallery` responsive photo grid, verified-category filters (only when category data exists), descriptive alt text, lazy loading, and reserved image ratios.
- Added an accessible native-dialog lightbox with close, Escape, outside-click, previous/next, arrow-key, and touch-swipe support.
- Added a reusable customer trust section and data-driven testimonials component. With no genuine approved reviews, the UI presents a feedback invitation instead.
- Added the exact gallery WhatsApp enquiry prompt and a separate feedback prompt using the confirmed WhatsApp number.
- The original gallery data was empty during initial implementation. Twenty-two photos have since been supplied; source PNGs are preserved in the ignored original-assets archive and responsive WebP derivatives are used by the home hero, About page, homepage preview, and gallery. No customer reviews or verified image categories were supplied.
- **Verification:** The production build succeeded. Browser checks of Home, Gallery, and About at 360, 390, 768, 1366, and 1920px found no horizontal overflow. All twenty-two gallery photos loaded with descriptive alt text, and the lightbox advanced and closed with Escape. Previous/next, arrow keys, touch swipe, outside-click, close button, and focus restoration were also checked using temporary neutral fixtures, which were removed afterward. No broken image responses, console errors, or page errors were observed.

## Phase 8 — Quality, performance, and launch readiness

**Depends on:** Phase 6 and final approved content/assets.

- Test phone/tablet/desktop widths, keyboard-only navigation, focus visibility, labels/errors, contrast, Telugu rendering, reduced motion, and screen-reader landmarks.
- Check direct route loads, links, real form delivery, image loading/layout shifts, page metadata, and broken assets.
- Run project-provided lint/build/tests; check performance on a representative mobile connection and optimize the actual bottleneck.
- Confirm production domain, analytics/consent decisions, privacy notice, map listing, and deployment/hosting access with the owner.
- **Gate:** owner acceptance and release authorization.

## Dependency overview

```text
Owner approval
  ├── Content + image handoff → image optimization ─┐
  └── App foundation → shared components → pages/catalogue/details/About/Features ──┴→ QA → owner acceptance → launch
```

Step 1 was analysis-only. Steps 2–6 were explicitly requested and completed. Do not begin Step 7 until approved.

## Business-owner confirmations required

1. **Brand assets:** The supplied shield logo is integrated. Is there a brand guide, font preference, or other existing design work? May the proposed charcoal/cream/gold tokens and typography be used?
2. **Catalogue:** Which products/collections should be shown? For every item, supply the public name/model, approved description, image mapping, and only the specifications/price/availability/warranty/claims that may be published.
3. **Original photos:** Where will originals be handed off? What are their filenames/model mappings and usage rights? Is the proposed private-original/public-derivative structure acceptable?
4. **Phone and WhatsApp:** Step 3 specifies 77298 16999 and country code 91 for both call and WhatsApp links. Confirm the WhatsApp account before launch; no prefilled message is currently used.
5. **Address and map:** Are both supplied address forms final? Is there a verified map pin or public map listing? May an embedded map be used?
6. **Business details:** What are business hours, service/delivery/installation areas, email address, and social links, if any? Which details are safe to publish?
7. **About and claims:** What is the approved business story? Which product benefits are substantiated and approved? Are any certifications or warranties applicable, with supporting proof?
8. **Testimonials:** Are there genuine reviews with publication permission and approved names/photos? Until supplied, the site invites customers to share feedback and displays no testimonials.
9. **Enquiry form:** Should a form be present? Where should enquiries go (business email, CRM, or another approved endpoint)? Who handles them, what fields are required, and what privacy/retention wording applies?
10. **Language:** Should the full site be English-only, or should navigation, page copy, form, and SEO also be available in Telugu?
11. **Optional pages:** Are FAQ, showroom/location, warranty/service, blog, privacy, or terms pages needed? Who supplies and maintains their content?
12. **Launch:** What is the approved domain, hosting/deployment destination, analytics preference, and launch owner?

## Step 1 deliverables

Step 1 created the five analysis documents listed above. Steps 2–6 added the React/Vite foundation, homepage, catalogue, About Us, Features & Benefits, gallery, and customer feedback invitation. Twenty-two original photos are now supplied; owner-approved catalogue content, product claims, and genuine reviews are still required.
