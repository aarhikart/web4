import fs from 'fs';
import path from 'path';

const blogList = JSON.parse(fs.readFileSync('scratch/blog_list.json', 'utf8'));

if (!fs.existsSync('scratch/blogs_raw')) {
  fs.mkdirSync('scratch/blogs_raw', { recursive: true });
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function downloadAll() {
  for (let i = 0; i < blogList.length; i++) {
    const post = blogList[i];
    const filePath = path.join('scratch/blogs_raw', `${post.slug}.html`);
    if (fs.existsSync(filePath)) {
      console.log(`[${i+1}/${blogList.length}] Already exists: ${post.slug}`);
      continue;
    }

    console.log(`[${i+1}/${blogList.length}] Fetching ${post.url}...`);
    try {
      const res = await fetch(post.url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      });
      if (!res.ok) {
        console.error(`Failed ${post.url} with status ${res.status}`);
        continue;
      }
      const html = await res.text();
      fs.writeFileSync(filePath, html);
      console.log(`Saved ${post.slug}.html (${html.length} bytes)`);
    } catch (err) {
      console.error(`Error fetching ${post.url}:`, err.message);
    }
    await sleep(400); // small polite delay
  }
  console.log('Finished downloading all blog posts!');
}

downloadAll();
