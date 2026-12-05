# DuroGuard Steel Doors — UI/UX Design System

**Status:** Steps 3–5 use the owner's specified core colors; the responsive catalogue, product details, About Us, and Features & Benefits layouts are implemented. Typography and supporting tokens remain recommendations.

## 1. Design principles

1. **Confident and crafted:** strong, calm typography; deliberate composition; authentic door photography.
2. **Warm and local:** cream surfaces and welcoming language balance the industrial charcoal palette. Display the supplied English and Telugu addresses accurately.
3. **Product first:** show real doors at useful scale; keep their shape, finish, and color faithful to the source photographs.
4. **Trust through evidence:** publish only owner-approved facts and genuine reviews. Avoid unsupported superlatives, guarantees, or certification badges.
5. **Enquiry without pressure:** persistent, accessible Call/WhatsApp options; no forced modal or obstructive sticky element.

## 2. Color tokens

| Token | Proposed value | Intended use |
|---|---:|---|
| `--color-charcoal` | `#17191B` | Primary dark background, header/footer |
| `--color-cream` | `#F5F1E9` | Main warm page background |
| `--color-gold` | `#B9975B` | Metallic accent, rules, decorative details |
| `--color-white` | `#FFFFFF` | Text on charcoal and selected controls |
| `--color-grey` | `#777777` | Secondary text |
| `--color-ink` | `#252729` | Primary text on light surfaces |
| `--color-ink-soft` | `#4A4B4B` | Secondary text on light surfaces |
| `--color-border` | `#DED8CE` | Light-surface borders |
| `--color-focus` | `#694F25` | High-contrast focus indicator |

The first five values are the owner's specified palette and are implemented as CSS variables. Gold is an accent, not default body text. Verify WCAG contrast for every text/background pairing; supporting semantic colors may be tuned for legibility. Do not use color alone to convey state.

## 3. Typography

- **English display/headings:** `Manrope` (600–700) or a comparable modern sans-serif; confident and highly legible.
- **English body/UI:** `Inter` (400–500) or system sans-serif for efficient reading and reliable controls.
- **Telugu:** `Noto Sans Telugu` with a platform Telugu fallback; test conjunct shaping, punctuation, and line wrapping on Android and Windows.
- The foundation uses local/system font fallbacks; no font files or remote font dependency have been added. Prefer self-hosted, legally cleared WOFF2 subsets if brand fonts are approved later.
- Suggested desktop scale: display `clamp(2.5rem, 5vw, 4.5rem)`, H1 `clamp(2.25rem, 4vw, 3.5rem)`, H2 `clamp(1.75rem, 3vw, 2.5rem)`, H3 `1.25–1.5rem`, body `1rem` / `1.65` line-height, small `0.875rem`.
- Use a smaller fluid scale on narrow screens; keep body text at or above `1rem` where possible. Avoid all-caps for long labels.

## 4. Layout, spacing, and shape

- Use a 4px base spacing unit: `4, 8, 12, 16, 24, 32, 48, 64, 80, 96`.
- Content max width: approximately `1200–1280px`; center it with fluid side gutters (`20px` small screens, `32px` medium, `48px` wide).
- Section vertical padding: `56–72px` small screens, `80–112px` desktop; adjust for real content and image compositions.
- Cards: restrained `4–8px` corner radius, subtle border, minimal shadow. Favor crisp editorial layouts over generic rounded tiles.
- Buttons: minimum `44px` height, clear primary/secondary distinction, visible focus ring, concise labels. Use Lucide React icons only when they improve recognition; pair meaningful icons with text.
- Keep product image ratios consistent within a listing, but allow a larger uncropped detail view. Use `object-fit: contain` for isolated product photography; do not crop out design details.

## 5. Responsive breakpoints

