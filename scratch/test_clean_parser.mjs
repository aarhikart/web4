import fs from 'fs';

const html = fs.readFileSync('scratch/sample_post_description.html', 'utf8');

// Function to clean and extract article HTML
function extractArticleHTML(rawHtml) {
  // We want to find top-level block elements inricos content viewer:
  // Usually inside data-breakout="normal" or divs with data-ricos-paragraph, data-ricos-heading, etc.
  // Or simply regex matching the blocks
  
  // Let's inspect all blocks by matching <div data-breakout="normal">([\s\S]*?)<\/div>\s*<div type=
  const blocks = [];
  const regex = /<div data-breakout="[^"]*">([\s\S]*?)<\/div>\s*<div type="([^"]+)"/g;
  let match;
  while ((match = regex.exec(rawHtml)) !== null) {
    const blockContent = match[1];
    const blockType = match[2];
    blocks.push({ type: blockType, html: blockContent });
  }

  return blocks;
}

const blocks = extractArticleHTML(html);
console.log('Total extracted blocks:', blocks.length);
blocks.forEach((b, i) => {
  if (i < 10) {
    console.log(`Block ${i} [${b.type}]:`, b.html.substring(0, 150));
  }
});
