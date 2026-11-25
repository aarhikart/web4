import fs from 'fs';

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));

const localLinks = new Set(files);
const referencedLinks = [];

for (const f of files) {
  const content = fs.readFileSync(f, 'utf8');
  const hrefRegex = /href=["']([^"'#:]+\.html)(?:#[^"']*)?["']/gi;
  let m;
  while ((m = hrefRegex.exec(content)) !== null) {
    referencedLinks.push({ from: f, target: m[1] });
  }
}

// Check components.js links as well
const comp = fs.readFileSync('assets/js/components.js', 'utf8');
const compRegex = /href=["']([^"'#:]+\.html)(?:#[^"']*)?["']/gi;
let cm;
while ((cm = compRegex.exec(comp)) !== null) {
  referencedLinks.push({ from: 'components.js', target: cm[1] });
}

let broken = 0;
for (const item of referencedLinks) {
  if (!localLinks.has(item.target)) {
    console.error(`Broken link from ${item.from} -> ${item.target}`);
    broken++;
  }
}

console.log(`Checked ${referencedLinks.length} HTML references across all pages and global components.`);
console.log(`Broken links found: ${broken}`);