| Range | Typical use | Behavior |
|---|---|---|
| `0–639px` | Phone | Single-column content, compact header/menu, stacked contact details, swipeable or stacked cards |
| `640–767px` | Large phone / small tablet | Two-column cards where content permits; retain touch-first navigation |
| `768–1023px` | Tablet | Two-column editorial layouts; collapsed menu until it fits without crowding |
| `1024–1279px` | Small desktop | Full navigation when measured space permits; product grid up to three columns |
| `1280px+` | Large desktop | Capped content width, three/four-column catalogue as images and titles allow |

Breakpoints are starting points, not rigid device labels. Switch navigation based on available width, not device detection.

## 6. Responsive interaction behavior

- **Header:** logo/home link, accessible menu toggle below the desktop-nav fit threshold, `aria-expanded` and `aria-controls`; Escape closes the mobile menu and focus remains predictable. Avoid obscuring page content with a permanently tall header.
- **Hero:** use one carefully selected real hero photograph; if a carousel is approved, provide visible previous/next controls and pause/stop behavior, avoid rapid autoplay, and respect `prefers-reduced-motion`.
- **Collections:** phone cards in a single column or deliberate horizontal list; tablet two columns; desktop three/four. Keep search and category filters keyboard-usable, derive category choices only from approved entries, and explain clearly when the catalogue or a search result is empty. Avoid requiring hover to reveal product names or actions.
- **Product details:** stack image(s) and approved information on phones; use a balanced two-column view on wide screens. Show only supplied photographs and specification rows. Provide usable image zoom only if keyboard/touch accessible.
- **About and Features:** use shared page heroes and content sections. Clearly mark unconfirmed company information and feature topics; do not make those placeholders resemble published product claims.
- **Gallery:** responsive masonry-like or regular grid; open a keyboard-accessible lightbox only if implemented with focus handling, Escape close, and a visible close control.
- **Contact:** stack details and form on narrow screens; keep Call visible as a real link. Bottom-fixed actions must not cover content, browser UI, form controls, or safe areas.
- **Motion:** subtle opacity/transform transitions; no parallax requirement. Disable or reduce nonessential animation under `prefers-reduced-motion`.

## 7. Interaction and accessibility states

- Design default, hover, pressed, disabled, focus-visible, invalid, and success states for interactive components.
- Maintain readable contrast and visible focus; ensure menu, carousel, lightbox, and form can be operated without a pointer.
- Give icon-only buttons accessible names and tooltips where helpful; hide purely decorative icons from assistive technology.
- Use semantic landmarks and heading order; associate labels and error text with form fields.
- Make motion optional. Avoid flashing, autoplaying video, scroll hijacking, and unexpected dialogs.
- Scroll-reveal sections must remain readable and usable with `prefers-reduced-motion: reduce`.
- If an enquiry form cannot submit because no service is configured, do not present a false success state.

## 8. Photography and art direction

- The product image itself must be an owner-supplied original. Request front-on product views, detail/finish views, and real installed-context images if available.
- Twenty-two original showroom, product, and business photos have been supplied. The home hero, About page, homepage preview, and gallery use optimized WebP derivatives; source PNGs remain preserved outside the public directory. Product names, categories, and feature claims still require owner approval.
- Use consistent neutral backgrounds and crop/scale treatment; never recolor or composite the product in a way that misrepresents it.
- Use a small approved set for the hero, catalogue, product details, gallery, and optional About section. Do not reuse the same image as if it represented another model.
- Add `width`/`height` or `aspect-ratio`, `loading="lazy"` below the fold, and `decoding="async"` where appropriate. Preload only the selected hero asset.
- Keep original assets immutable and outside the public web root. Store optimized derivatives separately; see [COMPONENT_ARCHITECTURE.md](./COMPONENT_ARCHITECTURE.md).

## 9. Voice and content

- Use concise, specific, human language. Prefer verified details to broad claims.
- Preserve the exact business name and supplied address; keep the English and Telugu versions consistent.
- Do not publish an unconfirmed product/model label, specification, price, warranty, certification, testimonial, review count, or comparative claim.
- Keep both Call Now and WhatsApp Enquiry labels explicit. Step 3 uses the owner-requested number and country code; verify the WhatsApp account before launch. No prefilled message is used.
