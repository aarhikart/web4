import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const htmlFiles = fs.readdirSync('.').filter(f => f.endsWith('.html'));

console.log(`Checking ${htmlFiles.length} pages for dark styling in light mode...`);

// We will inspect computed style of body and main when data-theme="light"
// by creating an evaluation script
for (const p of htmlFiles) {
  const content = fs.readFileSync(p, 'utf8');
  // Check if page has light mode styles or if body background is hardcoded dark
  const hasDarkPageClass = content.includes('class="contact-page"') || 
                           content.includes('class="jobs-page"') || 
                           content.includes('class="industries-page"') || 
                           content.includes('class="product-detail');
  console.log(`${p.padEnd(25)}: has dark-only page wrapper: ${hasDarkPageClass}`);
}
