import fs from 'fs';

const pages = [
  'contact.html',
  'jobs.html',
  'industries.html',
  'gryfas.html',
  'legal.html'
];

for (const p of pages) {
  const content = fs.readFileSync(p, 'utf8');
  console.log(`\n=================== ${p} ===================`);
  // Find all class names used in this file
  const classes = new Set();
  const classRegex = /class=["']([^"']+)["']/g;
  let m;
  while ((m = classRegex.exec(content)) !== null) {
    m[1].split(/\s+/).forEach(c => c && classes.add(c));
  }
  console.log(`Total unique classes: ${classes.size}`);
  console.log('Sample classes:', Array.from(classes).slice(0, 30).join(', '));
}
