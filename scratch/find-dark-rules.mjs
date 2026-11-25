import fs from 'fs';

const mainCss = fs.readFileSync('assets/css/main.css', 'utf8');

const targets = ['.contact-page', '.product-detail', '.jobs-page', '.industries-page'];

for (const t of targets) {
  let idx = 0;
  console.log(`\n=== RULES FOR ${t} ===`);
  while ((idx = mainCss.indexOf(t, idx)) !== null && idx !== -1) {
    const end = mainCss.indexOf('}', idx);
    console.log(mainCss.substring(idx, Math.min(idx + 300, end + 1)));
    idx = end + 1;
    if (idx >= mainCss.length) break;
  }
}
