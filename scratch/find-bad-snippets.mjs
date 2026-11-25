import fs from 'fs';

const mainCss = fs.readFileSync('assets/css/main.css', 'utf8');

console.log('--- Checking bad light rules in main.css ---');
const badSnippets = [
  ':root[data-theme=light] .products-page',
  ':root[data-theme=light] .product-detail',
  ':root[data-theme=light] .industries-page',
  ':root[data-theme=light] .core-page'
];

for (const snippet of badSnippets) {
  const idx = mainCss.indexOf(snippet);
  if (idx !== -1) {
    console.log(`Found "${snippet}" at char ${idx}`);
    console.log(mainCss.substring(idx, idx + 250));
  } else {
    console.log(`Snippet "${snippet}" not found`);
  }
}
