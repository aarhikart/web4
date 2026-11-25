import fs from 'fs';

const detailedPosts = JSON.parse(fs.readFileSync('scratch/all_detailed_posts.json', 'utf8'));

for (let i = 0; i < 3; i++) {
  const p = detailedPosts[i];
  console.log(`\n========================================`);
  console.log(`POST #${p.index}: ${p.title}`);
  console.log(`Author: ${p.author} | Date: ${p.date} | Read: ${p.readTime} | Category: ${p.category}`);
  console.log(`Blocks: ${p.blocks.length}`);
  console.log(`Sample blocks:`);
  p.blocks.slice(0, 8).forEach((b, idx) => {
    console.log(`  [${b.type}]: ${b.text ? b.text.substring(0, 100) : (b.items ? b.items.join(' | ').substring(0, 100) : b.src)}`);
  });
}
