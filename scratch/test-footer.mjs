import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const SHOTS_DIR = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/shots/light-audit';
const PROFILE = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/chrome-profile-light-footer';
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const original = fs.readFileSync('d:/Aarhi_kart/prisma-website-new/index.html', 'utf8');
const patched = original.replace(
  '<head>',
  `<head><script>
    localStorage.setItem("prisma-theme", "light"); 
    document.documentElement.dataset.theme = "light";
    window.addEventListener('load', () => {
      window.scrollTo(0, document.body.scrollHeight);
    });
  </script>`
);
const tempPath = `d:/Aarhi_kart/prisma-website-new/temp-footer-test.html`;
fs.writeFileSync(tempPath, patched);

const out = path.join(SHOTS_DIR, `audit-footer-light.png`);
await execFileAsync(chrome, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  '--allow-file-access-from-files',
  `--user-data-dir=${PROFILE}`,
  '--window-size=1440,900',
  `--screenshot=${out}`,
  `file:///${tempPath}`
]);
fs.unlinkSync(tempPath);
console.log('Captured footer test');
