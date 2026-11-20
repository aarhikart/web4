# web1 - Prisma AI Corporate Website

A complete, modern, responsive website for Prisma AI Corporation built with HTML5, CSS3, Bootstrap 5, and Vanilla JavaScript (ES6+). Featuring full Light & Dark mode support, interactive animations, and comprehensive legal and newsroom portals.

## 🚀 Overview

- **Design Inspiration:** Modern enterprise visual identity with sleek typography, subtle gradients, and card layouts.
- **Content Reference:** Official Prisma AI products, solutions, leadership, and legal content.
- **Theme Support:** Dynamic Light / Dark mode toggle with persistent local storage and zero flicker on page load.
- **Responsiveness:** 100% mobile-friendly across desktop, tablet (960px), and mobile (390px).

## 📁 Project Structure

```text
├── assets/
│   ├── css/
│   │   ├── main.css              # Core styling, design tokens & light/dark theme rules
│   │   ├── animations.css        # Scroll reveal, fade, and keyframe animations
│   │   ├── about-page.css        # Dedicated styles for company about page
│   │   ├── core-products.css     # Styles for algorithm and product listings
│   │   ├── newsroom.css          # Articles, blogs, and press release layouts
│   │   └── legal-pages.css       # Clean reading styles for compliance & legal pages
│   ├── js/
│   │   ├── main.js               # Main application orchestration & interactive features
│   │   ├── components.js         # Global navigation header, footer, & theme controller
│   │   ├── animations.js         # Scroll-triggered entrance animations
│   │   ├── about-page.js         # Timeline and metrics interactions
│   │   └── newsroom.js           # Search, filter, and article view features
│   ├── img/                      # Logos, icons, and graphic assets
│   └── media/                    # Showcase imagery and product media
├── index.html                    # Homepage & Executive Overview
├── about.html                    # Company Story, Milestones & Leadership
├── core-algorithm.html           # Proprietary Visual AI Engine & Mathematics
├── products.html                 # Complete Enterprise Product Suite
├── gryfas.html                   # GryFAS Financial Facial Authentication
├── gryscan.html                  # GrySCAN Aviation & Baggage Intelligence
├── grysec.html                   # GrySEC Data Vault & Access Security
├── veri5.html                    # Veri5 Contactless Identity Verification
├── industries.html               # Aviation, Banking, Retail & Homeland Security
├── jobs.html                     # Careers, Engineering Roles & Culture
├── contact.html                  # Global Offices, Inquiries & Lead Forms
├── articles.html                 # Technical Deep Dives & Industry Insights
├── blogs.html                    # Product Announcements & Engineering Posts
├── blog-*.html                   # 16 Detailed Single Blog / Insight Articles (Complete content & metadata)
├── press-releases.html           # Corporate News & Global Media Releases
├── disclaimer.html               # Corporate Legal Disclaimer
├── important-notice.html         # Shareholder & Trading Advisory
├── privacy-policy.html           # Data Protection & Privacy Governance
├── terms-and-conditions.html     # Enterprise Terms of Service
├── consent-notice.html           # Inquiries & Applicant Consent Notice
└── legal.html                    # Central Legal & Regulatory Hub
```

## 🛠️ Features & Highlights

1. **Light & Dark Theme Engine:** Seamless theme switching with high contrast and smooth transitions.
2. **36 Complete HTML Pages:** 20 core pages + 16 dedicated rich blog detail pages with zero broken internal links.
3. **Optimized Balanced Typography:** Uses `Space Grotesk`, `Inter`, and `JetBrains Mono` with balanced, professional heading scales (no oversized titles) and accessible font scaling (≥12.5px).
4. **Clean Dependencies:** Pure vanilla HTML/CSS/JS without heavy runtime dependencies.

## 💻 Getting Started

Simply open any `.html` file in a modern browser (e.g., `index.html`) or serve via any static web server:

```bash
# Using Python
python -m http.server 8000

# Using Node / npx
npx serve .
```

---
© 2026 Prisma AI Corporation Pte. Ltd. All rights reserved.
