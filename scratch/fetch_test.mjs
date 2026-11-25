import fs from 'fs';

async function fetchPost() {
  const url = 'https://www.prisma.ai/post/when-systems-never-sleep-security-can-t-either';
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    console.log('Status:', res.status);
    const html = await res.text();
    console.log('HTML length:', html.length);
    fs.writeFileSync('scratch/sample_blog.html', html);
  } catch (err) {
    console.error('Fetch error:', err.message);
  }
}

fetchPost();
