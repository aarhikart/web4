import fs from 'fs';

const html = fs.readFileSync('scratch/sample_post_description.html', 'utf8');

// In Wix blog post description, paragraphs are <p ...>, headings are <h2 ...>, <h3 ...>, <h4 ...>, lists are <ul ...> or <ol ...>, blockquotes are <blockquote ...>, images are in <img ...>
// Let's inspect all <p>, <h[1-6]>, <ul>, <ol>, <blockquote> tags and their text
const tagRegex = /<(p|h1|h2|h3|h4|h5|h6|ul|ol|blockquote|figure)[^>]*>([\s\S]*?)<\/\1>/gi;
const elements = [];
let m;
while ((m = tagRegex.exec(html)) !== null) {
  const tag = m[1].toLowerCase();
  const rawContent = m[2];
  // clean inner tags to get plain text or clean html
  const text = rawContent.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  if (text.length > 0) {
    elements.push({ tag, text });
  }
}

console.log('Found structured elements:', elements.length);
console.log('First 15 elements:');
console.log(elements.slice(0, 15));
