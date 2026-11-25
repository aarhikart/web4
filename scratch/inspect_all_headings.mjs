import fs from 'fs';
import path from 'path';

const cssFiles = [
  'assets/css/main.css',
  'assets/css/about-page.css',
  'assets/css/core-products.css',
  'assets/css/newsroom.css',
  'assets/css/legal-pages.css'
];

for (const file of cssFiles) {
  if (!fs.existsSync(file)) continue;
  const content = fs.readFileSync(file, 'utf8');
  console.log(`\n==================================================`);
  console.log(`FILE: ${file} (${content.length} bytes)`);
  console.log(`==================================================`);

  // Match rules that target h1, h2, h3, or title/heading classes
  // e.g. .hero h1, .about-hero h1, h1, h2, etc.
  const lines = content.split('\n');
  const results = [];
  
  // Let's use regex matching selectors containing h1, h2, title, heading
  const ruleRegex = /([^{}]+)\{([^}]+)\}/g;
  let match;
  while ((match = ruleRegex.exec(content)) !== null) {
    const sel = match[1].trim();
    const body = match[2];
    if (sel.includes('h1') || sel.includes('h2') || sel.includes('title') || sel.includes('heading') || sel.includes('hero')) {
      const fsMatch = body.match(/font-size:\s*([^;]+);/);
      const fontMatch = body.match(/font:\s*([^;]+);/);
      const lhMatch = body.match(/line-height:\s*([^;]+);/);
      if (fsMatch || fontMatch) {
        results.push({
          selector: sel.replace(/\s+/g, ' ').substring(0, 60),
          fontSize: fsMatch ? fsMatch[1].trim() : (fontMatch ? fontMatch[1].trim() : 'N/A'),
          lineHeight: lhMatch ? lhMatch[1].trim() : 'inherited'
        });
      }
    }
  }

  results.forEach(r => {
    // print if it has px or rem or clamp
    console.log(`  ${r.selector.padEnd(50)} -> ${r.fontSize}`);
  });
}
