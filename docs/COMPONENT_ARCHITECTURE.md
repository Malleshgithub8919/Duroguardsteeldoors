# DuroGuard Steel Doors — Component Architecture

**Status:** Steps 3–6 header, homepage, catalogue, product detail, About Us, Features & Benefits, gallery, and trust/feedback experiences are implemented. Twelve supplied showroom/product/business photos are included; approved catalogue details, product claims, and genuine reviews remain pending.

## 1. Application structure

- **App shell:** `BrowserRouter`, shared layout, route table, and not-found handling.
- **Page components:** one route-level component per approved page.
- **Reusable UI:** navigation, buttons, product cards, content sections, contact actions, and accessible interaction primitives.
- **Content data:** owner-approved catalogue and content kept separate from presentation.
- **Styles:** CSS custom properties for tokens, shared base styles, component-scoped styles, and a small set of responsive breakpoints.
- **Icons:** Lucide React, imported per component; meaningful icons have accessible names or visible labels.

Keep the initial implementation simple. Do not introduce global state, a CMS, server framework, or additional UI packages unless an approved requirement calls for one.

## 2. Component tree (proposed)

```text
main.jsx
└── App
    └── BrowserRouter
        └── AppRoutes
            └── MainLayout
                ├── Header
                │   ├── Brand link
                │   ├── Primary navigation
                │   └── Responsive menu toggle
                ├── Route page
                │   ├── PageHero
                │   ├── Home
                │   │   ├── HomeHero
                │   │   ├── FeaturedCollections
                │   │   │   └── ProductCard
                │   │   ├── BenefitsSection
                │   │   ├── AboutPreview
                │   │   ├── GalleryPreview
                │   │   └── CustomerTrustSection
                │   │       ├── TestimonialsSection
                │   │       └── EnquiryBanner
                │   ├── About
                │   │   ├── ContentSection
                │   │   ├── ImageTextSection
                │   │   └── MissionVisionSection
                │   ├── Products
                │   │   └── ProductCard
                │   ├── ProductDetails
                │   ├── Features
                │   │   └── FeatureCard
                │   ├── Gallery
                │   │   ├── Verified-category filters (when available)
                │   │   ├── GalleryLightbox
                │   │   └── CustomerTrustSection
                │   ├── Contact
                │   └── NotFound
                └── Footer
```

`PhotographyFallback` provides a labelled, CSS-only abstract treatment when an original image is absent; it is not shown as a real product photograph. The product catalogue remains empty until approved product data is supplied. The gallery contains twelve supplied photos and has no category filters because no categories were provided.

## 3. Responsibilities and boundaries

- **`MainLayout`:** shared header/footer and skip link; no page-specific product content.
- **`Header`:** semantic navigation, active-route state, accessible mobile menu toggle, Escape handling, and responsive behavior.
- **`Products`:** derives category options from product data and combines category filtering with search across approved names, categories, descriptions, and specifications.
- **`ProductCard`:** receives an approved JavaScript product object, shows only available approved content, and links to the product route; supports original imagery and a labelled missing-image fallback.
- **`PageHero`, `ContentSection`, and `ImageTextSection`:** shared layouts for editorial pages; page-specific copy remains outside the components.
- **`MissionVisionSection` and `FeatureCard`:** render owner-approved content only; missing About details and proposed feature topics are labeled pending.
- **`PhotoPending`:** text-only photography notice; does not create a product illustration or imply a photograph exists.
- **`useScrollReveal`:** reveals content sections as they enter the viewport and bypasses observation when reduced motion is requested.
- **`BenefitsSection`:** renders only entries marked approved and containing supporting descriptions; pending benefit topics are stored separately and not shown as claims.
- **`PhotographyFallback`:** labels every CSS-only abstract fallback as not a photograph.
- **`ProductDetails`:** resolves a known ID, displays available approved data and non-empty specifications, and returns a not-found state for unknown IDs.
- **Gallery:** renders supplied original photographs, derives filters only from verified image categories, and opens an accessible native-dialog lightbox with keyboard, outside-click, and touch navigation.
- **`CustomerTrustSection`:** shows only approved product information and supplied original photography, provides direct contact actions, and includes the feedback experience.
- **`TestimonialsSection`:** displays only permission-cleared, owner-approved reviews; when none are available, it invites feedback over WhatsApp without fabricating a testimonial.
- **Contact actions:** use the confirmed phone and WhatsApp number; Step 6 adds exact gallery and feedback prefilled messages.
- **`EnquiryForm`:** client-side validation plus explicit pending/success/error states. A backend or third-party delivery service must be selected and privacy handling approved before reporting successful delivery.
- **Testimonials data:** remains empty until genuine reviews, attribution (if any), publication permission, and owner approval are supplied.
- **Content data:** do not embed product specifications, reviews, or contact details in visual components. Keep the approved source values centralized.

