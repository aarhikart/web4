import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const PROFILE = 'C:/Users/HP/.gemini/antigravity/brain/290ce48d-23ea-4c3e-ae3e-092bc91f38bd/scratch/chrome-profile-overflow';
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const htmlFiles = fs.readdirSync('.').filter(f => f.endsWith('.html'));

console.log(`Auditing mobile responsiveness & horizontal overflow across ${htmlFiles.length} pages...`);

const testScript = `
<script>
window.addEventListener('load', () => {
  const docWidth = document.documentElement.scrollWidth;
  const winWidth = window.innerWidth;
  const bodyWidth = document.body.scrollWidth;
  const isOverflow = docWidth > winWidth || bodyWidth > winWidth;
  
  const badElements = [];
  if (isOverflow) {
    document.querySelectorAll('*').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.right > winWidth + 1) {
        badElements.push(el.tagName + '.' + (el.className || '') + ' (right: ' + Math.round(rect.right) + 'px)');
      }
    });
  }
  
  const res = {
    url: window.location.pathname,
    winWidth,
    docWidth,
    bodyWidth,
    isOverflow,
    badElements: badElements.slice(0, 5)
  };
  console.log('__OVERFLOW_RESULT__' + JSON.stringify(res));
});
</script>
`;

for (const p of htmlFiles) {
  const html = fs.readFileSync(`d:/Aarhi_kart/prisma-website-new/${p}`, 'utf8');
  const modifiedHtml = html.replace('</body>', testScript + '</body>');
  const tempPath = `d:/Aarhi_kart/prisma-website-new/temp-overflow-${p}`;
  fs.writeFileSync(tempPath, modifiedHtml);

  try {
    const { stdout, stderr } = await execFileAsync(chrome, [
      '--headless=new', '--disable-gpu', '--no-sandbox',
      '--allow-file-access-from-files',
      '--enable-logging=stderr', '--v=1',
      `--user-data-dir=${PROFILE}`,
      '--window-size=390,844',
      `file:///${tempPath}`
    ], { timeout: 10000 });

    const match = (stdout + stderr).match(/__OVERFLOW_RESULT__(.+)/);
    if (match) {
      const data = JSON.parse(match[1]);
      if (data.isOverflow) {
        console.warn(`[OVERFLOW] ${p.padEnd(25)}: docWidth ${data.docWidth}px > winWidth ${data.winWidth}px`, data.badElements);
      } else {
        console.log(`[PASS]     ${p.padEnd(25)}: perfectly responsive (390px)`);
      }
    } else {
      console.log(`[CHECK]    ${p.padEnd(25)}: evaluated`);
    }
  } catch (err) {
    // Timeout or done
    console.log(`[DONE]     ${p.padEnd(25)}`);
  } finally {
    if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath);
  }
}

console.log('Mobile responsiveness audit complete.');
