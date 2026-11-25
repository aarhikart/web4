import fs from 'fs';

const files = [
  'assets/css/main.css',
  'assets/css/about-page.css',
  'assets/css/core-products.css',
  'assets/css/newsroom.css'
];

for (const file of files) {
  const css = fs.readFileSync(file, 'utf8');
  // Match media queries
  const mediaRegex = /@media[^{]+\{([\s\S]+?\}\s*\})/g;
  let mm;
  while ((mm = mediaRegex.exec(css)) !== null) {
    const mediaBlock = mm[0];
    const headingMatches = [...mediaBlock.matchAll(/([^{}]+)\{\s*[^}]*?font(?:-size)?:\s*([^;]+);/g)];
    headingMatches.forEach(hm => {
      const sel = hm[1].trim();
      const val = hm[2].trim();
      if (sel.includes('h1') || sel.includes('h2') || sel.includes('title')) {
        console.log(`${file} in media query [${sel}] -> ${val}`);
      }
    });
  }
}
