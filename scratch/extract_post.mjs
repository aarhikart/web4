import fs from 'fs';

const html = fs.readFileSync('scratch/sample_blog.html', 'utf8');

// Find the post content area
const postTitleIdx = html.indexOf('data-hook="post-title"');
if (postTitleIdx !== -1) {
  // Grab 15000 characters from post title
  const postSnippet = html.substring(postTitleIdx, postTitleIdx + 20000);
  fs.writeFileSync('scratch/post_snippet.html', postSnippet);
  console.log('Saved post snippet, length:', postSnippet.length);
}

// Let's also check if there is schema.org json-ld in the head
const jsonLdMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
console.log('Found jsonLd count:', jsonLdMatches.length);
jsonLdMatches.forEach((m, i) => {
  try {
    const data = JSON.parse(m[1]);
    console.log(`JSON-LD ${i}: @type =`, data['@type']);
    if (data['@type'] === 'BlogPosting' || data['@type'] === 'Article') {
      console.log('Headline:', data.headline);
      console.log('DatePublished:', data.datePublished);
      console.log('Author:', data.author);
      console.log('Image:', data.image);
      console.log('Description:', data.description);
      console.log('ArticleBody length:', data.articleBody ? data.articleBody.length : 0);
      if (data.articleBody) {
        fs.writeFileSync('scratch/article_body.txt', data.articleBody);
        console.log('Wrote articleBody to scratch/article_body.txt');
      }
    }
  } catch (e) {
    console.log('JSON parse error in block', i);
  }
});
