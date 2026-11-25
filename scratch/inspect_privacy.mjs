import fs from 'fs';

const data = JSON.parse(fs.readFileSync('scratch/cleaned_legal_data.json', 'utf8'));

console.log('=== FULL PRIVACY POLICY BREAKDOWN ===');
data['privacy-policy'].forEach((it, i) => {
  if (it.text.trim()) {
    console.log(`[${i}] <${it.tag}>: ${it.text}\n`);
  }
});
