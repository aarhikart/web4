import fs from 'fs';

const mainCss = fs.readFileSync('assets/css/main.css', 'utf8');

const secs = ['hero', 'intro', 'engine-section', 'process-section', 'roi-section', 'solutions-section', 'impact-section', 'trusted-section', 'cta-section'];

for (const s of secs) {
  const darkMatches = mainCss.match(new RegExp(`\\.${s}[^{]*\\{[^}]*background[^}]*\\}`, 'gi')) || [];
  const lightMatches = mainCss.match(new RegExp(`:root\\[data-theme=['"]?light['"]?\\][^{]*\\.${s}[^{]*\\{[^}]*background[^}]*\\}`, 'gi')) || [];
  console.log(`Section .${s.padEnd(20)} default rules: ${darkMatches.length}, light rules: ${lightMatches.length}`);
}
