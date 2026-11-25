import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const SHOTS = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/shots/all-pages-light';
const PROFILE = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/chrome-profile-all-light';
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

if (!fs.existsSync(SHOTS)) fs.mkdirSync(SHOTS, { recursive: true });

const htmlFiles = fs.readdirSync('.').filter(f => f.endsWith('.html'));

console.log(`Starting Light Mode capture for ${htmlFiles.length} pages...`);

for (const p of htmlFiles) {
  const html = fs.readFileSync(`d:/Aarhi_kart/prisma-website-new/${p}`, 'utf8');
  // Inject script to force light theme immediately in head before any CSS
  const lightHtml = html.replace('<head>', '<head><script>localStorage.setItem("prisma-theme", "light"); document.documentElement.dataset.theme = "light";</script>');
  const tempPath = `d:/Aarhi_kart/prisma-website-new/temp-light-${p}`;
  fs.writeFileSync(tempPath, lightHtml);
  const out = path.join(SHOTS, `${p.replace('.html', '.png')}`);
  try {
    await execFileAsync(chrome, [
      '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
      '--allow-file-access-from-files',
      `--user-data-dir=${PROFILE}`,
      '--window-size=1440,900', `--screenshot=${out}`,
      `file:///${tempPath}`
    ], { timeout: 15000 });
    console.log(`Captured light: ${p.padEnd(25)} (${fs.statSync(out).size} bytes)`);
  } catch (e) {
    console.error(`Failed ${p}:`, e.message);
  } finally {
    if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath);
  }
}
console.log('All light captures complete.');
