import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const SHOTS_DIR = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/shots/section04';
if (!fs.existsSync(SHOTS_DIR)) fs.mkdirSync(SHOTS_DIR, { recursive: true });

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const html = fs.readFileSync('d:/Aarhi_kart/prisma-website-new/index.html', 'utf8');
const patched = html.replace('</body>', `<script>
  window.addEventListener('load', () => {
    const el = document.querySelector('.process-section');
    if (el) window.scrollTo(0, el.offsetTop - 50);
  });
</script></body>`);

fs.writeFileSync('d:/Aarhi_kart/prisma-website-new/temp-sec4.html', patched);

// Mobile
await execFileAsync(chrome, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  '--allow-file-access-from-files',
  '--window-size=390,950',
  `--screenshot=${path.join(SHOTS_DIR, 'sec4-mobile.png')}`,
  'file:///d:/Aarhi_kart/prisma-website-new/temp-sec4.html'
]);

// Tablet
await execFileAsync(chrome, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  '--allow-file-access-from-files',
  '--window-size=768,950',
  `--screenshot=${path.join(SHOTS_DIR, 'sec4-tablet.png')}`,
  'file:///d:/Aarhi_kart/prisma-website-new/temp-sec4.html'
]);

fs.unlinkSync('d:/Aarhi_kart/prisma-website-new/temp-sec4.html');
console.log('Section 04 captured');
