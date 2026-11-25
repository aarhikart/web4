import fs from 'fs';

const indexHtml = fs.readFileSync('index.html', 'utf8');
const sections = [];
const secRegex = /<section[^>]*class=["']([^"']+)["']/gi;
let m;
while ((m = secRegex.exec(indexHtml)) !== null) {
  sections.push(m[1]);
}
console.log('index.html sections:');
sections.forEach(s => console.log(' - ' + s));
