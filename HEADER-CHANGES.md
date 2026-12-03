# Collapsible Header & Case Studies Integration Guide

This document describes all changes made to implement the click-only collapsible header dropdowns (**Case Studies**, **Products**, and **More**), the new **Case Studies** page (`case-studies.html`), and how to integrate or update them without modifying your existing CSS files (`main.css`, `animations.css`).

---

## 1. New Files Created

| File | Lines | Purpose |
| :--- | :---: | :--- |
| [assets/css/header.css](assets/css/header.css) | 540 | Dedicated standalone CSS for the new collapsible header top bar, desktop integrated mega-drawer animation, strict click-only hover override, dark/light theme parity, and responsive mobile/tablet scrollable accordions. |
| [case-studies.html](case-studies.html) | 595 | Standalone Case Studies page featuring all 19 Case Studies sections (`#case-study-1` through `#case-study-19`), sector filter bar, and matching Prisma AI dark/light UI. |
| [assets/css/case-studies.css](assets/css/case-studies.css) | 406 | Dedicated stylesheet for `case-studies.html` (`scroll-margin-top: 112px`, card grid, highlight ring, responsive breakpoints). |
| [assets/js/case-studies.js](assets/js/case-studies.js) | 67 | Dedicated JS controller for sector filtering and automatic smooth scrolling/highlighting when arriving at `#case-study-*` anchors from the header. |
| [HEADER-CHANGES.txt](HEADER-CHANGES.txt) | — | Plain-text Notepad summary listing every modified/created file and exact line numbers. |
| [HEADER-CHANGES.md](HEADER-CHANGES.md) | — | This integration guide. |

---

## 2. Existing Files Modified (and What Changed)

### A. `assets/js/components.js` (Shared Header Builder & Controller)
Existing theme toggle, footer builder, and Request a Demo modal (`lines 496–782`) were preserved untouched. Only the header data/HTML builder and header behavior controller were updated:
- **Lines 40–115**: Added `CASE_STUDIES_ITEMS` (19 items linking to `case-studies.html#case-study-1` .. `#case-study-19`), `PRODUCT_MENU_ITEMS` (preserving `All Products`, `GryFAS`, `GrySCAN`, `GrySEC`, `Veri5`), `MORE_MENU_ITEMS` (preserving `Press Releases`, `Articles`, `Blogs`, `Jobs`, `Investor Login`, `Partner Login`), plus `renderDesktopCollapseLinks()` and `renderMobileCollapseLinks()`.
- **Lines 117–300**: Updated `buildHeaderHTML(activePage)`:
  - **Lines 134–199**: Wrapped the top bar in `<div class="header-top-bar">`, added the `Case Studies` link + chevron toggle button (`data-collapse-trigger="case-studies"`), and added `.mobile-collapse-panel` accordions inside the `Case Studies`, `Products`, and `More` `.nav-dropdown` blocks.
  - **Lines 201–297**: Added `<div class="header-collapse-drawer" id="headerCollapseDrawer">` containing the 3 desktop collapsible mega-panels (`[data-panel="case-studies"]`, `[data-panel="products"]`, `[data-panel="more"]`) with 2-column navigation links and a right-side spotlight card.
- **Lines 355–494**: Updated `initHeaderBehavior()`:
  - **Lines 381–399**: Added `closeDesktopCollapse()` and `openDesktopCollapse(targetKey)` to animate `.global-header.is-collapse-open` and switch the active `.header-collapse-panel`.
  - **Lines 402–414**: Updated `closeAll()` to collapse both mobile accordions and the desktop collapsible drawer.
  - **Lines 432–461**: Implemented strict **click-only** dropdown toggling on `.dropdown-toggle-btn`:
    - Clicking a dropdown chevron opens that dropdown (hovering never opens it).
    - Clicking the same chevron again closes it.
    - Clicking a different dropdown chevron closes the previously opened one and opens the newly clicked one.
  - **Lines 463–486**: Automatically closes any open dropdown/drawer on link click, outside click, or `Escape` key press.

### B. Existing HTML Pages (38 Files)
No layout markup or scripts were altered in existing HTML pages. Only the new `header.css` stylesheet link was added directly after `assets/css/animations.css`:
```html
  <!-- New Collapsible Header CSS -->
  <link rel="stylesheet" href="assets/css/header.css" />
```
- **Line 14** in `index.html`, `about.html`, `articles.html`, `blogs.html`, `contact.html`, `core-algorithm.html`, `gryfas.html`, `gryscan.html`, `grysec.html`, `industries.html`, `jobs.html`, `legal.html`, `press-releases.html`, `products.html`, `veri5.html`, and all 16 `blog-*.html` pages.
- **Line 17** in `consent-notice.html`, `disclaimer.html`, `important-notice.html`, `privacy-policy.html`, `terms-and-conditions.html`.
- **Line 18** in `job-detail.html` and `job-detail-sr-devops-engineer.html`.

