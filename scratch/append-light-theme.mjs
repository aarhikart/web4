import fs from 'fs';

const lightAndTypographyCss = `
/* ==========================================================================
   PRODUCTION QUALITY: GLOBAL LIGHT THEME & READABILITY ENHANCEMENTS
   Ensures 100% consistent light mode, contrast, and readable typography across:
   - index.html (process, roi, solutions)
   - contact.html
   - jobs.html
   - industries.html
   - gryfas.html, gryscan.html, grysec.html, veri5.html
   - legal.html
   - Global Footer & Navigation
   ========================================================================== */

/* --- TYPOGRAPHY & READABILITY OVERRIDES (DARK & LIGHT) --- */
p {
  line-height: 1.7;
}

.eyebrow,
.about-hero-kicker {
  font-size: 0.78rem !important;
  font-weight: 600 !important;
  letter-spacing: 0.12em !important;
}

.loop-stage p,
.outcome-card p,
.workflow-step p,
.capability-card p,
.solution-card p {
  font-size: 0.95rem !important;
  line-height: 1.65 !important;
}

.footer-column strong,
.about-footer strong,
.industries-footer-grid strong {
  font-size: 0.82rem !important;
  font-weight: 700 !important;
  letter-spacing: 0.08em !important;
}

.footer-column a,
.footer-column p,
.about-footer p,
.about-footer a,
.industries-footer-grid p,
.industries-footer-grid a {
  font-size: 0.92rem !important;
  line-height: 1.6 !important;
}

.about-copyright {
  font-size: 0.85rem !important;
}

/* --- LIGHT THEME COMPREHENSIVE DEFINITIONS --- */
:root[data-theme='light'] {
  --void: #f8fafc;
  --void-soft: #f1f5f9;
  --panel: #ffffff;
  --panel-light: #f8fafc;
  --panel-border: #e2e8f0;
  --white: #0f172a;
  --slate: #475569;
  --slate-light: #334155;
  --cyan: #0284c7;
  --cyan-soft: #0891b2;
}

:root[data-theme='light'] body {
  background-color: #f8fafc;
  color: #0f172a;
}

/* 1. Global Navigation & Header in Light Mode */
:root[data-theme='light'] .global-header {
  background: rgba(255, 255, 255, 0.92) !important;
  border-bottom: 1px solid #e2e8f0 !important;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04) !important;
}

:root[data-theme='light'] .global-header .nav-link {
  color: #334155 !important;
}

:root[data-theme='light'] .global-header .nav-link:hover,
:root[data-theme='light'] .global-header .nav-link.active {
  color: #0284c7 !important;
}

:root[data-theme='light'] .nav-dropdown-menu {
  background: #ffffff !important;
  border-color: #e2e8f0 !important;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08) !important;
}

:root[data-theme='light'] .dropdown-item {
  color: #334155 !important;
}

:root[data-theme='light'] .dropdown-item:hover {
  background: #f1f5f9 !important;
  color: #0284c7 !important;
}

:root[data-theme='light'] .dropdown-item p {
  color: #64748b !important;
}

:root[data-theme='light'] .theme-button {
  background: #f1f5f9 !important;
  border-color: #e2e8f0 !important;
  color: #0f172a !important;
}

/* 2. Global Footer in Light Mode */
:root[data-theme='light'] .global-footer,
:root[data-theme='light'] .about-footer,
:root[data-theme='light'] .industries-footer {
  background: #ffffff !important;
  border-top: 1px solid #e2e8f0 !important;
  color: #334155 !important;
}

:root[data-theme='light'] .about-footer strong,
:root[data-theme='light'] .industries-footer strong,
:root[data-theme='light'] .global-footer strong {
  color: #0f172a !important;
}

:root[data-theme='light'] .about-footer a,
:root[data-theme='light'] .industries-footer a,
:root[data-theme='light'] .global-footer a {
  color: #475569 !important;
}

:root[data-theme='light'] .about-footer a:hover,
:root[data-theme='light'] .industries-footer a:hover,
:root[data-theme='light'] .global-footer a:hover {
  color: #0284c7 !important;
}

:root[data-theme='light'] .about-footer p,
:root[data-theme='light'] .industries-footer p,
:root[data-theme='light'] .global-footer p {
  color: #475569 !important;
}

:root[data-theme='light'] .about-copyright {
  color: #94a3b8 !important;
  border-top-color: #e2e8f0 !important;
}

/* 3. Index Page Sections in Light Mode */
:root[data-theme='light'] .process-section {
  background: #f8fafc !important;
}

:root[data-theme='light'] .process-section .section-heading h2,
:root[data-theme='light'] .roi-section .section-heading h2,
:root[data-theme='light'] .solutions-head h2 {
  color: #0f172a !important;
}

:root[data-theme='light'] .process-section .section-heading p,
:root[data-theme='light'] .roi-section .section-heading p {
  color: #475569 !important;
}

:root[data-theme='light'] .intelligence-loop {
  background: #ffffff !important;
  border-color: #e2e8f0 !important;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04) !important;
}

:root[data-theme='light'] .loop-stage h3 {
  color: #0f172a !important;
}

:root[data-theme='light'] .loop-stage p {
  color: #475569 !important;
}

:root[data-theme='light'] .loop-core {
  background: #f1f5f9 !important;
  border-color: #cbd5e1 !important;
  color: #0f172a !important;
}

:root[data-theme='light'] .roi-section {
  background: #f1f5f9 !important;
}

:root[data-theme='light'] .outcome-card {
  background: #ffffff !important;
  border-color: #e2e8f0 !important;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04) !important;
  color: #334155 !important;
}

:root[data-theme='light'] .outcome-card h3 {
  color: #0f172a !important;
}

:root[data-theme='light'] .outcome-card p {
  color: #475569 !important;
}

:root[data-theme='light'] .solutions-section {
  background: #ffffff !important;
}

:root[data-theme='light'] .solution-card {
  background: #f8fafc !important;
  border-color: #e2e8f0 !important;
  color: #334155 !important;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03) !important;
}

:root[data-theme='light'] .solution-card h3 {
  color: #0f172a !important;
}

:root[data-theme='light'] .solution-card p {
  color: #475569 !important;
}

/* 4. Contact Page in Light Mode */
:root[data-theme='light'] .contact-page {
  background: #f8fafc !important;
  color: #0f172a !important;
}

:root[data-theme='light'] .contact-hero {
  background: radial-gradient(circle at 50% 20%, rgba(14, 165, 233, 0.08) 0%, #f8fafc 70%) !important;
}

:root[data-theme='light'] .contact-hero:before {
  background: linear-gradient(180deg, rgba(248, 250, 252, 0.4) 0%, #f8fafc 100%) !important;
}

:root[data-theme='light'] .contact-hero-copy h1,
:root[data-theme='light'] .contact-section-heading h2,
:root[data-theme='light'] .contact-form-intro h2 {
  color: #0f172a !important;
}

:root[data-theme='light'] .contact-hero-copy p,
:root[data-theme='light'] .contact-section-heading p,
:root[data-theme='light'] .contact-form-intro p {
  color: #475569 !important;
}

:root[data-theme='light'] .contact-hero-copy .contact-email {
  color: #0284c7 !important;
}

:root[data-theme='light'] .contact-offices {
  background: #ffffff !important;
}

:root[data-theme='light'] .office-list>article {
  background: #f8fafc !important;
  border: 1px solid #e2e8f0 !important;
  border-radius: 14px !important;
  padding: 24px !important;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03) !important;
}

:root[data-theme='light'] .office-country {
  color: #0f172a !important;
  border-bottom: 1px solid #e2e8f0 !important;
}

:root[data-theme='light'] .office-address,
:root[data-theme='light'] .office-phone {
  color: #334155 !important;
}

:root[data-theme='light'] .office-phone a {
  color: #0284c7 !important;
}

:root[data-theme='light'] .contact-presence {
  background: #f1f5f9 !important;
}

:root[data-theme='light'] .contact-map-shell {
  background: #ffffff !important;
  border: 1px solid #e2e8f0 !important;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.04) !important;
}

:root[data-theme='light'] .contact-map-metrics>div {
  background: #f8fafc !important;
  border: 1px solid #e2e8f0 !important;
}

:root[data-theme='light'] .contact-map-metrics strong {
  color: #0f172a !important;
}

:root[data-theme='light'] .contact-map-metrics span {
  color: #64748b !important;
}

:root[data-theme='light'] .contact-form-section {
  background: #ffffff !important;
}

:root[data-theme='light'] .contact-form-wide {
  background: #ffffff !important;
  border: 1px solid #e2e8f0 !important;
  border-radius: 20px !important;
  padding: 40px !important;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.05) !important;
}

:root[data-theme='light'] .contact-form-wide label {
  color: #1e293b !important;
  font-weight: 600 !important;
}

:root[data-theme='light'] .contact-form-wide input,
:root[data-theme='light'] .contact-form-wide textarea,
:root[data-theme='light'] .contact-form-wide select {
  background: #f8fafc !important;
  border: 1px solid #cbd5e1 !important;
  color: #0f172a !important;
}

:root[data-theme='light'] .contact-form-wide input:focus,
:root[data-theme='light'] .contact-form-wide textarea:focus,
:root[data-theme='light'] .contact-form-wide select:focus {
  background: #ffffff !important;
  border-color: #0284c7 !important;
  box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.15) !important;
}

:root[data-theme='light'] .contact-consent {
  color: #475569 !important;
}

/* 5. Jobs Page in Light Mode */
:root[data-theme='light'] .jobs-page {
  background: #f8fafc !important;
  color: #0f172a !important;
}

:root[data-theme='light'] .jobs-hero {
  background: radial-gradient(circle at 75% 30%, rgba(14, 165, 233, 0.08) 0%, #f8fafc 70%) !important;
}

:root[data-theme='light'] .jobs-hero-copy h1,
:root[data-theme='light'] .jobs-section-heading h2,
:root[data-theme='light'] .jobs-life-copy h2,
:root[data-theme='light'] .jobs-cta h2 {
  color: #0f172a !important;
}

:root[data-theme='light'] .jobs-hero-copy p,
:root[data-theme='light'] .jobs-section-heading p,
:root[data-theme='light'] .jobs-life-copy p,
:root[data-theme='light'] .jobs-cta p {
  color: #475569 !important;
}

:root[data-theme='light'] .jobs-hero-meta>div {
  border-left-color: #e2e8f0 !important;
}

:root[data-theme='light'] .jobs-hero-meta strong {
  color: #0f172a !important;
}

:root[data-theme='light'] .jobs-hero-meta span {
  color: #64748b !important;
}

:root[data-theme='light'] .jobs-why {
  background: #ffffff !important;
}

:root[data-theme='light'] .jobs-values>div {
  background: #f8fafc !important;
  border: 1px solid #e2e8f0 !important;
  border-radius: 14px !important;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03) !important;
  color: #334155 !important;
}

:root[data-theme='light'] .jobs-values h3 {
  color: #0f172a !important;
}

:root[data-theme='light'] .jobs-life {
  background: #f1f5f9 !important;
}

:root[data-theme='light'] .jobs-benefits {
  background: #ffffff !important;
}

:root[data-theme='light'] .jobs-benefit {
  background: #f8fafc !important;
  border: 1px solid #e2e8f0 !important;
  border-radius: 12px !important;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.03) !important;
  color: #334155 !important;
}

:root[data-theme='light'] .jobs-benefit h3 {
  color: #0f172a !important;
}

:root[data-theme='light'] .jobs-testimonials {
  background: #f1f5f9 !important;
}

:root[data-theme='light'] .jobs-testimonial-card {
  background: #ffffff !important;
  border: 1px solid #e2e8f0 !important;
  border-radius: 14px !important;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04) !important;
  color: #334155 !important;
}

:root[data-theme='light'] .jobs-openings {
  background: #ffffff !important;
}

:root[data-theme='light'] .job-card {
  background: #f8fafc !important;
  border: 1px solid #e2e8f0 !important;
  border-radius: 14px !important;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03) !important;
  color: #334155 !important;
}

:root[data-theme='light'] .job-card h3 {
  color: #0f172a !important;
}

:root[data-theme='light'] .jobs-filter-btn {
  background: #ffffff !important;
  border: 1px solid #cbd5e1 !important;
  color: #475569 !important;
}

:root[data-theme='light'] .jobs-filter-btn.active {
  background: #0284c7 !important;
  color: #ffffff !important;
  border-color: #0284c7 !important;
}

:root[data-theme='light'] .jobs-cta {
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%) !important;
  border: 1px solid #cbd5e1 !important;
}

/* 6. Industries Page in Light Mode */
:root[data-theme='light'] .industries-page {
  background: #f8fafc !important;
  color: #0f172a !important;
}

:root[data-theme='light'] .industries-hero {
  background: radial-gradient(circle at 50% 20%, rgba(14, 165, 233, 0.08) 0%, #f8fafc 70%) !important;
}

:root[data-theme='light'] .industries-hero h1 {
  color: #0f172a !important;
}

:root[data-theme='light'] .industry-panel {
  background: #ffffff !important;
  border: 1px solid #e2e8f0 !important;
  border-radius: 16px !important;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04) !important;
}

:root[data-theme='light'] .industry-copy {
  background: #ffffff !important;
}

:root[data-theme='light'] .industry-copy h2,
:root[data-theme='light'] .industry-copy h3 {
  color: #0f172a !important;
}

:root[data-theme='light'] .industry-copy p,
:root[data-theme='light'] .industry-copy ul li {
  color: #334155 !important;
}

:root[data-theme='light'] .deployments-section {
  background: #f1f5f9 !important;
}

:root[data-theme='light'] .deployments-heading h2 {
  color: #0f172a !important;
}

:root[data-theme='light'] .deployment-card {
  background: #ffffff !important;
  border: 1px solid #e2e8f0 !important;
  border-radius: 14px !important;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04) !important;
}

:root[data-theme='light'] .deployment-card h3 {
  color: #0f172a !important;
}

:root[data-theme='light'] .deployment-card p {
  color: #475569 !important;
}

/* 7. Product Detail Pages in Light Mode (GryFAS, GrySCAN, GrySEC, Veri5) */
:root[data-theme='light'] .product-detail {
  background: #f8fafc !important;
  color: #0f172a !important;
}

:root[data-theme='light'] .product-detail-hero {
  background: radial-gradient(circle at 78% 30%, rgba(14, 165, 233, 0.08) 0%, #f8fafc 70%) !important;
}

:root[data-theme='light'] .product-detail-copy h1,
:root[data-theme='light'] .product-section-head h2,
:root[data-theme='light'] .product-demo-intro h2 {
  color: #0f172a !important;
}

:root[data-theme='light'] .product-detail-copy>p,
:root[data-theme='light'] .product-section-head p,
:root[data-theme='light'] .product-demo-intro p {
  color: #475569 !important;
}

:root[data-theme='light'] .product-detail-visual {
  background: #ffffff !important;
  border: 1px solid #cbd5e1 !important;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.06) !important;
}

:root[data-theme='light'] .product-capabilities,
:root[data-theme='light'] .product-use-cases {
  background: #ffffff !important;
}

:root[data-theme='light'] .product-feature-grid>article,
:root[data-theme='light'] .product-outcome-grid>article,
:root[data-theme='light'] .product-story-list>article {
  background: #f8fafc !important;
  border: 1px solid #e2e8f0 !important;
  border-radius: 14px !important;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03) !important;
}

:root[data-theme='light'] .product-feature-grid h3,
:root[data-theme='light'] .product-outcome-grid h3,
:root[data-theme='light'] .product-story-copy h3 {
  color: #0f172a !important;
}

:root[data-theme='light'] .product-feature-grid p,
:root[data-theme='light'] .product-outcome-grid p,
:root[data-theme='light'] .product-story-copy p {
  color: #475569 !important;
}

:root[data-theme='light'] .product-outcomes,
:root[data-theme='light'] .product-demo {
  background: #f1f5f9 !important;
}

:root[data-theme='light'] .product-demo form {
  background: #ffffff !important;
  border: 1px solid #e2e8f0 !important;
  border-radius: 20px !important;
  padding: 40px !important;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.05) !important;
}

:root[data-theme='light'] .product-demo label {
  color: #1e293b !important;
  font-weight: 600 !important;
}

:root[data-theme='light'] .product-demo input,
:root[data-theme='light'] .product-demo select,
:root[data-theme='light'] .product-demo textarea {
  background: #f8fafc !important;
  border: 1px solid #cbd5e1 !important;
  color: #0f172a !important;
}

:root[data-theme='light'] .product-demo input:focus,
:root[data-theme='light'] .product-demo select:focus,
:root[data-theme='light'] .product-demo textarea:focus {
  background: #ffffff !important;
  border-color: #0284c7 !important;
  box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.15) !important;
}

/* 8. Legal Hub Page (legal.html) in Light Mode */
:root[data-theme='light'] .legal-page {
  background: #f8fafc !important;
  color: #0f172a !important;
}

:root[data-theme='light'] .legal-hero h1 {
  color: #0f172a !important;
}

:root[data-theme='light'] .legal-hero p {
  color: #475569 !important;
}

:root[data-theme='light'] .legal-nav-pills a {
  background: #ffffff !important;
  border: 1px solid #e2e8f0 !important;
  color: #475569 !important;
  border-radius: 8px !important;
  padding: 8px 16px !important;
  text-decoration: none !important;
}

:root[data-theme='light'] .legal-nav-pills a:hover {
  color: #0284c7 !important;
  border-color: #0284c7 !important;
  background: #f0f9ff !important;
}

:root[data-theme='light'] .legal-block {
  background: #ffffff !important;
  border: 1px solid #e2e8f0 !important;
  border-radius: 14px !important;
  padding: 32px !important;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03) !important;
  color: #334155 !important;
}

:root[data-theme='light'] .legal-block h2 {
  color: #0f172a !important;
}

:root[data-theme='light'] .legal-block h3 {
  color: #1e293b !important;
}

:root[data-theme='light'] .legal-block p,
:root[data-theme='light'] .legal-block ul li {
  color: #334155 !important;
}
`;

// Append to main.css
let mainCss = fs.readFileSync('assets/css/main.css', 'utf8');
mainCss += '\n' + lightAndTypographyCss + '\n';
fs.writeFileSync('assets/css/main.css', mainCss);
console.log('Appended comprehensive light theme and typography rules to assets/css/main.css');
