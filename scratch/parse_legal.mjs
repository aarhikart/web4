import fs from 'fs';

const data = JSON.parse(fs.readFileSync('scratch/raw_legal_pages.json', 'utf8'));

function decodeHtml(html) {
  return html
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lsquo;/g, '‘')
    .replace(/&rsquo;/g, '’')
    .replace(/&ldquo;/g, '“')
    .replace(/&rdquo;/g, '”')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#8209;/g, '-');
}

const extracted = {};

for (const key of Object.keys(data)) {
  const html = data[key];
  
  // Find all rich text elements or paragraphs and lists
  // Wix rich text containers usually have data-testid="richTextElement"
  const richMatches = [];
  const richRegex = /<div[^>]*data-testid="richTextElement"[^>]*>([\s\S]*?)<\/div>/gi;
  let m;
  while ((m = richRegex.exec(html)) !== null) {
    const content = m[1];
    // Check if it's not header or footer (e.g. copyright or menu)
    if (content.includes('All rights reserved') || content.includes('Singapore 408564') || content.includes('DISCOVER PRISMA')) {
      continue;
    }
    richMatches.push(content);
  }

  extracted[key] = richMatches.map(block => {
    // Extract paragraphs, list items, headings
    const items = [];
    const itemRegex = /<(p|h1|h2|h3|h4|h5|h6|li|ul|ol)[^>]*>([\s\S]*?)<\/\1>/gi;
    let im;
    while ((im = itemRegex.exec(block)) !== null) {
      const tag = im[1].toLowerCase();
      const rawText = im[2];
      const text = decodeHtml(rawText.replace(/<[^>]+>/g, '')).trim();
      if (text) {
        items.push({ tag, text, rawHtml: decodeHtml(rawText) });
      }
    }
    return items;
  }).flat();
  
  console.log(`Page ${key}: extracted ${extracted[key].length} content items`);
}

fs.writeFileSync('scratch/extracted_legal_content.json', JSON.stringify(extracted, null, 2));
