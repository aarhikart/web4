import fs from 'fs';

const mainCss = fs.readFileSync('assets/css/main.css', 'utf8');

const regex = /([^{};]+)\{[^}]*font(?:-size)?:\s*(?:8|9|10|11)px[^}]*\}/gi;
let m;
const rules = [];
while ((m = regex.exec(mainCss)) !== null) {
  rules.push(m[1].trim());
}
console.log(`Found ${rules.length} selectors with tiny fonts:`);
rules.slice(0, 30).forEach(r => console.log(' - ' + r));
