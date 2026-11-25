import fs from 'fs';

const data = JSON.parse(fs.readFileSync('scratch/raw_legal_pages.json', 'utf8'));

for (const key of Object.keys(data)) {
  const html = data[key];
  console.log(`\n================== PAGE: ${key} ==================`);
  
  const h1Idx = html.indexOf('<h1');
  if (h1Idx !== -1) {
    const snippet = html.substring(h1Idx, h1Idx + 4000);
    console.log(snippet.substring(0, 1500));
  }
}