### C. Existing CSS Files (`assets/css/main.css`, `assets/css/animations.css`, etc.)
- **Not modified.** All new rules and overrides live inside `assets/css/header.css`.

---

## 3. Where and How to Include `header.css`

Include `assets/css/header.css` in the `<head>` of every HTML page **after** `main.css` and `animations.css` so its click-only overrides and collapsible drawer styles take precedence:

```html
<link rel="stylesheet" href="assets/css/main.css" />
<link rel="stylesheet" href="assets/css/animations.css" />
<!-- New Collapsible Header CSS -->
<link rel="stylesheet" href="assets/css/header.css" />
```

---

## 4. How `assets/css/header.css` Works

- **Lines 10–39**: Converts `.global-header` to a vertical flex column (`min-height: 76px; height: auto`) with `.header-top-bar` (`76px` desktop / `68px` mobile) keeping the logo, 8 navigation links, theme toggle, and `Request a Demo` button in one row.
- **Lines 41–97**: Neutralizes legacy `:hover` and `:focus-within` dropdown rules from `main.css` (`opacity: 0 !important; visibility: hidden !important; pointer-events: none !important;`) and adds smooth chevron rotation (`transform: rotate(180deg)`) only when `.nav-dropdown.dropdown-open` is active.
- **Lines 99–351**: Styles `.header-collapse-drawer` using CSS Grid `grid-template-rows: 0fr` → `1fr` (`transition: grid-template-rows 0.36s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.24s ease`) so the rounded header container expands and collapses smoothly downward while preserving Prisma AI's exact dark/light glass colors and typography.
- **Lines 369–540**: Responsive rules for `<= 1180px` and `<= 760px` that hide the desktop mega-drawer, enable smooth `grid-template-rows: 0fr` → `1fr` collapsible accordions inside the mobile hamburger drawer, prevent the `Request a Demo` button from overlapping (`flex-shrink: 0` on lines 386–391), and add a dedicated scroller (`overflow-y: auto`, `max-height: 210px` on tablet / `185px` on phone `<= 760px` on lines 421–440 and 508–540) to the **More**, **Products**, and **Case Studies** lists.

---

## 5. How the Case Studies Page Works & How to Update Sections

- **Automatic Scroll from Header**: Each Case Study item in the header dropdown links to `case-studies.html#case-study-1` through `case-studies.html#case-study-19`.
- When navigating from any page (or clicking an item while already on `case-studies.html`), `assets/js/case-studies.js` (`lines 32–60`) resets any active sector filter if needed, smoothly scrolls to the target section accounting for the fixed header offset (`108px`), and applies a temporary `.is-target-highlight` glow ring.
- **Updating or Adding Sections**:
  1. Open `case-studies.html` and locate the numbered comments (`<!-- CASE STUDY 01 -->` at line 76 through `<!-- CASE STUDY 19 -->` at line 526).
  2. Replace the `<img src="...">`, `<h2>` title, `<p class="cs-card-desc">` description, or `.cs-highlights` pills inside any `<article class="cs-section-card" id="case-study-X">`.
  3. To add or rename items in the header dropdown, update `CASE_STUDIES_ITEMS` in `assets/js/components.js` (**lines 43–63**), matching each item's `id` to the section `id` in `case-studies.html`.

---

## 6. Integration Checklist for Transferring to Another Copy of Your Project

1. Copy `assets/css/header.css` into `assets/css/`.
2. Copy `assets/js/components.js` into `assets/js/` (or merge lines `40–300` and `355–494`).
3. Copy `case-studies.html`, `assets/css/case-studies.css`, and `assets/js/case-studies.js` into the project root and `assets/`.
4. Add `<link rel="stylesheet" href="assets/css/header.css" />` after `animations.css` in the `<head>` of every HTML page.
5. Verify in browser:
   - Hovering over `Case Studies`, `Products`, and `More` icons does **not** open dropdowns.
   - Clicking an icon opens that panel smoothly; clicking it again closes it; clicking another icon switches panels cleanly.
   - Clicking any Case Study item opens `case-studies.html` and scrolls directly to `#case-study-X`.
