import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const SHOTS = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/shots';
const PROFILE = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/chrome-profile-legal-simple';
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const targets = [
  { name: 'simple-disclaimer.png', file: 'disclaimer.html', size: '1440,900' },
  { name: 'simple-notice.png', file: 'important-notice.html', size: '1440,900' },
  { name: 'simple-privacy.png', file: 'privacy-policy.html', size: '1440,900' },
  { name: 'simple-terms.png', file: 'terms-and-conditions.html', size: '1440,900' },
  { name: 'simple-consent.png', file: 'consent-notice.html', size: '1440,900' },

  // Mobile
  { name: 'simple-privacy-mob.png', file: 'privacy-policy.html', size: '390,844' },
  { name: 'simple-consent-mob.png', file: 'consent-notice.html', size: '390,844' }
];

for (const t of targets) {
  const out = path.join(SHOTS, t.name);
  try {
    await execFileAsync(chrome, [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--hide-scrollbars',
      '--allow-file-access-from-files',
      `--user-data-dir=${PROFILE}`,
      `--window-size=${t.size}`,
      `--screenshot=${out}`,
      `file:///d:/Aarhi_kart/prisma-website-new/${t.file}`
    ], { timeout: 15000 });
    console.log(`Captured ${t.name}: ${fs.statSync(out).size} bytes`);
  } catch (err) {
    console.error(`Failed ${t.name}:`, err.message);
  }
}
console.log('Capture finished.');
