import fs from 'fs';

let html = fs.readFileSync('blogs.html', 'utf8');

const blogList = JSON.parse(fs.readFileSync('scratch/blog_list.json', 'utf8'));

let replacedCount = 0;
blogList.forEach(post => {
  const targetUrl = post.url;
  const localTarget = `blog-${post.slug}.html`;

  // Replace target="_blank" rel="noreferrer" with standard link when pointing locally
  // e.g. href="https://www.prisma.ai/post/..." target="_blank" rel="noreferrer"
  const regex1 = new RegExp(`href="${targetUrl}"\\s+target="_blank"\\s+rel="noreferrer"`, 'g');
  const count1 = (html.match(regex1) || []).length;
  html = html.replace(regex1, `href="${localTarget}"`);

  const regex2 = new RegExp(`href="${targetUrl}"`, 'g');
  const count2 = (html.match(regex2) || []).length;
  html = html.replace(regex2, `href="${localTarget}"`);

  replacedCount += (count1 + count2);
  console.log(`Replaced ${count1 + count2} occurrences of ${post.slug} with ${localTarget}`);
});

console.log(`Total link replacements in blogs.html: ${replacedCount}`);
fs.writeFileSync('blogs.html', html, 'utf8');
