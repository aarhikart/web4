import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const SHOTS = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/shots';
const PROFILE = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/chrome-profile-legal-footer';
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const out = path.join(SHOTS, 'footer-check.png');

await execFileAsync(chrome, [
  '--headless=new',
  '--disable-gpu',
  '--no-sandbox',
  '--hide-scrollbars',
  '--allow-file-access-from-files',
  `--user-data-dir=${PROFILE}`,
  '--window-size=1440,900',
  `--screenshot=${out}`,
  'file:///d:/Aarhi_kart/prisma-website-new/index.html#footer'
], { timeout: 15000 });

console.log('Footer screenshot captured:', fs.statSync(out).size, 'bytes');
