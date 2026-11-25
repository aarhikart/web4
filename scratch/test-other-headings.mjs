import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const SHOTS_DIR = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/shots/blog-tests';
const PROFILE = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/chrome-profile-blog-tests';
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const checkPages = ['contact.html', 'jobs.html', 'products.html', 'about.html'];

for (const p of checkPages) {
  const out = path.join(SHOTS_DIR, `${p.replace('.html', '-title.png')}`);
  await execFileAsync(chrome, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--allow-file-access-from-files',
    `--user-data-dir=${PROFILE}`,
    '--window-size=1440,900',
    `--screenshot=${out}`,
    `file:///d:/Aarhi_kart/prisma-website-new/${p}`
  ]);
  console.log(`Captured ${p}: ${out}`);
}
