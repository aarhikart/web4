import fs from 'fs';

const contactHtml = fs.readFileSync('contact.html', 'utf8');

console.log('=== CONTACT HTML SNIPPETS ===');
const sections = contactHtml.match(/<section[^>]*>[\s\S]*?<\/section>/g) || [];
sections.forEach((sec, i) => {
  console.log(`Section ${i+1}: ${sec.substring(0, 200)}...\n`);
});
