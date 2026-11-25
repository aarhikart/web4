import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const SHOTS_DIR = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/shots/core-redesign';
if (!fs.existsSync(SHOTS_DIR)) fs.mkdirSync(SHOTS_DIR, { recursive: true });

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

// Desktop Dark
await execFileAsync(chrome, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  '--allow-file-access-from-files',
  '--window-size=1440,3400',
  `--screenshot=${path.join(SHOTS_DIR, 'core-desktop-dark.png')}`,
  'file:///d:/Aarhi_kart/prisma-website-new/core-algorithm.html'
]);

// Mobile Dark
await execFileAsync(chrome, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  '--allow-file-access-from-files',
  '--window-size=390,3400',
  `--screenshot=${path.join(SHOTS_DIR, 'core-mobile-dark.png')}`,
  'file:///d:/Aarhi_kart/prisma-website-new/core-algorithm.html'
]);

// Light mode patch
const original = fs.readFileSync('d:/Aarhi_kart/prisma-website-new/core-algorithm.html', 'utf8');
const patched = original.replace(
  '<head>',
  `<head><script>localStorage.setItem("prisma-theme", "light"); document.documentElement.dataset.theme = "light";</script>`
);
fs.writeFileSync('d:/Aarhi_kart/prisma-website-new/temp-core-light.html', patched);

// Desktop Light
await execFileAsync(chrome, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  '--allow-file-access-from-files',
  '--window-size=1440,3400',
  `--screenshot=${path.join(SHOTS_DIR, 'core-desktop-light.png')}`,
  'file:///d:/Aarhi_kart/prisma-website-new/temp-core-light.html'
]);

// Mobile Light
await execFileAsync(chrome, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  '--allow-file-access-from-files',
  '--window-size=390,3400',
  `--screenshot=${path.join(SHOTS_DIR, 'core-mobile-light.png')}`,
  'file:///d:/Aarhi_kart/prisma-website-new/temp-core-light.html'
]);

fs.unlinkSync('d:/Aarhi_kart/prisma-website-new/temp-core-light.html');
console.log('All Core Algorithm captures complete');
