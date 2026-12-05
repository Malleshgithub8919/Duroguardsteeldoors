# DuroGuard Steel Doors — Project Requirements

**Status:** Steps 1–6 are retained, including the Gallery and customer feedback invitation. Twenty-two original showroom/product/business photos have been supplied; approved company history, catalogue details, product claims, and genuine reviews remain outstanding.

## 1. Objective

Create a polished, responsive, enquiry-oriented website for **DuroGuard Steel Doors**. It should communicate trust and product quality through the business's genuine identity, approved information, and original door photography. The live reference is a quality and interaction benchmark, not an authority for DuroGuard-specific business facts.

## 2. Confirmed inputs

| Item | Confirmed information |
|---|---|
| Business name | DuroGuard Steel Doors |
| Phone | 77298 16999 |
| Address | Near Gangamma Temple (Ramulavari Gudi), Eluru Road, Gurvaigudem – 534 447, Jangareddygudem Mandal, Eluru District, Andhra Pradesh, India. |
| Telugu address | రాములవారి గుడి – గంగానమ్మ గుడి దగ్గర, ఏలూరు రోడ్, గుర్వాయిగూడెం – 534 447, జంగారెడ్డిగూడెం మండలం, ఏలూరు జిల్లా. |
| Technology | React, Vite, JavaScript, CSS3, React Router, Lucide React |
| Brand direction | Premium, modern, trustworthy; charcoal black, warm cream, metallic gold |
| Product imagery | The business has original product photographs. Preserve originals; do not generate or substitute product photography. |

This information is the only approved business content at this stage. In particular, do not infer product models, prices, dimensions, materials, performance claims, warranties, certifications, customer feedback, opening hours, email, social accounts, or service coverage.

## 3. Scope

- Home page with brand introduction, approved product imagery, key benefits only when supplied/approved, and clear enquiry paths.
- About Us, Our Collections, Product Details, Features & Benefits, Gallery, Testimonials (only when genuine content is supplied), and Contact Us.
- The About page may state the supplied business identity and location; company history, philosophy, mission/vision, manufacturing details, awards, and credentials require owner confirmation.
- Features & Benefits must publish only owner-approved product information. Proposed topics remain visibly marked as pending until verified.
- Responsive navigation, a mobile menu, reusable product cards, product detail pages, and persistent but unobtrusive Call and WhatsApp actions.
- Product search and category filtering must compose; category options must be derived only from approved catalogue entries. Keep a clear no-catalogue state while product content is unavailable.
- Accessible interactions, basic technical SEO, and image optimization that retains a protected copy of every original.
- English content and the supplied Telugu address. A fully bilingual experience is not yet confirmed.

## 4. UX and content requirements

- Make it easy to understand the business, view real products, and contact the business from every viewport.
- Use a clear information hierarchy, readable type, consistent spacing, obvious focus states, and appropriately sized touch targets.
- Use semantic headings and landmarks, descriptive image alternatives, keyboard-operable controls, and reduced-motion behavior.
- Keep any carousel controllable and non-essential information available without animation. Do not auto-open a lead form; use an explicit enquiry action unless the owner approves otherwise.
- Product and testimonial content must be sourced from the owner. Never publish placeholder claims, invented customer quotes, or unverified technical details.
- Product search covers approved names, categories, descriptions, and supplied specifications. Unknown product IDs continue to use the not-found page.
- Use the confirmed phone for a `tel:` link. For Step 3, the owner requested WhatsApp contact at the same number using country code 91; no prefilled message is added.
- Do not embed an unverified map pin. A directions link/map requires confirmed coordinates or a verified map listing.

## 5. Image handling requirements

- Keep supplied, full-resolution originals unchanged in a non-public source/archive location.
- Create web derivatives (WebP and, where useful, AVIF) from approved originals; keep a JPEG/PNG fallback only where needed.
- Give derivatives stable filenames tied to the owner's approved product IDs; retain source-to-derivative mapping and meaningful alt text.
- Use responsive `srcset`/`sizes`, explicit dimensions or aspect ratios, lazy-load below-the-fold imagery, and prioritize only the actual hero/LCP image.
- Do not use stock images as product substitutes. Before launch, replace all temporary layout placeholders with approved DuroGuard assets or remove the relevant slot.

## 6. Technical and SEO requirements

- Use the confirmed React/Vite/JavaScript stack and React Router for distinct page routes.
- Step 2 routes: `/`, `/about`, `/products`, `/products/:id`, `/features`, `/gallery`, and `/contact`; unmatched routes show a 404 page.
- Use the Step 2-approved core colors: charcoal `#17191B`, cream `#F5F1E9`, gold `#B9975B`, white `#FFFFFF`, and grey `#777777`.
- Keep shared navigation, footer, CTAs, and content sections reusable; keep product content data-driven without inventing fields.
- Provide page-specific titles/descriptions, one clear H1 per page, canonical URLs when the production domain is confirmed, descriptive route slugs, and social-sharing metadata.
- Optimize image payloads, avoid unnecessary client-side animation/scripts, and check mobile Core Web Vitals during implementation.
- Provide a clear contact-form success/error state only if a real delivery mechanism is selected and configured. No submission endpoint or privacy/consent policy has been supplied.

## 7. Reference benchmark (observed 5 Dec 2026)

Reference: [duroguardsteeldoors.com](https://duroguardsteeldoors.com/). Its home page uses a brand header, collapsible navigation, image-led rotating hero, brand/about content, a benefits grid, client logos, product collection cards, a testimonial carousel, a contact form/popup, fixed contact actions, and a multi-column footer. The menu exposes Home, About Us, Features, Products, Showrooms, Warranty Service, Blog, FAQ, and Contact. A product detail page presents product imagery, a labeled details panel, a Contact Us route, and related products.

Use the reference's clear product discovery and contact pathways as inspiration. Do not transfer its business claims, offices, phone numbers, product IDs/specifications, testimonials, logo/imagery, or copy to this project without independent owner approval. An enquiry popup appeared on initial page load during inspection; avoid reproducing that potentially intrusive behavior by default.

## 8. Acceptance criteria for implementation

- All approved routes and section links work with React Router and on direct page refresh.
- Mobile, tablet, and desktop layouts remain usable without horizontal overflow.
- Call/WhatsApp actions resolve only to the owner-approved contact details.
- Real supplied product images are used; originals remain unchanged and no unrelated product imagery is presented as DuroGuard stock.
- Product facts, testimonials, policies, contact details, and SEO claims are traceable to approved source material.
- Forms provide accessible validation and honest submission feedback, backed by an owner-approved delivery method.
- Keyboard, focus, contrast, reduced-motion, metadata, and image-loading checks pass before release.

## 9. Information still required

See **Business-owner confirmations** in [DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md). Blocking items include the approved product catalogue and facts, original-image handoff, logo/brand assets, form delivery method, business hours, map pin, and approval of testimonials and claims.
