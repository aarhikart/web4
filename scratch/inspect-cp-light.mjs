import fs from 'fs';

const cpCss = fs.readFileSync('assets/css/core-products.css', 'utf8');

const lightRules = [];
const regex = /:root\[data-theme=['"]?light['"]?\][^{]*\{[^}]*\}/g;
let m;
while ((m = regex.exec(cpCss)) !== null) {
  lightRules.push(m[0].trim());
}

console.log(`Found ${lightRules.length} light-theme rules in core-products.css:`);
lightRules.slice(0, 10).forEach((r, i) => {
  console.log(`[${i+1}] ${r.substring(0, 100)}...`);
});
