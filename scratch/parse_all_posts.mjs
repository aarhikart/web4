import fs from 'fs';
import path from 'path';

const blogList = JSON.parse(fs.readFileSync('scratch/blog_list.json', 'utf8'));

// Helper to clean HTML text
function cleanText(str) {
  if (!str) return '';
  return str.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}

const detailedPosts = [];

for (const post of blogList) {
  const filePath = path.join('scratch/blogs_raw', `${post.slug}.html`);
  if (!fs.existsSync(filePath)) {
    console.warn(`File missing for ${post.slug}`);
    continue;
  }
  const html = fs.readFileSync(filePath, 'utf8');

  // 1. Title
  let title = post.title;
  const titleMatch = html.match(/data-hook="post-title"[^>]*><h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (titleMatch) {
    title = cleanText(titleMatch[1]);
    // remove trailing dash or hyphen if any
    if (title.endsWith('-')) title = title.substring(0, title.length - 1).trim();
  }

  // 2. Author & Date & Read Time
  let author = 'Prisma AI';
  const authorMatch = html.match(/data-hook="user-name">([^<]+)<\/span>/i);
  if (authorMatch) author = cleanText(authorMatch[1]);

  let datePublished = post.date;
  const dateMatch = html.match(/data-hook="time-ago">([^<]+)<\/span>/i);
  if (dateMatch) datePublished = cleanText(dateMatch[1]);

  let timeToRead = post.readTime;
  const readMatch = html.match(/data-hook="time-to-read">([^<]+)<\/span>/i);
  if (readMatch) timeToRead = cleanText(readMatch[1]);

  // 3. Post Description / Body Blocks
  const descStart = html.indexOf('data-hook="post-description"');
  let bodyBlocks = [];
  if (descStart !== -1) {
    const descEnd = html.indexOf('</section>', descStart);
    const sectionHtml = html.substring(descStart, descEnd !== -1 ? descEnd : descStart + 80000);

    // Extract blocks
    const regex = /<div data-breakout="[^"]*">([\s\S]*?)<\/div>\s*<div type="([^"]+)"/g;
    let bm;
    while ((bm = regex.exec(sectionHtml)) !== null) {
      const rawContent = bm[1];
      const type = bm[2];

      if (type === 'empty-line') continue;

      if (type === 'paragraph') {
        const text = cleanText(rawContent);
        if (!text) continue;
        // Check if paragraph is actually an image or styled
        bodyBlocks.push({ type: 'p', text, raw: rawContent });
      } else if (type === 'heading') {
        // Find whether h1, h2, h3, h4
        const hMatch = rawContent.match(/<(h[1-6])[^>]*>([\s\S]*?)<\/\1>/i);
        const hTag = hMatch ? hMatch[1].toLowerCase() : 'h2';
        const hText = cleanText(rawContent);
        if (hText) {
          bodyBlocks.push({ type: hTag, text: hText });
        }
      } else if (type === 'bulleted_list') {
        // extract all <li> items
        const liMatches = [...rawContent.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)];
        const items = liMatches.map(li => cleanText(li[1])).filter(t => t.length > 0);
        if (items.length > 0) {
          bodyBlocks.push({ type: 'ul', items });
        }
      } else if (type === 'ordered_list') {
        const liMatches = [...rawContent.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)];
        const items = liMatches.map(li => cleanText(li[1])).filter(t => t.length > 0);
        if (items.length > 0) {
          bodyBlocks.push({ type: 'ol', items });
        }
      } else if (type === 'image') {
        // check image src
        const imgMatch = rawContent.match(/<img[^>]+src="([^"]+)"/i);
        const altMatch = rawContent.match(/alt="([^"]*)"/i);
        if (imgMatch) {
          bodyBlocks.push({ type: 'img', src: imgMatch[1], alt: altMatch ? altMatch[1] : '' });
        }
      }
    }
  }

  detailedPosts.push({
    index: post.index,
    slug: post.slug,
    fileName: `blog-${post.slug}.html`,
    title,
    author,
    date: datePublished,
    readTime: timeToRead,
    category: post.category,
    image: post.img,
    desc: post.desc,
    blocksCount: bodyBlocks.length,
    blocks: bodyBlocks
  });
}

console.log(`Parsed ${detailedPosts.length} posts.`);
detailedPosts.forEach(p => {
  console.log(`[#${p.index}] ${p.fileName} (${p.blocksCount} blocks) -> "${p.title}"`);
});

fs.writeFileSync('scratch/all_detailed_posts.json', JSON.stringify(detailedPosts, null, 2));
