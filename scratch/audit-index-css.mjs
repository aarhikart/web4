import fs from 'fs';

const mainCss = fs.readFileSync('assets/css/main.css', 'utf8');

// Check sections on index:
const indexSections = [
  'process-section',
  'roi-section',
  'solutions-section',
  'engine-section',
  'impact-section',
  'trusted-section',
  'cta-section'
];

console.log('=== INDEX SECTIONS LIGHT AUDIT ===');
for (const s of indexSections) {
  const hasLight = mainCss.includes(`:root[data-theme=light] .${s}`) || mainCss.includes(`:root[data-theme='light'] .${s}`);
  console.log(`.${s.padEnd(22)} has light rule: ${hasLight}`);
}
