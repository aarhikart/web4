import fs from 'fs';

const mainCss = fs.readFileSync('assets/css/main.css', 'utf8');

const lightRules = [];
const regex = /:root\[data-theme=['"]?light['"]?\][^{]*\{[^}]*\}/g;
let m;
while ((m = regex.exec(mainCss)) !== null) {
  lightRules.push(m[0].trim());
}

console.log(`Found ${lightRules.length} light-theme rules in main.css:`);
lightRules.forEach((r, i) => {
  console.log(`[${i+1}] ${r.substring(0, 100)}...`);
});
