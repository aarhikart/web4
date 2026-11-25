import fs from 'fs';

const mainCss = fs.readFileSync('assets/css/main.css', 'utf8');

const legalRules = [];
const regex = /[^{}]*\.legal-[^{}]*\{[^}]*\}/g;
let m;
while ((m = regex.exec(mainCss)) !== null) {
  legalRules.push(m[0].trim());
}
console.log('Legal rules in main.css:');
legalRules.forEach(r => console.log(' - ' + r));
