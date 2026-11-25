import fs from 'fs';

const mainCss = fs.readFileSync('assets/css/main.css', 'utf8');

const pages = ['contact', 'gryfas', 'gryscan', 'grysec', 'veri5', 'jobs', 'industries'];

for (const p of pages) {
  const lightRules = [];
  const regex = new RegExp(`(?::root\\[data-theme=['"]?light['"]?\\]|html\\[data-theme=['"]?light['"]?\\])[^{}]*\\.${p}[^{}]*\\{([^}]+)\\}`, 'gi');
  let m;
  while ((m = regex.exec(mainCss)) !== null) {
    lightRules.push(m[0]);
  }
  console.log(`Page .${p}: found ${lightRules.length} light-theme rules in main.css`);
}
