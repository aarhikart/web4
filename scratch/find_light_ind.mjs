import fs from 'fs';

const css = fs.readFileSync('assets/css/main.css', 'utf8');

let idx = 0;
while ((idx = css.indexOf(':root[data-theme=\'light\']', idx)) !== -1) {
  const snippet = css.substring(idx, idx + 300);
  if (snippet.includes('industr')) {
    console.log('\n--- MATCH AT', idx, '---');
    console.log(snippet);
  }
  idx += 25;
}
