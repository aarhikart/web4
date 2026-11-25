import fs from 'fs';

const html = fs.readFileSync('scratch/sample_blog.html', 'utf8');

console.log('Title match:', html.match(/<title>([^<]+)<\/title>/)?.[1]);

// Let's find occurrences of post content or article text
let idx = 0;
let count = 0;
while ((idx = html.indexOf('When Systems Never Sleep', idx)) !== -1) {
  count++;
  console.log(`\n--- Match ${count} at ${idx} ---`);
  console.log(html.substring(Math.max(0, idx - 100), Math.min(html.length, idx + 200)));
  idx += 100;
  if (count >= 5) break;
}
