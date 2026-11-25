import fs from 'fs';

const raw = JSON.parse(fs.readFileSync('scratch/raw_legal_pages.json', 'utf8'));
const rawConsent = fs.readFileSync('scratch/raw_consent_notice.html', 'utf8');

function decodeHtml(html) {
  return html
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lsquo;/g, '‘')
    .replace(/&rsquo;/g, '’')
    .replace(/&ldquo;/g, '“')
    .replace(/&rdquo;/g, '”')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#8209;/g, '-');
}

console.log('--- 1. DISCLAIMER ---');
const discClean = JSON.parse(fs.readFileSync('scratch/cleaned_legal_data.json', 'utf8'))['disclaimer'];
discClean.forEach(i => console.log(i.tag, ':', i.text));

console.log('\n--- 2. IMPORTANT NOTICE ---');
const noticeClean = JSON.parse(fs.readFileSync('scratch/cleaned_legal_data.json', 'utf8'))['important-notice'];
noticeClean.forEach(i => console.log(i.tag, ':', i.text));

console.log('\n--- 3. TERMS AND CONDITIONS ---');
const termsClean = JSON.parse(fs.readFileSync('scratch/cleaned_legal_data.json', 'utf8'))['terms-and-conditions'];
termsClean.forEach(i => console.log(i.tag, ':', i.text));

console.log('\n--- 4. PRIVACY POLICY ---');
const privClean = JSON.parse(fs.readFileSync('scratch/cleaned_legal_data.json', 'utf8'))['privacy-policy'];
console.log('Privacy items count:', privClean.length);
// print first 5 and list items
privClean.forEach((it, idx) => {
  if (it.tag === 'h1' || it.text.startsWith('What Personal') || it.text.startsWith('Information We') || it.text.startsWith('How Does') || it.text.startsWith('Will PRISMA') || it.text.startsWith('Is Information') || it.text.startsWith('Your Choices') || it.text.startsWith('Third-Party') || it.text.startsWith('Changes to') || it.tag === 'ul') {
    console.log(`[${idx}] <${it.tag}>: ${it.text.substring(0, 80)}...`);
  }
});
