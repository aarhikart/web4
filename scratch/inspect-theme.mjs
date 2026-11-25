import fs from 'fs';

console.log('--- CSS THEME AUDIT ---');
for (const cssFile of fs.readdirSync('assets/css')) {
  const content = fs.readFileSync('assets/css/' + cssFile, 'utf8');
  const count = (content.match(/data-theme=['"]?light/g) || []).length;
  console.log(cssFile.padEnd(25), 'data-theme=light occurrences:', count, 'Total bytes:', content.length);
}
