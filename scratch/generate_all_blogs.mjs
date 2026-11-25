import fs from 'fs';
import path from 'path';

const posts = JSON.parse(fs.readFileSync('scratch/all_detailed_posts.json', 'utf8'));

// Function to generate related 3 posts (excluding current post)
function getRelatedPosts(currentIndex) {
  const related = [];
  for (let i = 0; i < posts.length; i++) {
    if (i !== currentIndex) {
      related.push(posts[i]);
      if (related.length === 3) break;
    }
  }
  return related;
}

// Function to format body blocks into clean HTML
function renderBlocks(blocks) {
  let html = '';
  let isLeadSet = false;

  blocks.forEach((b, idx) => {
    if (b.type === 'p') {
      // First paragraph can be an article lead if reasonable length
      if (!isLeadSet && idx === 0 && b.text.length > 20 && b.text.length < 350) {
        html += `\n          <p class="article-lead">${escapeHtml(b.text)}</p>\n`;
        isLeadSet = true;
      } else {
        html += `\n          <p>${escapeHtml(b.text)}</p>\n`;
      }
    } else if (b.type === 'h1' || b.type === 'h2') {
      html += `\n          <h2>${escapeHtml(b.text)}</h2>\n`;
    } else if (b.type === 'h3' || b.type === 'h4' || b.type === 'h5' || b.type === 'h6') {
      html += `\n          <h3>${escapeHtml(b.text)}</h3>\n`;
    } else if (b.type === 'ul') {
      html += `\n          <ul>\n`;
      b.items.forEach(item => {
        html += `            <li>${escapeHtml(item)}</li>\n`;
      });
      html += `          </ul>\n`;
    } else if (b.type === 'ol') {
      html += `\n          <ol>\n`;
      b.items.forEach(item => {
        html += `            <li>${escapeHtml(item)}</li>\n`;
      });
      html += `          </ol>\n`;
    } else if (b.type === 'img') {
      // If src is valid and not already the main hero image
      html += `\n          <figure class="article-inline-media">\n            <img src="${b.src}" alt="${escapeHtml(b.alt || 'Prisma AI Illustration')}" loading="lazy" />\n          </figure>\n`;
    }
  });

  return html;
}

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&amp;/g, '&')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

