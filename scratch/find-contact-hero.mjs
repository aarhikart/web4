import fs from 'fs';

const mainCss = fs.readFileSync('assets/css/main.css', 'utf8');

const regex = /[^{}]*\.contact-hero[^{}]*\{[^}]*\}/g;
let m;
while ((m = regex.exec(mainCss)) !== null) {
  console.log(m[0].trim());
}
