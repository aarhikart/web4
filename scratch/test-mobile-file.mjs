import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const SHOTS = path.resolve('C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/shots/all-pages-mobile');
const PROFILE = path.resolve('C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/chrome-profile-mobile-test');
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

fs.mkdirSync(SHOTS, { recursive: true });
fs.mkdirSync(PROFILE, { recursive: true });

const htmlFiles = fs.readdirSync('.').filter(f => f.endsWith('.html'));

console.log(`Testing mobile capture on ${htmlFiles.length} pages...`);

for (const p of htmlFiles) {
  const out = path.join(SHOTS, `mob-${p.replace('.html', '.png')}`);
  try {
    await execFileAsync(chrome, [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--hide-scrollbars',
      '--allow-file-access-from-files',
      `--user-data-dir=${PROFILE}`,
      '--window-size=390,844',
      `--screenshot=${out}`,
      `file:///d:/Aarhi_kart/prisma-website-new/${p}`
    ], { timeout: 15000 });
    console.log(`Mobile captured: ${p.padEnd(25)} (${fs.statSync(out).size} bytes)`);
  } catch (err) {
    console.error(`Failed ${p}:`, err.message);
  }
}
console.log('Mobile captures complete.');
