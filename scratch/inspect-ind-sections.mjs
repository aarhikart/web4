import fs from 'fs';

const industriesHtml = fs.readFileSync('industries.html', 'utf8');

console.log('=== INDUSTRIES HTML SNIPPETS ===');
const sections = industriesHtml.match(/<section[^>]*>[\s\S]*?<\/section>/g) || [];
sections.forEach((sec, i) => {
  console.log(`Section ${i+1}: ${sec.substring(0, 200)}...\n`);
});
