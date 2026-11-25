import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const SHOTS_DIR = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/shots/core-v2';
if (!fs.existsSync(SHOTS_DIR)) fs.mkdirSync(SHOTS_DIR, { recursive: true });

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const html = fs.readFileSync('d:/Aarhi_kart/prisma-website-new/core-algorithm.html', 'utf8');

// Helper to create scrolled page
function makeScrolledHtml(selector, theme = 'dark') {
  return html.replace('<body data-page="core">', `<body data-page="core" data-theme="${theme}">`)
    .replace('<html>', `<html data-theme="${theme}">`)
    .replace('</body>', `<script>
      window.addEventListener('load', () => {
        const el = document.querySelector('${selector}');
        if (el) window.scrollTo(0, el.offsetTop - 70);
      });
    </script></body>`);
}

// 1. Technologies & Deployment (Desktop Dark)
fs.writeFileSync('d:/Aarhi_kart/prisma-website-new/temp-tech.html', makeScrolledHtml('#technologies', 'dark'));
await execFileAsync(chrome, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  '--allow-file-access-from-files',
  '--window-size=1440,1100',
  `--screenshot=${path.join(SHOTS_DIR, 'tech-desktop-dark.png')}`,
  'file:///d:/Aarhi_kart/prisma-website-new/temp-tech.html'
]);

// 2. Showcase & Bento (Desktop Dark)
fs.writeFileSync('d:/Aarhi_kart/prisma-website-new/temp-showcase.html', makeScrolledHtml('.device-showcase', 'dark'));
await execFileAsync(chrome, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  '--allow-file-access-from-files',
  '--window-size=1440,1100',
  `--screenshot=${path.join(SHOTS_DIR, 'showcase-desktop-dark.png')}`,
  'file:///d:/Aarhi_kart/prisma-website-new/temp-showcase.html'
]);

// 3. Core Engines (Desktop Dark)
fs.writeFileSync('d:/Aarhi_kart/prisma-website-new/temp-engines.html', makeScrolledHtml('#visual-engines', 'dark'));
await execFileAsync(chrome, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  '--allow-file-access-from-files',
  '--window-size=1440,1100',
  `--screenshot=${path.join(SHOTS_DIR, 'engines-desktop-dark.png')}`,
  'file:///d:/Aarhi_kart/prisma-website-new/temp-engines.html'
]);

// 4. Technologies (Desktop Light)
fs.writeFileSync('d:/Aarhi_kart/prisma-website-new/temp-tech-light.html', makeScrolledHtml('#technologies', 'light'));
await execFileAsync(chrome, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  '--allow-file-access-from-files',
  '--window-size=1440,1100',
  `--screenshot=${path.join(SHOTS_DIR, 'tech-desktop-light.png')}`,
  'file:///d:/Aarhi_kart/prisma-website-new/temp-tech-light.html'
]);

// 5. Mobile (Dark)
await execFileAsync(chrome, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  '--allow-file-access-from-files',
  '--window-size=390,1100',
  `--screenshot=${path.join(SHOTS_DIR, 'tech-mobile-dark.png')}`,
  'file:///d:/Aarhi_kart/prisma-website-new/temp-tech.html'
]);

await execFileAsync(chrome, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  '--allow-file-access-from-files',
  '--window-size=390,1100',
  `--screenshot=${path.join(SHOTS_DIR, 'engines-mobile-dark.png')}`,
  'file:///d:/Aarhi_kart/prisma-website-new/temp-engines.html'
]);

// Cleanup
fs.unlinkSync('d:/Aarhi_kart/prisma-website-new/temp-tech.html');
fs.unlinkSync('d:/Aarhi_kart/prisma-website-new/temp-showcase.html');
fs.unlinkSync('d:/Aarhi_kart/prisma-website-new/temp-engines.html');
fs.unlinkSync('d:/Aarhi_kart/prisma-website-new/temp-tech-light.html');

console.log('All screenshots captured in', SHOTS_DIR);
