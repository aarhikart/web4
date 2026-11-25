import fs from 'fs';

const html = fs.readFileSync('index.html', 'utf8');

function extractSection(name) {
  const start = html.indexOf(`class="${name}`);
  if (start === -1) {
    const s2 = html.indexOf(`class="section ${name}`);
    if (s2 !== -1) {
      console.log(`\n=== SECTION ${name} ===`);
      console.log(html.substring(s2, s2 + 600));
      return;
    }
    console.log(`Section ${name} not found`);
    return;
  }
  console.log(`\n=== SECTION ${name} ===`);
  console.log(html.substring(start, start + 600));
}

extractSection('process-section');
extractSection('roi-section');
extractSection('solutions-section');
