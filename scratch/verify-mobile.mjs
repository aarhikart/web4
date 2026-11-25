import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const SHOTS_DIR = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/shots/verify-mobile';
if (!fs.existsSync(SHOTS_DIR)) fs.mkdirSync(SHOTS_DIR, { recursive: true });

const PROFILE = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/chrome-profile-mobile';
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const pages = ['industries.html', 'products.html', 'core-algorithm.html', 'contact.html', 'index.html'];

for (const p of pages) {
  const out = path.join(SHOTS_DIR, `mobile-${p.replace('.html', '.png')}`);
  await execFileAsync(chrome, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--allow-file-access-from-files',
    `--user-data-dir=${PROFILE}`,
    '--window-size=390,844',
    `--screenshot=${out}`,
    `file:///d:/Aarhi_kart/prisma-website-new/${p}`
  ]);
  console.log('Mobile captured', p);
}
