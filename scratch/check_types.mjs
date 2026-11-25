import fs from 'fs';
import path from 'path';

const blogList = JSON.parse(fs.readFileSync('scratch/blog_list.json', 'utf8'));

const allTypes = new Set();

for (const post of blogList) {
  const filePath = path.join('scratch/blogs_raw', `${post.slug}.html`);
  if (!fs.existsSync(filePath)) continue;
  const html = fs.readFileSync(filePath, 'utf8');

  const regex = /<div data-breakout="[^"]*">([\s\S]*?)<\/div>\s*<div type="([^"]+)"/g;
  let m;
  while ((m = regex.exec(html)) !== null) {
    allTypes.add(m[2]);
  }
}

console.log('All block types across 16 posts:', Array.from(allTypes));
