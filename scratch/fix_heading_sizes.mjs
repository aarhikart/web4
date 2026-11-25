import fs from 'fs';

// 1. Update assets/css/main.css
let mainCss = fs.readFileSync('assets/css/main.css', 'utf8');

const mainReplacements = [
  // .hero h1
  {
    from: 'clamp(50px,5vw,80px)',
    to: 'clamp(30px,4vw,50px)'
  },
  // .section-heading h2
  {
    from: '500 clamp(38px, 4.2vw, 64px)/1.06 var(--display)',
    to: '500 clamp(24px, 2.8vw, 36px)/1.18 var(--display)'
  },
  // .cta-section h2
  {
    from: '500 clamp(52px,6vw,90px)/.96 var(--display)',
    to: '500 clamp(26px,3.4vw,42px)/1.16 var(--display)'
  },
  // .about-hero h1 (line 1731)
  {
    from: '500 clamp(88px,15vw,230px)/.78 var(--display)',
    to: '500 clamp(30px,4vw,50px)/1.12 var(--display)'
  },
  // .about-section-title h2
  {
    from: '500 clamp(52px,7vw,104px)/.9 var(--display)',
    to: '500 clamp(24px,2.8vw,36px)/1.18 var(--display)'
  },
  // .about-hero h1 (line 2028)
  {
    from: 'clamp(76px,26vw,120px)',
    to: 'clamp(30px,4vw,50px)'
  },
  // .products-hero h1 (line 2147)
  {
    from: '500 clamp(100px,15vw,220px)/.78 var(--display)',
    to: '500 clamp(32px,4vw,52px)/1.12 var(--display)'
  },
  // .demo-form-wrap h2
  {
    from: '500 clamp(52px,5vw,78px)/.95 var(--display)',
    to: '500 clamp(24px,2.8vw,36px)/1.18 var(--display)'
  },
  // .product-section-head h1,.product-section-head h2
  {
    from: '500 clamp(48px,5.8vw,88px)/.95 var(--display)',
    to: '500 clamp(26px,3.2vw,40px)/1.16 var(--display)'
  },
  // .product-demo-intro h2
  {
    from: '500 clamp(54px,6vw,88px)/.94 var(--display)',
    to: '500 clamp(24px,2.8vw,36px)/1.18 var(--display)'
  },
  // .industries-hero h1
  {
    from: '500 clamp(58px,7.8vw,118px)/.92 var(--display)',
    to: '500 clamp(30px,4vw,50px)/1.12 var(--display)'
  },
  // .deployments-heading h2
  {
    from: '500 clamp(48px,6vw,88px)/.95 var(--display)',
    to: '500 clamp(24px,2.8vw,36px)/1.18 var(--display)'
  },
  // .gryphos-intro h1
  {
    from: '500 clamp(48px,5.8vw,88px)/.94 var(--display)',
    to: '500 clamp(30px,4vw,48px)/1.12 var(--display)'
  },
  // .core-technologies>h2
  {
    from: '500 clamp(52px,6.8vw,98px)/.94 var(--display)',
    to: '500 clamp(24px,3vw,38px)/1.18 var(--display)'
  },
  // .core-library-heading h2
  {
    from: '500 clamp(56px,7vw,102px)/.9 var(--display)',
    to: '500 clamp(24px,3vw,38px)/1.18 var(--display)'
  },
  // .engine-stage-copy h3
  {
    from: '500 clamp(42px,5vw,74px)/.94 var(--display)',
    to: '500 clamp(20px,2.2vw,28px)/1.25 var(--display)'
  },
  // .company-hero-title h1
  {
    from: '500 clamp(66px, 8.2vw, 126px) / .92 var(--display)',
    to: '500 clamp(30px, 4vw, 50px) / 1.12 var(--display)'
  },
  // .company-intro-copy h2
  {
    from: '500 clamp(49px, 5vw, 76px) / .98 var(--display)',
    to: '500 clamp(24px, 2.8vw, 36px) / 1.18 var(--display)'
  },
  // .company-leader-copy h2
  {
    from: '500 clamp(47px, 5.4vw, 82px) / .96 var(--display)',
    to: '500 clamp(24px, 2.8vw, 36px) / 1.18 var(--display)'
  },
  // .company-section-heading h2
  {
    from: '500 clamp(49px, 6vw, 90px) / .95 var(--display)',
    to: '500 clamp(24px, 2.8vw, 36px) / 1.18 var(--display)'
  },
  // .newsroom-hero h1 (main.css)
  {
    from: '500 clamp(61px, 7.2vw, 108px) / .94 var(--display)',
    to: '500 clamp(30px, 4vw, 48px) / 1.14 var(--display)'
  },
  // .jobs-hero h1
  {
    from: '500 clamp(63px, 7.3vw, 110px) / .93 var(--display)',
    to: '500 clamp(30px, 4vw, 48px) / 1.14 var(--display)'
  },
  // .jobs-section-heading h2
  {
    from: '500 clamp(49px, 5.8vw, 88px) / .95 var(--display)',
    to: '500 clamp(24px, 2.8vw, 36px) / 1.18 var(--display)'
  },
  // .jobs-life-copy h2
  {
    from: '500 clamp(49px, 5.6vw, 84px) / .95 var(--display)',
    to: '500 clamp(24px, 2.8vw, 36px) / 1.18 var(--display)'
  },
  // .jobs-cta h2
  {
    from: '500 clamp(58px, 7vw, 105px) / .93 var(--display)',
    to: '500 clamp(26px, 3.4vw, 40px) / 1.16 var(--display)'
  },
  // .contact-hero h1
  {
    from: '500 clamp(105px, 16vw, 245px) / .78 var(--display)',
    to: '500 clamp(32px, 4.2vw, 52px) / 1.1 var(--display)'
  },
  // .contact-section-heading h2
  {
    from: '500 clamp(52px, 6.2vw, 94px) / .94 var(--display)',
    to: '500 clamp(24px, 2.8vw, 36px) / 1.18 var(--display)'
  },
  // .contact-form-intro h2
  {
    from: '500 clamp(54px, 6vw, 90px) / .94 var(--display)',
    to: '500 clamp(24px, 2.8vw, 36px) / 1.18 var(--display)'
  }
];

