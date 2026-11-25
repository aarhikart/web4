import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const SHOTS = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/shots/all-pages-light';
const PROFILE = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/chrome-profile-all-light';
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const checkPages = ['contact.html', 'jobs.html', 'industries.html', 'gryfas.html', 'gryscan.html', 'grysec.html', 'veri5.html'];

for (const p of checkPages) {
  const html = fs.readFileSync(`d:/Aarhi_kart/prisma-website-new/${p}`, 'utf8');
  const lightHtml = html.replace('<head>', '<head><script>localStorage.setItem("prisma-theme", "light"); document.documentElement.dataset.theme = "light";</script>');
  const tempPath = `d:/Aarhi_kart/prisma-website-new/temp-light-${p}`;
  fs.writeFileSync(tempPath, lightHtml);
  const out = path.join(SHOTS, `${p.replace('.html', '.png')}`);
  await execFileAsync(chrome, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--allow-file-access-from-files',
    `--user-data-dir=${PROFILE}`,
    '--window-size=1440,900', `--screenshot=${out}`,
    `file:///${tempPath}`
  ]);
  console.log(`Captured updated light: ${p} (${fs.statSync(out).size} bytes)`);
  fs.unlinkSync(tempPath);
}
console.log('Updated captures complete.');
