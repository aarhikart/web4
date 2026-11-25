import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const SHOTS_DIR = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/shots/core-audit';
if (!fs.existsSync(SHOTS_DIR)) fs.mkdirSync(SHOTS_DIR, { recursive: true });

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

await execFileAsync(chrome, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  '--allow-file-access-from-files',
  '--window-size=1440,3200',
  `--screenshot=${path.join(SHOTS_DIR, 'core-audit-desktop.png')}`,
  'file:///d:/Aarhi_kart/prisma-website-new/core-algorithm.html'
]);

await execFileAsync(chrome, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  '--allow-file-access-from-files',
  '--window-size=390,3200',
  `--screenshot=${path.join(SHOTS_DIR, 'core-audit-mobile.png')}`,
  'file:///d:/Aarhi_kart/prisma-website-new/core-algorithm.html'
]);

console.log('Core audit screenshots captured');
