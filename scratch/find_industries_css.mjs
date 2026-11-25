import fs from 'fs';

const css = fs.readFileSync('assets/css/main.css', 'utf8');

const regex = /([^{}]*(?:industries|industry|deployment)[^{}]*)\{([^}]+)\}/gi;
let m;
const rules = [];
while ((m = regex.exec(css)) !== null) {
  rules.push({ selector: m[1].trim(), body: m[2].trim() });
}

console.log('Found', rules.length, 'industries-related rules in main.css:');
rules.slice(0, 25).forEach(r => console.log(`  ${r.selector}`));
