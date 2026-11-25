import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const outDir = path.resolve('scratch/shots/core-audit');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const fileUrl = 'file:///' + path.resolve('core-algorithm.html').replace(/\\/g, '/');

// Desktop
try {
  execSync(`"${chromePath}" --headless --disable-gpu --window-size=1440,2400 --screenshot="${path.join(outDir, 'desktop.png')}" "${fileUrl}"`, { timeout: 15000 });
  console.log('Captured desktop screenshot');
} catch (e) {
  console.error('Desktop shot error:', e.message);
}

// Mobile
try {
  execSync(`"${chromePath}" --headless --disable-gpu --window-size=390,2800 --screenshot="${path.join(outDir, 'mobile.png')}" "${fileUrl}"`, { timeout: 15000 });
  console.log('Captured mobile screenshot');
} catch (e) {
  console.error('Mobile shot error:', e.message);
}
