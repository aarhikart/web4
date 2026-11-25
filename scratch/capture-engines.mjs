import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const SHOTS_DIR = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/shots/core-audit';
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const html = fs.readFileSync('d:/Aarhi_kart/prisma-website-new/core-algorithm.html', 'utf8');
const patched = html.replace('</body>', `<script>
  window.addEventListener('load', () => {
    const el = document.querySelector('#visual-engines');
    if (el) window.scrollTo(0, el.offsetTop - 80);
  });
</script></body>`);

fs.writeFileSync('d:/Aarhi_kart/prisma-website-new/temp-engines.html', patched);

await execFileAsync(chrome, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  '--allow-file-access-from-files',
  '--window-size=1440,1100',
  `--screenshot=${path.join(SHOTS_DIR, 'core-engines-desktop.png')}`,
  'file:///d:/Aarhi_kart/prisma-website-new/temp-engines.html'
]);

await execFileAsync(chrome, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  '--allow-file-access-from-files',
  '--window-size=390,1100',
  `--screenshot=${path.join(SHOTS_DIR, 'core-engines-mobile.png')}`,
  'file:///d:/Aarhi_kart/prisma-website-new/temp-engines.html'
]);

fs.unlinkSync('d:/Aarhi_kart/prisma-website-new/temp-engines.html');
console.log('Engines captured');
