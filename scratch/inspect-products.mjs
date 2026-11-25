import fs from 'fs';

const pages = ['gryscan.html', 'grysec.html', 'veri5.html'];

for (const p of pages) {
  const content = fs.readFileSync(p, 'utf8');
  console.log(`\n=== ${p} ===`);
  const classes = new Set();
  const classRegex = /class=["']([^"']+)["']/g;
  let m;
  while ((m = classRegex.exec(content)) !== null) {
    m[1].split(/\s+/).forEach(c => c && classes.add(c));
  }
  console.log(`Total classes: ${classes.size}`);
  console.log('Sample classes:', Array.from(classes).slice(0, 20).join(', '));
}
