import fs from 'fs';

const css = fs.readFileSync('assets/css/main.css', 'utf8');

// Find all rules targeting footer
const regex = /([^{}]*footer[^{}]*)\{([^}]+)\}/gi;
let m;
while ((m = regex.exec(css)) !== null) {
  console.log(`\nSelector: ${m[1].trim()}`);
  console.log(`Content: ${m[2].trim()}`);
}
