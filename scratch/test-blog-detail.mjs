import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const SHOTS_DIR = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/shots/blog-tests';
if (!fs.existsSync(SHOTS_DIR)) fs.mkdirSync(SHOTS_DIR, { recursive: true });

const PROFILE = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/chrome-profile-blog-tests';
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const tests = [
  {
    name: 'blog-detail-dark',
    file: 'blog-when-systems-never-sleep-security-can-t-either.html',
    theme: 'dark',
    size: '1440,900'
  },
  {
    name: 'blog-detail-light',
    file: 'blog-when-systems-never-sleep-security-can-t-either.html',
    theme: 'light',
    size: '1440,900'
  },
  {
    name: 'blog-detail-mobile',
    file: 'blog-when-systems-never-sleep-security-can-t-either.html',
    theme: 'dark',
    size: '390,844'
  },
  {
    name: 'blogs-listing-headings',
    file: 'blogs.html',
    theme: 'dark',
    size: '1440,900'
  },
  {
    name: 'index-headings',
    file: 'index.html',
    theme: 'dark',
    size: '1440,900'
  }
];

for (const t of tests) {
  const original = fs.readFileSync(`d:/Aarhi_kart/prisma-website-new/${t.file}`, 'utf8');
  const patched = original.replace(
    '<head>',
    `<head><script>localStorage.setItem("prisma-theme", "${t.theme}"); document.documentElement.dataset.theme = "${t.theme}";</script>`
  );
  const tempPath = `d:/Aarhi_kart/prisma-website-new/temp-${t.name}.html`;
  fs.writeFileSync(tempPath, patched);

  const out = path.join(SHOTS_DIR, `${t.name}.png`);
  await execFileAsync(chrome, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--allow-file-access-from-files',
    `--user-data-dir=${PROFILE}`,
    `--window-size=${t.size}`,
    `--screenshot=${out}`,
    `file:///${tempPath}`
  ]);
  console.log(`Captured ${t.name}: ${out} (${fs.statSync(out).size} bytes)`);
  fs.unlinkSync(tempPath);
}

console.log('All test captures complete.');
