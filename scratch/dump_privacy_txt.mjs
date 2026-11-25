import fs from 'fs';

const data = JSON.parse(fs.readFileSync('scratch/cleaned_legal_data.json', 'utf8'));

fs.writeFileSync('scratch/privacy_dump.txt', data['privacy-policy'].map((it, i) => `[${i}] <${it.tag}>\n${it.text}`).join('\n\n'));
console.log('Written to scratch/privacy_dump.txt');
