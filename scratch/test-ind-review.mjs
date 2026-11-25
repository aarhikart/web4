import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const SHOTS_DIR = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/shots/industries-review';
if (!fs.existsSync(SHOTS_DIR)) fs.mkdirSync(SHOTS_DIR, { recursive: true });

const PROFILE = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/chrome-profile-ind';
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

for (const theme of ['dark', 'light']) {
  const original = fs.readFileSync('d:/Aarhi_kart/prisma-website-new/industries.html', 'utf8');
  const patched = original.replace(
    '<head>',
    `<head><script>localStorage.setItem("prisma-theme", "${theme}"); document.documentElement.dataset.theme = "${theme}";</script>`
  );
  const tempPath = `d:/Aarhi_kart/prisma-website-new/temp-ind-${theme}.html`;
  fs.writeFileSync(tempPath, patched);

  const out = path.join(SHOTS_DIR, `industries-${theme}.png`);
  await execFileAsync(chrome, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--allow-file-access-from-files',
    `--user-data-dir=${PROFILE}`,
    '--window-size=1440,1100',
    `--screenshot=${out}`,
    `file:///${tempPath}`
  ]);
  console.log(`Captured industries-${theme}: ${out}`);
  fs.unlinkSync(tempPath);
}
