import fs from 'fs';

const additionalLightCss = `
/* --- HERO SPECIFIC LIGHT OVERLAYS --- */
:root[data-theme='light'] .contact-hero-shade {
  background: linear-gradient(90deg, #f8fafceb 0%, #f8fafc99 50%, #f8fafc33 100%), linear-gradient(180deg, #0000 50%, #f8fafc 100%) !important;
}
:root[data-theme='light'] .contact-hero-shade:after {
  opacity: 0.1 !important;
}
:root[data-theme='light'] .contact-hero h1 {
  color: #0f172a !important;
  opacity: 0.12 !important;
}
:root[data-theme='light'] .contact-earth {
  opacity: 0.25 !important;
  filter: contrast(1.1) brightness(1.2) !important;
}

:root[data-theme='light'] .jobs-hero-image:after {
  background: linear-gradient(90deg, #f8fafcf7 2%, #f8fafcb8 43%, #f8fafc2e), linear-gradient(180deg, #0000 45%, #f8fafc 100%) !important;
}
:root[data-theme='light'] .jobs-hero-image img {
  filter: saturate(0.8) contrast(1.05) brightness(1.15) !important;
  opacity: 0.3 !important;
}
:root[data-theme='light'] .jobs-hero-grid {
  opacity: 0.12 !important;
}
:root[data-theme='light'] .jobs-hero h1 {
  color: #0f172a !important;
}
:root[data-theme='light'] .jobs-hero-meta {
  background: rgba(255, 255, 255, 0.92) !important;
  border-top: 1px solid #0284c7 !important;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06) !important;
}

:root[data-theme='light'] .industries-hero {
  background: radial-gradient(circle at 50% 20%, rgba(14, 165, 233, 0.08) 0%, #f8fafc 70%) !important;
}
:root[data-theme='light'] .industries-hero h1 {
  color: #0f172a !important;
}
:root[data-theme='light'] .industries-hero-lines {
  opacity: 0.15 !important;
}
:root[data-theme='light'] .industry-atlas {
  background: #f8fafc !important;
}
:root[data-theme='light'] .industry-media:after {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0) 48%, rgba(255, 255, 255, 0.85) 100%) !important;
}
:root[data-theme='light'] .industry-media img {
  filter: saturate(0.85) contrast(1.05) brightness(1.05) !important;
}
:root[data-theme='light'] .industry-media>span {
  color: rgba(15, 23, 42, 0.12) !important;
}

:root[data-theme='light'] .product-detail-hero {
  background: radial-gradient(circle at 78% 30%, rgba(14, 165, 233, 0.08) 0%, #f8fafc 70%) !important;
}
:root[data-theme='light'] .product-detail-grid {
  opacity: 0.15 !important;
}
:root[data-theme='light'] .product-detail-visual {
  background: #ffffff !important;
  border-color: #cbd5e1 !important;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.06) !important;
}
:root[data-theme='light'] .product-detail-visual:after {
  background: linear-gradient(rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.4)) !important;
}
:root[data-theme='light'] .product-detail-visual>img {
  filter: saturate(0.85) contrast(1.05) brightness(1.05) !important;
}
:root[data-theme='light'] .product-code {
  color: #0284c7 !important;
}
:root[data-theme='light'] .product-reticle {
  border-color: rgba(2, 132, 199, 0.4) !important;
}
:root[data-theme='light'] .product-feed-label {
  color: #0284c7 !important;
}
`;

let mainCss = fs.readFileSync('assets/css/main.css', 'utf8');
mainCss += '\n' + additionalLightCss + '\n';
fs.writeFileSync('assets/css/main.css', mainCss);
console.log('Appended additional light hero overrides to assets/css/main.css');
