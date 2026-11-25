import fs from 'fs';

const data = JSON.parse(fs.readFileSync('scratch/extracted_legal_content.json', 'utf8'));

for (const key of Object.keys(data)) {
  console.log(`\n============================= PAGE: ${key} =============================`);
  data[key].forEach((item, idx) => {
    console.log(`[${idx}] <${item.tag}>: ${item.text.substring(0, 120)}${item.text.length > 120 ? '...' : ''}`);
  });
}
