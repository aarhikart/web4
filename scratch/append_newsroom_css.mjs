import fs from 'fs';

const articleCss = `

/* ==========================================================================
   ARTICLE / BLOG DETAIL PAGE STYLING (Dark & Light Theme)
   ========================================================================== */
.newsroom-article-detail {
  background: var(--void) !important;
  color: var(--white) !important;
  min-height: 100vh;
}
:root[data-theme='light'] .newsroom-article-detail {
  background: #f8fafc !important;
  color: #0f172a !important;
}

.article-hero {
  padding: 140px max(5vw, 24px) 48px;
  background: radial-gradient(circle at 50% 10%, rgba(6, 182, 212, 0.08), transparent 60%), var(--void);
  border-bottom: 1px solid var(--line);
}
:root[data-theme='light'] .article-hero {
  background: radial-gradient(circle at 50% 10%, rgba(6, 182, 212, 0.06), transparent 60%), #ffffff;
  border-bottom: 1px solid #e2e8f0;
}

.article-container {
  max-width: 860px;
  margin: 0 auto;
}

.article-top-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 32px;
}

.article-breadcrumbs {
  display: flex;
  align-items: center;
  gap: 8px;
  font: 500 12px var(--mono);
  color: var(--slate);
  flex-wrap: wrap;
}
.article-breadcrumbs a {
  color: var(--slate);
  text-decoration: none;
  transition: color 0.2s ease;
}
.article-breadcrumbs a:hover {
  color: var(--cyan);
}
:root[data-theme='light'] .article-breadcrumbs a:hover {
  color: #0891b2;
}
.article-breadcrumbs span {
  color: var(--cyan-soft);
  white-space: nowrap;
}
:root[data-theme='light'] .article-breadcrumbs span {
  color: #0891b2;
}

.article-back-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: rgba(8, 17, 31, 0.7);
  color: var(--slate-light);
  font: 500 11.5px var(--mono);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  text-decoration: none;
  transition: all 0.2s ease;
}
:root[data-theme='light'] .article-back-btn {
  background: #ffffff;
  border-color: #e2e8f0;
  color: #334155;
}
.article-back-btn:hover {
  border-color: var(--cyan);
  color: var(--cyan);
  background: rgba(6, 182, 212, 0.1);
  transform: translateX(-3px);
}
:root[data-theme='light'] .article-back-btn:hover {
  color: #0891b2;
  border-color: #0891b2;
}

.article-header {
  margin-bottom: 36px;
}
.article-kicker-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}
.article-category-chip {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 6px;
  background: rgba(6, 182, 212, 0.12);
  border: 1px solid rgba(103, 232, 249, 0.3);
  color: var(--cyan);
  font: 600 10.5px var(--mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
:root[data-theme='light'] .article-category-chip {
  background: rgba(8, 145, 178, 0.1);
  border-color: rgba(8, 145, 178, 0.25);
  color: #0891b2;
}

.article-title {
  font: 600 clamp(26px, 3.8vw, 40px) / 1.18 var(--display);
  letter-spacing: -0.03em;
  color: var(--white);
  margin-bottom: 24px;
}
:root[data-theme='light'] .article-title {
  color: #0f172a;
}

.article-meta-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  padding: 16px 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}
:root[data-theme='light'] .article-meta-bar {
  border-color: #e2e8f0;
}

.article-author-meta {
  display: flex;
  align-items: center;
  gap: 14px;
}
.article-author-avatar {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid var(--line-bright);
  background: linear-gradient(135deg, rgba(6, 182, 212, 0.2), rgba(29, 78, 216, 0.2));
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--cyan);
  font-size: 18px;
  flex: none;
}
:root[data-theme='light'] .article-author-avatar {
  background: #e0f2fe;
  color: #0284c7;
  border-color: #bae6fd;
}
.article-author-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.article-author-name {
  font: 600 14px var(--body);
  color: var(--white);
}
:root[data-theme='light'] .article-author-name {
  color: #0f172a;
}
.article-date-row {
  display: flex;
  align-items: center;
  gap: 10px;
  font: 400 12px var(--mono);
  color: var(--slate);
}

.article-share-group {
  display: flex;
  align-items: center;
  gap: 8px;
}
.article-share-label {
  font: 500 11px var(--mono);
  color: var(--slate);
  text-transform: uppercase;
  margin-right: 4px;
}
.article-share-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 8px;
  border: 1px solid var(--line);
  background: rgba(8, 17, 31, 0.6);
  color: var(--slate-light);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
}
:root[data-theme='light'] .article-share-btn {
  background: #ffffff;
  border-color: #e2e8f0;
  color: #475569;
}
.article-share-btn:hover {
  border-color: var(--cyan);
  color: var(--cyan);
  transform: translateY(-2px);
  background: rgba(6, 182, 212, 0.12);
}
:root[data-theme='light'] .article-share-btn:hover {
  color: #0891b2;
  border-color: #0891b2;
}

.article-hero-media {
  margin-top: 36px;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--line-bright);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.45);
  background: #040915;
  aspect-ratio: 16 / 9;
}
:root[data-theme='light'] .article-hero-media {
  border-color: #e2e8f0;
  box-shadow: 0 16px 48px rgba(15, 23, 42, 0.08);
}
.article-hero-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* Article Body */
.article-content-section {
  padding: 56px max(5vw, 24px) 80px;
}
.article-body-wrapper {
  max-width: 820px;
  margin: 0 auto;
}

.article-lead {
  font-size: 1.18rem;
  line-height: 1.75;
  color: var(--cyan-soft);
  margin-bottom: 32px;
  padding-bottom: 28px;
  border-bottom: 1px solid var(--line);
  font-weight: 400;
}
:root[data-theme='light'] .article-lead {
  color: #0369a1;
  border-bottom-color: #e2e8f0;
}

.article-body p {
  font-size: 1.05rem;
  line-height: 1.8;
  color: var(--slate-light);
  margin-bottom: 24px;
}
:root[data-theme='light'] .article-body p {
  color: #334155;
}

.article-body strong {
  color: var(--white);
  font-weight: 600;
}
:root[data-theme='light'] .article-body strong {
  color: #0f172a;
}

.article-body h2 {
  font: 600 clamp(22px, 2.5vw, 28px) / 1.25 var(--display);
  letter-spacing: -0.02em;
  color: var(--white);
  margin: 44px 0 18px;
  padding-left: 14px;
  border-left: 3px solid var(--cyan);
}
:root[data-theme='light'] .article-body h2 {
  color: #0f172a;
  border-left-color: #0891b2;
}

.article-body h3 {
  font: 600 clamp(18px, 1.8vw, 22px) / 1.3 var(--display);
  letter-spacing: -0.015em;
  color: var(--cyan-soft);
  margin: 36px 0 16px;
}
:root[data-theme='light'] .article-body h3 {
  color: #0e7490;
}

.article-body ul, .article-body ol {
  margin: 20px 0 32px;
  padding-left: 24px;
}
.article-body li {
  font-size: 1.02rem;
  line-height: 1.78;
  color: var(--slate-light);
  margin-bottom: 10px;
}
:root[data-theme='light'] .article-body li {
  color: #334155;
}
.article-body ul li::marker {
  color: var(--cyan);
}
:root[data-theme='light'] .article-body ul li::marker {
  color: #0891b2;
}

.article-body figure.article-inline-media {
  margin: 36px 0;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--line);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.35);
}
:root[data-theme='light'] .article-body figure.article-inline-media {
  border-color: #e2e8f0;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
}
.article-body figure.article-inline-media img {
  width: 100%;
  height: auto;
  display: block;
}

.article-callout-box {
  margin: 40px 0;
  padding: 24px 28px;
  border-radius: 12px;
  border: 1px solid var(--line-bright);
  background: linear-gradient(135deg, rgba(6, 182, 212, 0.08), rgba(29, 78, 216, 0.06));
  border-left: 4px solid var(--cyan);
}
:root[data-theme='light'] .article-callout-box {
  background: #f0fdf4;
  border-color: #bbf7d0;
  border-left-color: #16a34a;
}
.article-callout-box strong {
  display: block;
  font: 600 12.5px var(--mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--cyan);
  margin-bottom: 8px;
}
:root[data-theme='light'] .article-callout-box strong {
  color: #16a34a;
}
.article-callout-box p {
  margin: 0;
  font-size: 1.05rem;
  line-height: 1.75;
  color: var(--white);
}
:root[data-theme='light'] .article-callout-box p {
  color: #1e293b;
}

/* Author Bio Card */
.article-author-card {
  margin-top: 56px;
  padding: 30px;
  border-radius: 14px;
  border: 1px solid var(--line-bright);
  background: linear-gradient(145deg, rgba(11, 22, 38, 0.95), rgba(4, 9, 20, 0.9));
  display: flex;
  gap: 22px;
  align-items: center;
}
:root[data-theme='light'] .article-author-card {
  background: #ffffff;
  border-color: #e2e8f0;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.05);
}
.article-author-card-avatar {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  border: 2px solid var(--cyan);
  flex: none;
  background: linear-gradient(135deg, #0284c7, #06b6d4);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 24px;
}
.article-author-card-body h4 {
  font: 600 16px var(--display);
  color: var(--white);
  margin-bottom: 6px;
}
:root[data-theme='light'] .article-author-card-body h4 {
  color: #0f172a;
}
.article-author-card-body p {
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--slate);
  margin: 0;
}
:root[data-theme='light'] .article-author-card-body p {
  color: #475569;
}

/* Post Navigation (Prev / Next) */
.article-post-nav {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-top: 48px;
  padding-top: 40px;
  border-top: 1px solid var(--line);
}
:root[data-theme='light'] .article-post-nav {
  border-top-color: #e2e8f0;
}
.article-nav-card {
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid var(--line);
  background: rgba(8, 17, 31, 0.6);
  text-decoration: none;
  transition: all 0.25s ease;
}
:root[data-theme='light'] .article-nav-card {
  background: #ffffff;
  border-color: #e2e8f0;
}
.article-nav-card:hover {
  border-color: var(--cyan);
  transform: translateY(-2px);
  background: rgba(6, 182, 212, 0.06);
}
:root[data-theme='light'] .article-nav-card:hover {
  border-color: #0891b2;
}
.article-nav-direction {
  font: 500 10.5px var(--mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--cyan);
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 6px;
}
:root[data-theme='light'] .article-nav-direction {
  color: #0891b2;
}
.article-nav-title {
  font: 600 14.5px / 1.35 var(--display);
  color: var(--white);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
:root[data-theme='light'] .article-nav-title {
  color: #0f172a;
}
.article-nav-card.next {
  text-align: right;
}
.article-nav-card.next .article-nav-direction {
  justify-content: flex-end;
}

/* Related Articles Section */
.article-related-section {
  padding: 72px max(5vw, 24px) 100px;
  border-top: 1px solid var(--line);
  background: linear-gradient(180deg, var(--void) 0%, rgba(4, 9, 20, 0.95) 100%);
}
:root[data-theme='light'] .article-related-section {
  background: #ffffff;
  border-top-color: #e2e8f0;
}
.article-related-inner {
  max-width: 1240px;
  margin: 0 auto;
}
.article-related-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 36px;
  flex-wrap: wrap;
  gap: 16px;
}
.article-related-head h3 {
  font: 600 clamp(22px, 2.5vw, 28px) / 1.2 var(--display);
  color: var(--white);
  margin: 6px 0 0;
}
:root[data-theme='light'] .article-related-head h3 {
  color: #0f172a;
}
.article-related-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
@media (max-width: 960px) {
  .article-related-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 680px) {
  .article-related-grid {
    grid-template-columns: 1fr;
  }
  .article-post-nav {
    grid-template-columns: 1fr;
  }
  .article-author-card {
    flex-direction: column;
    text-align: center;
  }
}
`;

fs.appendFileSync('assets/css/newsroom.css', articleCss, 'utf8');
console.log('Appended article detail CSS to assets/css/newsroom.css');
