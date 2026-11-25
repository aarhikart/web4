import fs from 'fs';

const jobsHtml = fs.readFileSync('jobs.html', 'utf8');

console.log('=== JOBS HTML SNIPPETS ===');
const sections = jobsHtml.match(/<section[^>]*>[\s\S]*?<\/section>/g) || [];
sections.forEach((sec, i) => {
  console.log(`Section ${i+1}: ${sec.substring(0, 200)}...\n`);
});
