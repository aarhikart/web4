import fs from 'fs';

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));
const withStaticMore = [];
const withGlobalHeader = [];

for (const f of files) {
  const content = fs.readFileSync(f, 'utf8');
  if (content.includes('data-dropdown="more"')) withStaticMore.push(f);
  if (content.includes('id="global-header"')) withGlobalHeader.push(f);
}

console.log('Total HTML files:', files.length);
console.log('Files with data-dropdown="more":', withStaticMore.length, withStaticMore);
console.log('Files with id="global-header":', withGlobalHeader.length);