let mainReplaced = 0;
mainReplacements.forEach(r => {
  if (mainCss.includes(r.from)) {
    mainCss = mainCss.replace(r.from, r.to);
    mainReplaced++;
  } else {
    console.warn('main.css: pattern not found:', r.from);
  }
});
console.log(`main.css: replaced ${mainReplaced} of ${mainReplacements.length} rules.`);

// Also add a unified typography guard to main.css
const typographyGuard = `

/* ==========================================================================
   PRODUCTION TYPOGRAPHY SCALE: GLOBAL HEADING BALANCE GUARDS
   Enforces clean, balanced, and responsive proportions across all screen sizes
   ========================================================================== */
h1, .h1 {
  font-size: clamp(1.85rem, 3.8vw, 2.9rem) !important;
  line-height: 1.15 !important;
  letter-spacing: -0.03em !important;
}
h2, .h2 {
  font-size: clamp(1.45rem, 2.6vw, 2.15rem) !important;
  line-height: 1.22 !important;
  letter-spacing: -0.02em !important;
}
h3, .h3 {
  font-size: clamp(1.18rem, 1.8vw, 1.48rem) !important;
  line-height: 1.3 !important;
  letter-spacing: -0.015em !important;
}
/* Allow hero display titles to have targeted prominence without blowing up */
.hero h1,
.about-hero h1,
.products-hero h1,
.industries-hero h1,
.jobs-hero h1,
.contact-hero h1,
.nr-hero h1,
.company-hero-title h1,
.gryphos-intro h1 {
  font-size: clamp(28px, 4vw, 50px) !important;
  line-height: 1.12 !important;
  letter-spacing: -0.035em !important;
}

/* Section titles */
.section-heading h2,
.product-section-head h2,
.about-section-title h2,
.deployments-heading h2,
.company-section-heading h2,
.jobs-section-heading h2,
.contact-section-heading h2 {
  font-size: clamp(24px, 2.8vw, 36px) !important;
  line-height: 1.2 !important;
}
`;

mainCss += typographyGuard;
fs.writeFileSync('assets/css/main.css', mainCss, 'utf8');

// 2. Update assets/css/about-page.css
let aboutCss = fs.readFileSync('assets/css/about-page.css', 'utf8');
aboutCss = aboutCss.replace(
  '500 clamp(46px, 5.6vw, 82px) / 0.96 var(--display)',
  '500 clamp(30px, 4vw, 50px) / 1.12 var(--display)'
);
aboutCss = aboutCss.replace(
  '500 clamp(38px, 4.8vw, 68px) / 0.98 var(--display)',
  '500 clamp(24px, 2.8vw, 36px) / 1.18 var(--display)'
);
aboutCss = aboutCss.replace(
  '500 clamp(38px, 4.4vw, 62px) / 0.98 var(--display)',
  '500 clamp(24px, 2.8vw, 36px) / 1.18 var(--display)'
);
fs.writeFileSync('assets/css/about-page.css', aboutCss, 'utf8');
console.log('about-page.css updated successfully.');

// 3. Update assets/css/core-products.css
let cpCss = fs.readFileSync('assets/css/core-products.css', 'utf8');
cpCss = cpCss.replace(
  "body[data-page='core'] .gryphos-intro h1 {\n    font: 500 clamp(42px, 4.9vw, 72px) / 0.98 var(--display) !important",
  "body[data-page='core'] .gryphos-intro h1 {\n    font: 500 clamp(30px, 4vw, 48px) / 1.12 var(--display) !important"
);
cpCss = cpCss.replace(
  "body[data-page='products'] .products-hero h1 {\n    font: 500 clamp(54px, 6.4vw, 94px) / 0.94 var(--display) !important",
  "body[data-page='products'] .products-hero h1 {\n    font: 500 clamp(30px, 4vw, 50px) / 1.12 var(--display) !important"
);
fs.writeFileSync('assets/css/core-products.css', cpCss, 'utf8');
console.log('core-products.css updated successfully.');

// 4. Update assets/css/newsroom.css
let nrCss = fs.readFileSync('assets/css/newsroom.css', 'utf8');
nrCss = nrCss.replace(
  'font: 500 clamp(44px, 5.2vw, 76px) / 0.98 var(--display) !important;',
  'font: 500 clamp(30px, 4vw, 48px) / 1.14 var(--display) !important;'
);
fs.writeFileSync('assets/css/newsroom.css', nrCss, 'utf8');
console.log('newsroom.css updated successfully.');
