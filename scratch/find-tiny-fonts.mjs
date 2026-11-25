import fs from 'fs';

const mainCss = fs.readFileSync('assets/css/main.css', 'utf8');

const tinyMatches = mainCss.match(/font(?:-size)?:\s*(?:8|9|10|11)px[^{};]*/gi) || [];
console.log(`Found ${tinyMatches.length} tiny font occurrences in main.css:`);
const unique = Array.from(new Set(tinyMatches));
unique.forEach(m => console.log(' - ' + m));
