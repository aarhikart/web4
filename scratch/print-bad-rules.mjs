import fs from 'fs';

const mainCss = fs.readFileSync('assets/css/main.css', 'utf8');

const lightRules = [];
const regex = /:root\[data-theme=['"]?light['"]?\][^{]*\{[^}]*\}/g;
let m;
while ((m = regex.exec(mainCss)) !== null) {
  lightRules.push(m[0].trim());
}

for (let i = 25; i < lightRules.length; i++) {
  console.log(`\n=== RULE ${i+1} ===\n${lightRules[i]}`);
}
