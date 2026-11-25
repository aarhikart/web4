import fs from 'fs';

const mainCss = fs.readFileSync('assets/css/main.css', 'utf8');

function findRules(selectorPrefix) {
  const matches = [];
  const regex = new RegExp(`[^{}]*\\b${selectorPrefix}[^{}]*\\{[^}]*\\}`, 'g');
  let m;
  while ((m = regex.exec(mainCss)) !== null) {
    matches.push(m[0].trim());
  }
  return matches;
}

console.log('--- CONTACT RULES ---', findRules('contact-').length);
console.log('--- JOBS RULES ---', findRules('jobs-').length);
console.log('--- INDUSTRIES RULES ---', findRules('industr').length);
console.log('--- PRODUCT DETAIL RULES ---', findRules('product-detail').length);
