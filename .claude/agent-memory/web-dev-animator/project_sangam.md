---
name: Sangam Multi Brand Website
description: Modular multi-page fashion retail website for Sangam Multi Brand, Purnea, Bihar — tech stack, file structure, design tokens, and page architecture
type: project
---

Data-driven single-template architecture. All 6 category listing pages are now served by one `collection.html` driven by `?collection=ID` URL params and `data/collections.js` as the single source of truth.

**Tech Stack:**
- Pure HTML5 / CSS3 / vanilla JS (ES5-compatible closures)
- Google Fonts: Playfair Display (headings, italic) + Poppins (body) — loaded via @import in shared.css
- Intersection Observer for scroll-reveal animations
- No build tools, no npm, no bundler

**File Structure:**
```
sangam/
  index.html            — Homepage (hero, categories, occasions, brands, collections, map, story)
  collection.html       — Single template for ALL 6 collections; reads ?collection=ID from URL
  men.html              — Redirect stub: meta http-equiv=refresh → collection.html?collection=men
  women.html            — Redirect stub → collection.html?collection=women
  kids.html             — Redirect stub → collection.html?collection=kids
  wedding.html          — Redirect stub → collection.html?collection=wedding
  casual.html           — Redirect stub → collection.html?collection=casual
  holidays.html         — Redirect stub → collection.html?collection=holidays
  data/
    collections.js      — SANGAM_DATA global: all 6 collections, 12 items each, filters, hero images
  css/
    shared.css          — ALL shared styles: reset, tokens, nav, footer, buttons, scroll animations,
                          section utilities, AND listing-page styles (page-hero, filter-bar, products-grid, product-card)
  js/
    shared.js           — injectNavbar(), injectFooter(), navbar scroll behavior, hamburger,
                          scroll reveal IntersectionObserver, loader hide
    listing.js          — reads ?collection= param, renders hero/filters/products from SANGAM_DATA,
                          handles filter click, sort dropdown, wishlist toggle, scroll reveal for injected cards
  content/
    videoplayback.mp4   — Hero background video
```

**Collection IDs:** men, women, kids, wedding, casual, holidays

**Data shape (SANGAM_DATA.collections[]):**
```js
{
  id: "men",
  title: "Men's Collection",
  subtitle: "...",
  heroImage: "https://picsum.photos/seed/men-hero/1400/500",
  filters: ["All", "Kurta", "Jeans", ...],
  items: [
    { id, name, brand, category, price, originalPrice, image, badge }
  ]
}
```

**Design Tokens (CSS custom properties in shared.css):**
- `--maroon`: #6B0F1A (primary)
- `--maroon-dark`: #4A0A12
- `--gold`: #C9A84C (accent)
- `--gold-light`: #E2C677
- `--cream`: #FAF7F2 (background)
- `--cream-dark`: #F0EBE0
- `--charcoal`: #1A1A1A (text)

**Navbar injection pattern:**
- Each page has `<div id="navbar-placeholder"></div>` — shared.js injects nav HTML on DOMContentLoaded
- Active nav link detected via `new URLSearchParams(window.location.search).get('collection')` at build time inside buildNavbarHTML()
- On listing pages (non-home): navbar gets `.solid` class immediately (dark background)
- Nav links all point to `collection.html?collection=ID` format

**Footer injection pattern:**
- Each page has `<div id="footer-placeholder"></div>` — shared.js injects footer HTML on DOMContentLoaded
- Footer category links use `collection.html?collection=ID` format

**listing.js flow:**
1. Parse `?collection=ID` from URL
2. Find collection in SANGAM_DATA
3. Render hero bg, breadcrumb, title, subtitle
4. Render filter buttons from collection.filters
5. Render product cards (HTML template string, escapeHTML/escapeAttr guards)
6. Filter: clicking a filter re-calls renderProducts() with the stored full items list
7. Sort: dropdown changes activeSort, re-calls renderProducts()
8. Wishlist: event-delegated on document, survives re-renders
9. Scroll reveal: IntersectionObserver re-run after each renderProducts() call

**listing-page HTML element IDs:**
- `#page-hero-bg` — receives backgroundImage style
- `#hero-collection-name`, `#hero-title`, `#hero-subtitle`
- `#product-count` — "N Products" label
- `#filter-btns` — container for rendered filter buttons
- `#sort-select` — sort dropdown
- `#products-grid` — product card container
- `#empty-state` — shown/hidden based on filter results

**Product card data attributes:**
- `data-category="kurta"` — lowercased, matches filter value
- `data-price="2499"` — numeric price for sort
- `data-original-price` — for discount sort calculation
- `data-index` — item.id for default order restore

**Animation patterns used:**
- `.reveal` class + IntersectionObserver (re-triggered after each filter/sort render)
- CSS `@keyframes` for loader bar, pulse, scroll-bob, hero fade-up, marquee scroll
- GPU-accelerated: transform + opacity only
- `prefers-reduced-motion` respected (animations skipped, cards made visible immediately)

**Why:** Refactored from 6 separate listing pages to data-driven single template to eliminate HTML duplication and centralize product data in one file.
**How to apply:** To add a new collection, add an entry to `data/collections.js` and link to `collection.html?collection=NEW_ID`. Do not create new per-collection HTML files. Extend existing CSS custom properties rather than adding raw hex values.
