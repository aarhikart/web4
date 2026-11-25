import fs from 'fs';

const htmlFiles = fs.readdirSync('.').filter(f => f.endsWith('.html'));
console.log(`Found ${htmlFiles.length} HTML files.`);

let errors = 0;
const expectedPages = [
  'disclaimer.html',
  'important-notice.html',
  'privacy-policy.html',
  'terms-and-conditions.html'
];

// Check all 4 expected pages exist
for (const p of expectedPages) {
  if (!htmlFiles.includes(p)) {
    console.error(`ERROR: Missing expected page: ${p}`);
    errors++;
  }
}

// Check components.js has the links
const comp = fs.readFileSync('assets/js/components.js', 'utf8');
for (const p of expectedPages) {
  if (!comp.includes(`href="${p}"`)) {
    console.error(`ERROR: components.js footer does not link to ${p}`);
    errors++;
  } else {
    console.log(`✓ components.js links to ${p}`);
  }
}

// Check each HTML file has global-footer and components.js
for (const f of htmlFiles) {
  const content = fs.readFileSync(f, 'utf8');
  if (!content.includes('global-footer')) {
    console.error(`ERROR: ${f} missing global-footer mount`);
    errors++;
  }
  if (!content.includes('assets/js/components.js')) {
    console.error(`ERROR: ${f} missing components.js script`);
    errors++;
  }
}

console.log(`\nAudit finished with ${errors} errors.`);
