import fs from 'fs';

const css = fs.readFileSync('assets/css/main.css', 'utf8');

const startIdx = css.indexOf('.industries-hero');
console.log('startIdx:', startIdx);
if (startIdx !== -1) {
  console.log(css.substring(startIdx - 100, startIdx + 3000));
}
