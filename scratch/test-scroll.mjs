import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const SHOTS_DIR = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/shots/core-v2';
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const html = fs.readFileSync('d:/Aarhi_kart/prisma-website-new/core-algorithm.html', 'utf8');

function createIsolatedPreview(bodyInnerHtml, theme = 'dark') {
  return `<!DOCTYPE html>
<html lang="en" data-theme="${theme}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="stylesheet" href="assets/css/bootstrap.min.css" />
  <link rel="stylesheet" href="assets/css/main.css" />
  <link rel="stylesheet" href="assets/css/core-products.css" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" />
</head>
<body data-page="core" data-theme="${theme}" style="padding: 40px 0; background: ${theme === 'dark' ? '#020617' : '#ffffff'};">
  ${bodyInnerHtml}
  <script src="assets/js/main.js"></script>
</body>
</html>`;
}

// Extract sections
const techMatch = html.match(/<section class="core-technologies"[^>]*>([\s\S]*?)<\/section>/);
const engineMatch = html.match(/<section class="core-library engine-library"[^>]*>([\s\S]*?)<\/section>/);

if (techMatch) {
  // Desktop Dark
  fs.writeFileSync('d:/Aarhi_kart/prisma-website-new/temp-preview-tech.html', createIsolatedPreview('<section class="core-technologies" id="technologies">' + techMatch[1] + '</section>', 'dark'));
  await execFileAsync(chrome, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--allow-file-access-from-files',
    '--window-size=1440,1100',
    `--screenshot=${path.join(SHOTS_DIR, 'preview-tech-dark.png')}`,
    'file:///d:/Aarhi_kart/prisma-website-new/temp-preview-tech.html'
  ]);

  // Showcase Bento (Desktop Dark)
  const showcaseMatch = html.match(/<div class="device-showcase">([\s\S]*?)<\/div>\s*<\/div>\s*<\/section>/);
  if (showcaseMatch) {
    fs.writeFileSync('d:/Aarhi_kart/prisma-website-new/temp-preview-showcase.html', createIsolatedPreview('<div class="cp-inner"><div class="device-showcase">' + showcaseMatch[1] + '</div></div>', 'dark'));
    await execFileAsync(chrome, [
      '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
      '--allow-file-access-from-files',
      '--window-size=1440,1100',
      `--screenshot=${path.join(SHOTS_DIR, 'preview-showcase-dark.png')}`,
      'file:///d:/Aarhi_kart/prisma-website-new/temp-preview-showcase.html'
    ]);
    fs.unlinkSync('d:/Aarhi_kart/prisma-website-new/temp-preview-showcase.html');
  }

  // Desktop Light
  fs.writeFileSync('d:/Aarhi_kart/prisma-website-new/temp-preview-tech-light.html', createIsolatedPreview('<section class="core-technologies" id="technologies">' + techMatch[1] + '</section>', 'light'));
  await execFileAsync(chrome, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--allow-file-access-from-files',
    '--window-size=1440,1100',
    `--screenshot=${path.join(SHOTS_DIR, 'preview-tech-light.png')}`,
    'file:///d:/Aarhi_kart/prisma-website-new/temp-preview-tech-light.html'
  ]);

  // Mobile Dark
  await execFileAsync(chrome, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--allow-file-access-from-files',
    '--window-size=390,2600',
    `--screenshot=${path.join(SHOTS_DIR, 'preview-tech-mobile.png')}`,
    'file:///d:/Aarhi_kart/prisma-website-new/temp-preview-tech.html'
  ]);

  fs.unlinkSync('d:/Aarhi_kart/prisma-website-new/temp-preview-tech.html');
  fs.unlinkSync('d:/Aarhi_kart/prisma-website-new/temp-preview-tech-light.html');
}

if (engineMatch) {
  fs.writeFileSync('d:/Aarhi_kart/prisma-website-new/temp-preview-engines.html', createIsolatedPreview('<section class="core-library engine-library" id="visual-engines">' + engineMatch[1] + '</section>', 'dark'));
  await execFileAsync(chrome, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--allow-file-access-from-files',
    '--window-size=1440,1100',
    `--screenshot=${path.join(SHOTS_DIR, 'preview-engines-dark.png')}`,
    'file:///d:/Aarhi_kart/prisma-website-new/temp-preview-engines.html'
  ]);

  // Mobile Dark
  await execFileAsync(chrome, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--allow-file-access-from-files',
    '--window-size=390,1400',
    `--screenshot=${path.join(SHOTS_DIR, 'preview-engines-mobile.png')}`,
    'file:///d:/Aarhi_kart/prisma-website-new/temp-preview-engines.html'
  ]);

  fs.unlinkSync('d:/Aarhi_kart/prisma-website-new/temp-preview-engines.html');
}

console.log('Isolated preview screenshots captured');
