import fs from 'fs';

const html = fs.readFileSync('scratch/blogs_raw/when-systems-never-sleep-security-can-t-either.html', 'utf8');

const regex = /<div data-breakout="[^"]*">([\s\S]*?)<\/div>\s*<div type="([^"]+)"/g;
let m;
while ((m = regex.exec(html)) !== null) {
  const type = m[2];
  if (type === 'bulleted_list' || type === 'ordered_list' || type === 'image') {
    console.log(`\n=== TYPE: ${type} ===`);
    console.log(m[1].substring(0, 400));
  }
}
