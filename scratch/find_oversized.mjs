import fs from 'fs';

function findOversizedRules(filePath) {
  const css = fs.readFileSync(filePath, 'utf8');
  const rules = [];
  const lines = css.split('\n');

  let currentSelector = '';
  let inRule = false;
  let ruleContent = '';
  let startLine = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!inRule) {
      if (line.includes('{')) {
        currentSelector = line.split('{')[0].trim();
        inRule = true;
        ruleContent = line;
        startLine = i + 1;
        if (line.includes('}')) {
          inRule = false;
          checkRule(currentSelector, ruleContent, startLine, filePath);
        }
      }
    } else {
      ruleContent += '\n' + line;
      if (line.includes('}')) {
        inRule = false;
        checkRule(currentSelector, ruleContent, startLine, filePath);
      }
    }
  }
}

function checkRule(selector, content, lineNum, file) {
  const fontMatch = content.match(/font(?:-size)?:\s*([^;]+);/i);
  if (!fontMatch) return;
  const val = fontMatch[1].trim();

  // Check if clamp with max >= 55px or raw px >= 50px or rem >= 3.2rem
  let isOversized = false;
  const pxMatch = val.match(/(\d+)px/g);
  if (pxMatch) {
    pxMatch.forEach(p => {
      const num = parseInt(p);
      if (num >= 55) isOversized = true;
    });
  }
  const remMatch = val.match(/([\d.]+)rem/g);
  if (remMatch) {
    remMatch.forEach(r => {
      const num = parseFloat(r);
      if (num >= 3.4) isOversized = true;
    });
  }

  if (isOversized) {
    console.log(`${file}:${lineNum} [${selector}] -> ${val}`);
  }
}

console.log('--- Oversized Heading Rules ---');
findOversizedRules('assets/css/main.css');
findOversizedRules('assets/css/about-page.css');
findOversizedRules('assets/css/core-products.css');
findOversizedRules('assets/css/newsroom.css');
findOversizedRules('assets/css/legal-pages.css');
