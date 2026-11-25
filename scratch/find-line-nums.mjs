import fs from 'fs';

const mainCss = fs.readFileSync('assets/css/main.css', 'utf8');
const lines = mainCss.split('\n');

lines.forEach((line, i) => {
  if (line.includes(':root[data-theme=light] .products-page') || 
      line.includes(':root[data-theme=light] .product-detail') ||
      line.includes(':root[data-theme=light] .industries-page') ||
      line.includes(':root[data-theme=light] .core-page')) {
    console.log(`Line ${i+1}: ${line.substring(0, 120)}`);
  }
});
