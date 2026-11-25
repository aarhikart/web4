import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const SHOTS_DIR = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/shots/light-audit';
if (!fs.existsSync(SHOTS_DIR)) fs.mkdirSync(SHOTS_DIR, { recursive: true });

const PROFILE = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/chrome-profile-light-audit';
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const pages = [
  'index.html',
  'core-algorithm.html',
  'products.html',
  'about.html',
  'jobs.html',
  'contact.html',
  'articles.html',
  'legal.html'
];

for (const p of pages) {
  const original = fs.readFileSync(`d:/Aarhi_kart/prisma-website-new/${p}`, 'utf8');
  const patched = original.replace(
    '<head>',
    `<head><script>localStorage.setItem("prisma-theme", "light"); document.documentElement.dataset.theme = "light";</script>`
  );
  const tempPath = `d:/Aarhi_kart/prisma-website-new/temp-audit-${p}`;
  fs.writeFileSync(tempPath, patched);

  const out = path.join(SHOTS_DIR, `audit-${p.replace('.html', '.png')}`);
  await execFileAsync(chrome, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--allow-file-access-from-files',
    `--user-data-dir=${PROFILE}`,
    '--window-size=1440,1000',
    `--screenshot=${out}`,
    `file:///${tempPath}`
  ]);
  console.log(`Captured ${p}: ${out}`);
  fs.unlinkSync(tempPath);
}
