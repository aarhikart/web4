import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const SHOTS_DIR = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/shots/verify-fixes';
if (!fs.existsSync(SHOTS_DIR)) fs.mkdirSync(SHOTS_DIR, { recursive: true });

const PROFILE = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/chrome-profile-verify';
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const pages = ['contact.html', 'jobs.html', 'products.html', 'industries.html'];

for (const p of pages) {
  const original = fs.readFileSync(`d:/Aarhi_kart/prisma-website-new/${p}`, 'utf8');
  const patched = original.replace(
    '<head>',
    `<head><script>localStorage.setItem("prisma-theme", "light"); document.documentElement.dataset.theme = "light";</script>`
  );
  const tempPath = `d:/Aarhi_kart/prisma-website-new/temp-verify-${p}`;
  fs.writeFileSync(tempPath, patched);

  const out = path.join(SHOTS_DIR, `verify-${p.replace('.html', '.png')}`);
  await execFileAsync(chrome, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--allow-file-access-from-files',
    `--user-data-dir=${PROFILE}`,
    '--window-size=1440,1000',
    `--screenshot=${out}`,
    `file:///${tempPath}`
  ]);
  fs.unlinkSync(tempPath);
  console.log('Verified', p);
}
