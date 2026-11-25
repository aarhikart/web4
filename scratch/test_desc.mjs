import fs from 'fs';

const html = fs.readFileSync('scratch/blogs_raw/when-systems-never-sleep-security-can-t-either.html', 'utf8');

const descStart = html.indexOf('data-hook="post-description"');
const descEnd = html.indexOf('</section>', descStart);

console.log('descStart:', descStart, 'descEnd:', descEnd);
const section = html.substring(descStart, descEnd + 10);
console.log('Section length:', section.length);

// Let's write this section out to scratch/sample_post_description.html
fs.writeFileSync('scratch/sample_post_description.html', section);
