import fs from 'fs';

const htmlFiles = fs.readdirSync('.').filter(f => f.endsWith('.html'));

console.log('--- HTML PAGES & THEIR CSS STYLESHEETS ---');
for (const f of htmlFiles) {
  const content = fs.readFileSync(f, 'utf8');
  const cssLinks = [];
  const cssRegex = /<link[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+)["']/gi;
  let m;
  while ((m = cssRegex.exec(content)) !== null) {
    if (m[1].includes('assets/css/')) {
      cssLinks.push(m[1].replace('assets/css/', ''));
    }
  }
  const bodyMatch = content.match(/<body[^>]*data-page=["']([^"']+)["']/i);
  const dataPage = bodyMatch ? bodyMatch[1] : 'NONE';
  console.log(f.padEnd(25), `data-page: ${dataPage.padEnd(16)}`, 'CSS:', cssLinks.join(', '));
}
