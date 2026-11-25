import fs from 'fs';

const mainCss = fs.readFileSync('assets/css/main.css', 'utf8');

function findLightRules(keyword) {
  const matches = [];
  const regex = new RegExp(`:root\\[data-theme=['"]?light['"]?\\][^{}]*${keyword}[^{}]*\\{[^}]*\\}`, 'gi');
  let m;
  while ((m = regex.exec(mainCss)) !== null) {
    matches.push(m[0].trim());
  }
  return matches;
}

console.log('--- LIGHT RULES FOR CONTACT ---', findLightRules('contact').length);
console.log('--- LIGHT RULES FOR JOBS ---', findLightRules('jobs').length);
console.log('--- LIGHT RULES FOR INDUSTRIES ---', findLightRules('industr').length);
console.log('--- LIGHT RULES FOR PRODUCT DETAIL ---', findLightRules('product-').length);
