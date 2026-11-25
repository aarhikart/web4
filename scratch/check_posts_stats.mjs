import fs from 'fs';

const posts = JSON.parse(fs.readFileSync('scratch/all_detailed_posts.json', 'utf8'));

posts.forEach((p, idx) => {
  const headings = p.blocks.filter(b => b.type.startsWith('h'));
  const paragraphs = p.blocks.filter(b => b.type === 'p');
  const lists = p.blocks.filter(b => b.type === 'ul' || b.type === 'ol');
  const images = p.blocks.filter(b => b.type === 'img');
  console.log(`[#${idx+1}] ${p.slug}: ${p.blocks.length} blocks (H: ${headings.length}, P: ${paragraphs.length}, Lists: ${lists.length}, Img: ${images.length})`);
});
