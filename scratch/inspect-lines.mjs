import fs from 'fs';

const mainCss = fs.readFileSync('assets/css/main.css', 'utf8');
const lines = mainCss.split('\n');

function showLines(start, count) {
  console.log(`\n=== LINES ${start} to ${start + count} ===`);
  console.log(lines.slice(start - 1, start + count).join('\n'));
}

showLines(2425, 20);
showLines(2870, 15);
showLines(3175, 15);
showLines(3705, 25);
