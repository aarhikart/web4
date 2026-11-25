import fs from 'fs';

const pages = ['contact.html', 'gryfas.html', 'gryscan.html', 'grysec.html', 'veri5.html', 'jobs.html', 'industries.html'];

for (const p of pages) {
  const content = fs.readFileSync(p, 'utf8');
  const bodyMatch = content.match(/<body[^>]*>/i);
  const mainMatch = content.match(/<main[^>]*>/i);
  console.log(`\n=== ${p} ===`);
  console.log('Body:', bodyMatch ? bodyMatch[0] : 'none');
  console.log('Main:', mainMatch ? mainMatch[0] : 'none');
}
