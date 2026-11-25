import fs from 'fs';
import path from 'path';

const ROOT = 'd:/Aarhi_kart/prisma-website-new';
const htmlFiles = fs.readdirSync(ROOT).filter(f => f.endsWith('.html'));

console.log('Auditing local assets and file references in all HTML files...');

let missingCount = 0;
for (const p of htmlFiles) {
  const content = fs.readFileSync(path.join(ROOT, p), 'utf8');
  
  // Find all src="..." and href="..."
  const assetRegex = /(?:src|href)=["']([^"'#:]+)["']/gi;
  let m;
  while ((m = assetRegex.exec(content)) !== null) {
    const assetPath = m[1];
    // skip external, mailto, tel, http
    if (assetPath.startsWith('http') || assetPath.startsWith('mailto:') || assetPath.startsWith('tel:') || assetPath.startsWith('data:')) {
      continue;
    }
    const fullPath = path.join(ROOT, assetPath);
    if (!fs.existsSync(fullPath)) {
      console.error(`[MISSING ASSET] In ${p}: ${assetPath}`);
      missingCount++;
    }
  }
}

console.log(`Asset audit finished. Total missing local files: ${missingCount}`);
