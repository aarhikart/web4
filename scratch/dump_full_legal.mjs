import fs from 'fs';

const data = JSON.parse(fs.readFileSync('scratch/extracted_legal_content.json', 'utf8'));

// Filter out footer items (from GET IN TOUCH onwards)
function cleanItems(items) {
  const cutoff = items.findIndex(it => it.text.includes('GET IN TOUCH'));
  return cutoff !== -1 ? items.slice(0, cutoff) : items;
}

const cleaned = {
  disclaimer: cleanItems(data['disclaimer']),
  'important-notice': cleanItems(data['important-notice']),
  'privacy-policy': cleanItems(data['privacy-policy']),
  'terms-and-conditions': cleanItems(data['terms-and-conditions'])
};

for (const [key, list] of Object.entries(cleaned)) {
  console.log(`\n=================== ${key.toUpperCase()} (Total ${list.length} elements) ===================`);
  list.forEach((item, i) => {
    if (item.text.trim()) {
      console.log(`--- [${i}] <${item.tag}> ---`);
      console.log(item.text);
    }
  });
}

fs.writeFileSync('scratch/cleaned_legal_data.json', JSON.stringify(cleaned, null, 2));
