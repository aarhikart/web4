import fs from 'fs';

for (const f of fs.readdirSync('assets/css')) {
  const content = fs.readFileSync('assets/css/' + f, 'utf8');
  if (content.includes('.legal-page') || content.includes('.legal-block')) {
    console.log(`Found .legal-page/.legal-block in assets/css/${f}`);
  }
}
