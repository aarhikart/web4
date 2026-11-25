import fs from 'fs';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const html = fs.readFileSync('d:/Aarhi_kart/prisma-website-new/index.html', 'utf8');
const patched = html.replace('</body>', `<script>
  window.addEventListener('load', () => {
    const s4 = document.querySelector('.process-section');
    const s7 = document.querySelector('.impact-section');
    console.log('S4_BOUNDS:', JSON.stringify(s4 ? s4.getBoundingClientRect() : null));
    console.log('S4_OFFSET_TOP:', s4 ? s4.offsetTop : null);
    console.log('S7_BOUNDS:', JSON.stringify(s7 ? s7.getBoundingClientRect() : null));
    console.log('S7_OFFSET_TOP:', s7 ? s7.offsetTop : null);
  });
</script></body>`);

fs.writeFileSync('d:/Aarhi_kart/prisma-website-new/temp-bounds.html', patched);

const res = await execFileAsync(chrome, [
  '--headless=new', '--disable-gpu', '--no-sandbox',
  '--allow-file-access-from-files',
  '--window-size=390,844',
  'file:///d:/Aarhi_kart/prisma-website-new/temp-bounds.html'
]);

fs.unlinkSync('d:/Aarhi_kart/prisma-website-new/temp-bounds.html');
console.log(res.stdout, res.stderr);
