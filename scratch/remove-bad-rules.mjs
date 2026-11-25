import fs from 'fs';

let mainCss = fs.readFileSync('assets/css/main.css', 'utf8');

// 1. Remove bad rules:
const badRules = [
  `:root[data-theme=light] .products-page,:root[data-theme=light] .products-hero,:root[data-theme=light] .products-showcase,:root[data-theme=light] .product-exhibit {
  color:#f4f8fb;
  background-color:#02060d}
:root[data-theme=light] .product-exhibit:nth-child(2n) {
  background-color:#02060d}
:root[data-theme=light] .request-demo-section,:root[data-theme=light] .demo-form-wrap {
  background-color:#050b14}`,

  `:root[data-theme=light] .product-detail {
  color:#f4f8fb;
  background:#02070d}`,

  `:root[data-theme=light] .industries-page,:root[data-theme=light] .industries-hero,:root[data-theme=light] .industry-atlas,:root[data-theme=light] .deployments-section {
  color:#f4f8fb;
  background-color:#02070d}`,

  `:root[data-theme=light] .core-page,:root[data-theme=light] .gryphos-hero,:root[data-theme=light] .core-technologies,:root[data-theme=light] .core-library {
  color:#f4f8fb;
  background-color:#02070d}
:root[data-theme=light] .core-technologies,:root[data-theme=light] .api-library {
  background-color:#050c14}`
];

let removedCount = 0;
for (const rule of badRules) {
  // Normalize whitespace matching
  const cleanRule = rule.replace(/\s+/g, ' ').trim();
  let found = false;
  // Try exact match or normalized match
  if (mainCss.includes(rule)) {
    mainCss = mainCss.replace(rule, '');
    removedCount++;
    found = true;
  } else {
    // Regex replace
    const escaped = rule.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\\\s\+/g, '\\s*');
    const rx = new RegExp(escaped, 'g');
    if (rx.test(mainCss)) {
      mainCss = mainCss.replace(rx, '');
      removedCount++;
      found = true;
    }
  }
  console.log(`Bad rule removed: ${found}`);
}

console.log(`Removed ${removedCount} bad rule blocks from main.css`);

// Save updated mainCss
fs.writeFileSync('assets/css/main.css', mainCss);
