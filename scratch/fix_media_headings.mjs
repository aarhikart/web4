import fs from 'fs';

let css = fs.readFileSync('assets/css/main.css', 'utf8');

const mediaReplacements = [
  { from: '.hero h1 {\n  font-size:clamp(44px,13vw,64px)}', to: '.hero h1 {\n  font-size:clamp(28px,7vw,38px)}' },
  { from: '.cta-section h2 {\n  font-size:54px}', to: '.cta-section h2 {\n  font-size:28px}' },
  { from: '.about-section-title h2 {\n  font-size:54px}', to: '.about-section-title h2 {\n  font-size:26px}' },
  { from: '.products-hero h1 {\n  font-size:clamp(78px,25vw,116px)}', to: '.products-hero h1 {\n  font-size:clamp(28px,6vw,38px)}' },
  { from: '.product-section-head h1,.product-section-head h2 {\n  font-size:48px}', to: '.product-section-head h1,.product-section-head h2 {\n  font-size:28px}' },
  { from: '.industries-hero h1 {\n  font-size:clamp(54px,15vw,76px)}', to: '.industries-hero h1 {\n  font-size:clamp(28px,6vw,38px)}' },
  { from: '.deployments-heading h2 {\n  font-size:52px}', to: '.deployments-heading h2 {\n  font-size:26px}' },
  { from: '.gryphos-intro h1 {\n  font-size:58px}', to: '.gryphos-intro h1 {\n  font-size:30px}' },
  { from: '.core-technologies>h2 {\n  font-size:52px}', to: '.core-technologies>h2 {\n  font-size:26px}' },
  { from: '.core-library-heading h2 {\n  font-size:58px}', to: '.core-library-heading h2 {\n  font-size:26px}' },
  { from: '.newsroom-hero h1 {\n  font-size:53px}', to: '.newsroom-hero h1 {\n  font-size:30px}' },
  { from: '.company-hero-title h1 {\n  font-size:60px}', to: '.company-hero-title h1 {\n  font-size:32px}' },
  { from: '.company-intro-copy h2 {\n  font-size:48px}', to: '.company-intro-copy h2 {\n  font-size:26px}' },
  { from: '.company-leader-copy h2 {\n  font-size:49px}', to: '.company-leader-copy h2 {\n  font-size:26px}' },
  { from: '.company-section-heading h2 {\n  font-size:49px}', to: '.company-section-heading h2 {\n  font-size:26px}' },
  { from: '.contact-hero h1 {\n  font-size:92px}', to: '.contact-hero h1 {\n  font-size:32px}' },
  { from: '.contact-section-heading h2 {\n  font-size:49px}', to: '.contact-section-heading h2 {\n  font-size:26px}' },
  { from: '.contact-form-intro h2 {\n  font-size:50px}', to: '.contact-form-intro h2 {\n  font-size:26px}' },
  { from: '.contact-hero h1 {\n  font-size:78px}', to: '.contact-hero h1 {\n  font-size:28px}' },
  { from: '.jobs-hero h1 {\n  font-size:55px}', to: '.jobs-hero h1 {\n  font-size:30px}' },
  { from: '.jobs-section-heading h2 {\n  font-size:48px}', to: '.jobs-section-heading h2 {\n  font-size:26px}' },
  { from: '.jobs-life-copy h2 {\n  font-size:49px}', to: '.jobs-life-copy h2 {\n  font-size:26px}' },
  { from: '.jobs-cta h2 {\n  font-size:56px}', to: '.jobs-cta h2 {\n  font-size:28px}' }
];

let replaced = 0;
mediaReplacements.forEach(r => {
  if (css.includes(r.from)) {
    css = css.replace(r.from, r.to);
    replaced++;
  } else {
    console.warn('Pattern not found:', r.from);
  }
});

console.log(`Replaced ${replaced} of ${mediaReplacements.length} media query rules in main.css`);
fs.writeFileSync('assets/css/main.css', css, 'utf8');