posts.forEach((post, i) => {
  const prevPost = i > 0 ? posts[i - 1] : posts[posts.length - 1];
  const nextPost = i < posts.length - 1 ? posts[i + 1] : posts[0];
  const relatedPosts = getRelatedPosts(i);

  const articleBodyHtml = renderBlocks(post.blocks);

  const pageHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(post.title)} — Insights &amp; Research | Prisma AI</title>
  <meta name="description" content="${escapeHtml(post.desc || post.title)}" />
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" />
  <link rel="stylesheet" href="assets/css/main.css" />
  <link rel="stylesheet" href="assets/css/animations.css" />
  <link rel="stylesheet" href="assets/css/newsroom.css" />
</head>
<body data-page="blogs">
  <main class="newsroom-page newsroom-article-detail">
    <div id="global-header"></div>

    <!-- ====================================================================
         01 · ARTICLE HERO & METADATA
         ==================================================================== -->
    <article class="article-hero">
      <div class="article-container">
        
        <!-- Breadcrumb & Back Navigation -->
        <div class="article-top-nav">
          <nav class="article-breadcrumbs" aria-label="Breadcrumb">
            <a href="index.html">Home</a>
            <i class="bi bi-chevron-right"></i>
            <a href="blogs.html">Newsroom</a>
            <i class="bi bi-chevron-right"></i>
            <a href="blogs.html">Blogs</a>
            <i class="bi bi-chevron-right"></i>
            <span>${escapeHtml(post.category.replace('&amp;', '&'))}</span>
          </nav>

          <a href="blogs.html" class="article-back-btn">
            <i class="bi bi-arrow-left"></i> All Insights
          </a>
        </div>

        <!-- Article Header -->
        <header class="article-header">
          <div class="article-kicker-row">
            <span class="article-category-chip">${escapeHtml(post.category.replace('&amp;', '&'))}</span>
            <div class="nr-kicker">
              <span>0${post.index}</span>
              <i></i>
              PRISMA AI DEEP DIVE
            </div>
          </div>

          <h1 class="article-title">${escapeHtml(post.title)}</h1>

          <!-- Meta Bar (Author, Date, Read Time, Social Share) -->
          <div class="article-meta-bar">
            <div class="article-author-meta">
              <div class="article-author-avatar">
                <i class="bi bi-cpu-fill"></i>
              </div>
              <div class="article-author-info">
                <span class="article-author-name">${escapeHtml(post.author)} Research Lab</span>
                <div class="article-date-row">
                  <span><i class="bi bi-calendar3"></i> ${escapeHtml(post.date)}</span>
                  <span>•</span>
                  <span><i class="bi bi-clock"></i> ${escapeHtml(post.readTime)}</span>
                </div>
              </div>
            </div>

            <!-- Social Share Buttons -->
            <div class="article-share-group">
              <span class="article-share-label">Share:</span>
              <button type="button" class="article-share-btn share-linkedin" aria-label="Share on LinkedIn" onclick="window.open('https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(window.location.href), '_blank', 'width=600,height=500')">
                <i class="bi bi-linkedin"></i>
              </button>
              <button type="button" class="article-share-btn share-x" aria-label="Share on X" onclick="window.open('https://twitter.com/intent/tweet?url=' + encodeURIComponent(window.location.href) + '&text=' + encodeURIComponent(document.title), '_blank', 'width=600,height=500')">
                <i class="bi bi-twitter-x"></i>
              </button>
              <button type="button" class="article-share-btn share-copy" aria-label="Copy article link" onclick="navigator.clipboard.writeText(window.location.href).then(() => { this.innerHTML = '<i class=\\'bi bi-check2\\'></i>'; setTimeout(() => this.innerHTML = '<i class=\\'bi bi-link-45deg\\'></i>', 2000); })">
                <i class="bi bi-link-45deg"></i>
              </button>
            </div>
          </div>
        </header>

        <!-- Featured Hero Visual -->
        <div class="article-hero-media">
          <img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.title)}" />
        </div>

      </div>
    </article>

    <!-- ====================================================================
         02 · ARTICLE BODY CONTENT
         ==================================================================== -->
    <section class="article-content-section">
      <div class="article-body-wrapper">
        <div class="article-body">
          ${articleBodyHtml}
        </div>

        <!-- Key Takeaways Callout -->
        <div class="article-callout-box">
          <strong>Key Enterprise Takeaway</strong>
          <p>${escapeHtml(post.desc)}</p>
        </div>

        <!-- Author Bio Box -->
        <div class="article-author-card">
          <div class="article-author-card-avatar">
            <i class="bi bi-shield-check"></i>
          </div>
          <div class="article-author-card-body">
            <h4>About Prisma AI Research &amp; Engineering</h4>
            <p>Prisma AI Corporation Pte. Ltd. pioneers proprietary computer vision, visual cognitive AI, and behavioral surveillance platforms. Our patented algorithm suite delivers trusted, real-time visual decision intelligence across aviation, banking, smart transportation, and homeland security worldwide.</p>
          </div>
        </div>

        <!-- Post Navigation (Prev / Next) -->
        <nav class="article-post-nav" aria-label="Post navigation">
          <a href="${prevPost.fileName}" class="article-nav-card prev">
            <span class="article-nav-direction"><i class="bi bi-arrow-left"></i> Previous Deep Dive</span>
            <span class="article-nav-title">${escapeHtml(prevPost.title)}</span>
          </a>
          <a href="${nextPost.fileName}" class="article-nav-card next">
            <span class="article-nav-direction">Next Deep Dive <i class="bi bi-arrow-right"></i></span>
            <span class="article-nav-title">${escapeHtml(nextPost.title)}</span>
          </a>
        </nav>

      </div>
    </section>

    <!-- ====================================================================
         03 · RELATED INSIGHTS DIRECTORY
         ==================================================================== -->
    <section class="article-related-section">
      <div class="article-related-inner">
        <div class="article-related-head">
          <div>
            <div class="nr-kicker">
              <span>EXPLORE MORE</span>
              <i></i>
              RELATED DEEP DIVES
            </div>
            <h3>Continue Exploring Visual AI</h3>
          </div>
          <a href="blogs.html" class="nr-hub-nav a" style="padding: 8px 18px; border-radius: 999px; border: 1px solid var(--line); font: 500 11.5px var(--mono); text-decoration: none; color: var(--slate-light);">
            View All 16 Insights →
          </a>
        </div>

        <div class="article-related-grid">
          ${relatedPosts.map(rp => `
          <article class="nr-card">
            <a class="nr-card-visual" href="${rp.fileName}">
              <img src="${escapeHtml(rp.image)}" alt="${escapeHtml(rp.title)}" loading="lazy" />
              <span class="nr-card-idx">0${rp.index}</span>
              <span class="nr-card-source">${escapeHtml(rp.date)}</span>
            </a>
            <div class="nr-card-body">
              <div class="nr-card-meta">
                <span class="nr-card-category">${escapeHtml(rp.category.replace('&amp;', '&'))}</span>
                <span>${escapeHtml(rp.readTime)}</span>
              </div>
              <h4 style="font: 500 17px/1.35 var(--display); color: var(--white); margin: 6px 0 10px;">${escapeHtml(rp.title)}</h4>
              <p style="font-size: 13.5px; line-height: 1.6; color: var(--slate); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; margin-bottom: 14px;">${escapeHtml(rp.desc)}</p>
              <a class="nr-card-link" href="${rp.fileName}">
                <span>Read article</span>
                <i>→</i>
              </a>
            </div>
          </article>`).join('\n')}
        </div>
      </div>
    </section>

    <div id="global-footer"></div>
  </main>

  <!-- Core Scripts -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script src="assets/js/components.js"></script>
  <script src="assets/js/main.js"></script>
</body>
</html>`;

  fs.writeFileSync(post.fileName, pageHtml, 'utf8');
  console.log(`Generated ${post.fileName} (${pageHtml.length} bytes)`);
});

console.log('Successfully generated all 16 detailed blog pages!');
