import fs from 'fs';

const html = fs.readFileSync('blogs.html', 'utf8');

// Find all article cards
const regex = /<article class="nr-card"[\s\S]*?<\/article>/g;
const matches = [...html.matchAll(regex)];

console.log('Total blog cards matched:', matches.length);

const posts = [];
matches.forEach((card, idx) => {
  const cardHtml = card[0];
  const urlMatch = cardHtml.match(/href="(https:\/\/www\.prisma\.ai\/post\/[^"]+)"/);
  const titleMatch = cardHtml.match(/<h2>([^<]+)<\/h2>/);
  const categoryMatch = cardHtml.match(/<span class="nr-card-category">([^<]+)<\/span>/);
  const readTimeMatch = cardHtml.match(/<span>(\d+\s*MIN\s*READ)<\/span>/i);
  const dateMatch = cardHtml.match(/<span class="nr-card-source">([^<]+)<\/span>/);
  const descMatch = cardHtml.match(/<p>([^<]+)<\/p>/);
  const imgMatch = cardHtml.match(/<img src="([^"]+)"/);

  posts.push({
    index: idx + 1,
    url: urlMatch ? urlMatch[1] : null,
    slug: urlMatch ? urlMatch[1].replace('https://www.prisma.ai/post/', '') : `blog-post-${idx+1}`,
    title: titleMatch ? titleMatch[1].trim() : '',
    category: categoryMatch ? categoryMatch[1].trim() : '',
    readTime: readTimeMatch ? readTimeMatch[1].trim() : '5 MIN READ',
    date: dateMatch ? dateMatch[1].trim() : '',
    desc: descMatch ? descMatch[1].trim() : '',
    img: imgMatch ? imgMatch[1].trim() : ''
  });
});

console.log(JSON.stringify(posts, null, 2));
fs.writeFileSync('scratch/blog_list.json', JSON.stringify(posts, null, 2));
