# DuroGuard Steel Doors — Website Sitemap

**Status:** Steps 2–6 routes and pages are implemented, including the searchable catalogue, About Us, Features & Benefits, original-image gallery, and customer feedback invitation. Approved product imagery, detailed company/product content, and genuine reviews remain pending.

## Primary routes

```text
/
├── /about
├── /products
│   └── /products/:id
├── /features
├── /gallery
└── /contact
```

Implemented with React Router. Product data is intentionally empty until the owner supplies an approved catalogue; unknown product IDs display the 404 state.

## Navigation

Implemented primary navigation: **Home · About Us · Collections · Features · Gallery · Contact** (`Collections` links to `/products`).

Use a persistent Call Now action and a WhatsApp Enquiry action as utility CTAs. A visible mobile menu should expose the same destinations, close predictably, and support keyboard operation. Testimonials can be a home-page section rather than a top-level item if the owner prefers a shorter nav.

## Page and section outline

### Home — `/`

1. Header and primary navigation
2. Hero: approved brand message, supplied showroom photograph, primary collection CTA, enquiry CTA
3. Short business introduction
4. Featured collections/products (approved catalogue only; current data is empty)
5. Features and benefits (verified claims only; pending claims are not rendered)
6. Gallery preview (real business/product imagery; current data is empty)
7. Customer trust section with approved information and a feedback invitation (no reviews currently supplied)
8. Contact/location CTA with supplied address
9. Footer

### About Us — `/about`

Verified business identity and supplied Gurvaigudem location. Company history, brand philosophy, quality processes, mission/vision, awards, certifications, and business photography remain owner-approval items; show no invented claims.

### Products — `/products`

Search approved product names, categories, descriptions, and supplied specifications. Filter by categories present in approved product data; search and category filters compose. Each card shows only supplied information and routes to `/products/:id`. When there are no approved entries, show the catalogue-pending state and direct Call/WhatsApp actions rather than invented cards.

### Product Details — `/products/:id`

Resolve an owner-approved product ID/name and display available approved photography, description, category, and non-empty specification pairs. Include direct Call/WhatsApp enquiry links. Do not show empty specification rows, prices, comparison claims, or availability unless confirmed. Unknown product IDs use the 404 state.

### Features & Benefits — `/features`

Publish only business-approved product features. Proposed topics (security, design/finishes, construction/craftsmanship, durability, and locking systems) remain visibly pending, not product claims, until the owner confirms them.

### Gallery — `/gallery`

Curated original product, showroom, and business photographs. Twelve owner-supplied photos are currently included. Use descriptive alt text and captions only when verified. No category filters are shown because no image categories were supplied. The accessible lightbox supports keyboard operation, Escape/outside-click close, previous/next, and mobile swipe navigation.

The gallery enquiry CTA links to the confirmed WhatsApp number with the approved gallery enquiry message. No stock or generated product photos are used.

### Customer feedback — home/gallery sections

Publish only genuine customer statements with owner-approved attribution and permission. No reviews are currently supplied; show a “Share Your Feedback” WhatsApp invitation instead. Do not invent names, ratings, photos, or stories. No separate testimonials route is currently planned.

### Contact Us — `/contact`

Confirmed phone and both supplied address versions; direct Call and owner-approved WhatsApp links; optional verified map/directions link; accessible enquiry form only after a submission mechanism and privacy handling are agreed.

## Shared elements

- Site header / responsive navigation
- Breadcrumbs on product detail routes (if useful)
- Reusable product card and product grid
- Primary/secondary CTA and contact action group
- Reusable section heading and image-with-copy patterns
- Site footer with only confirmed business/contact/social/legal information
- Scroll-to-top control, if long pages need it; it must not compete with contact actions

## Reference comparison

The reference homepage also links to Showrooms, Warranty Service, Blog, and FAQ; these are not part of the confirmed DuroGuard page list. Add them only if the owner confirms the business needs these pages and can provide accurate, maintained content. The reference site's visible corporate contacts and product specifications are not DuroGuard source material.