## 4. Proposed project folder structure

```text
project-root/
├── docs/
│   ├── PROJECT_REQUIREMENTS.md
│   ├── UI_UX_DESIGN_SYSTEM.md
│   ├── WEBSITE_SITEMAP.md
│   ├── COMPONENT_ARCHITECTURE.md
│   └── DEVELOPMENT_ROADMAP.md
├── public/
│   └── images/
│       ├── products/                 # optimized, browser-served derivatives
│       ├── banners/                  # approved web-ready banners
│       ├── gallery/                  # optimized, approved gallery derivatives
│       └── icons/                    # approved static icons, if supplied
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── routes/
│   │   └── AppRoutes.jsx
│   ├── components/
│   │   ├── common/                   # Shared page, content, and status components
│   │   ├── layout/                   # Header, Footer, MainLayout
│   │   ├── home/                     # Hero, collections, benefits, about, gallery, enquiry
│   │   ├── gallery/                  # Gallery lightbox
│   │   ├── products/                 # ProductCard
│   │   └── trust/                    # Customer trust and approved feedback
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Products.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Features.jsx
│   │   ├── Gallery.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   ├── data/
│   │   ├── about.js                  # verified business location; owner-confirmation states
│   │   ├── features.js               # proposed topics; no approved product claims yet
│   │   ├── navigation.js
│   │   ├── site.js                   # approved business/contact content
│   │   ├── products.js               # approved catalogue; currently empty
│   │   ├── benefits.js               # unapproved topics filtered from public output
│   │   ├── gallery.js                # twelve supplied photos; categories omitted until verified
│   │   ├── testimonials.js           # genuine, permission-cleared reviews; currently empty
│   │   ├── contactMessages.js        # gallery enquiry and feedback prompts
│   │   └── homepage.js
│   ├── hooks/
│   │   ├── usePageMetadata.js
│   │   └── useScrollReveal.js
│   ├── utils/
│   │   ├── filterProducts.js
│   │   └── whatsapp.js
│   ├── styles/
│   │   ├── variables.css
│   │   ├── global.css
│   │   └── responsive.css
├── assets-original/                  # private/non-public source archive; exclude from deploy
│   └── products/
└── package.json
```

At Step 4 inspection no original product photos were present. Twelve photos were supplied during Step 6 and ten more afterward; source PNGs are preserved in `assets-original/gallery/` and responsive WebP derivatives are served from `public/images/gallery/`. Keep `assets-original/` outside `public/`; it is git-ignored and the production build cannot serve it.

## 5. Product/image data shape (proposal)

Use only fields supplied and approved; fields are optional until confirmed.

```js
{
  id: "owner-approved-id",
  name: "Owner-approved product name",
  category: "Owner-approved category",
  description: "Approved short description",
  images: [
    {
      src: "/images/products/owner-approved-id-main.webp",
      srcSet: "/images/products/owner-approved-id-640.webp 640w, /images/products/owner-approved-id-main.webp 1200w",
      sizes: "(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw",
      alt: "Accurate description of this photographed door",
      width: 1200,
      height: 1600
    }
  ],
  specifications: [], // approved label/value pairs only
  featured: false
}
```

The example strings are schema placeholders, not proposed product content. The live catalogue remains empty until the owner supplies approved information. Preserve source filenames/IDs in a separate asset manifest when the owner provides them. Avoid invented defaults when an optional value is absent.

## 6. Routing and operational behavior

- Resolve product IDs from approved product data; use a real not-found response for unknown IDs.
- Set page title and description per route; keep canonical host unset until the production domain is confirmed.
- Use native anchors for telephone, WhatsApp, and external destinations.
- Keep forms honest: no silent catch, fake success, or submission until a working delivery path exists.
- Defer image transformations to an agreed build-time/manual process; retain original files unmodified.
