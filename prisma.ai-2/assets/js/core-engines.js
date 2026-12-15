/* ==========================================================================
   PRISMA AI — Core Algorithm Interactive 7 Visual AI Engines Console
   ========================================================================== */

(function () {
  'use strict';

  const CORE_ENGINES = [
    {
      num: '01',
      code: 'ENGINE // FACE_RECOG',
      title: 'Face Recognition',
      latency: '<28ms',
      accuracy: '99.8%',
      img: 'assets/img/core-assets/engine-1.png',
      description: [
        'Prisma AI’s facial recognition is a technology capable of identifying or verifying a person from a digital image or a video frame from a video source.',
        'Facial recognition can be used for security and access, payment authorization, attendance tracking and many more.'
      ],
      specs: [
        { k: 'MATCH MODES', v: '1:1 Verification & 1:N Watchlist' },
        { k: 'ANTI-SPOOF', v: 'Liveness & Presentation Defense' },
        { k: 'APPLICATIONS', v: 'Airports, Banking KYC, Access Gates' }
      ],
      glyph: '<g><path d="M50 22c18 0 29 13 29 31 0 22-12 39-29 39S21 75 21 53c0-18 11-31 29-31Z"/><path d="M36 51h1M63 51h1M39 70c7 6 15 6 22 0M17 37V20h17M66 20h17v17M83 67v17H66M34 84H17V67"/></g>'
    },
    {
      num: '02',
      code: 'ENGINE // OBJECT_DET',
      title: 'Object Recognition',
      latency: '<24ms',
      accuracy: '99.4%',
      img: 'assets/img/core-assets/engine-2.png',
      description: [
        'Prisma AI’s Object recognition engine can detect and identify objects of various types in images and videos.',
        'The algorithm identifies the shape, size and nature of the object and presents the result i.e., what the object is. Object recognition algorithms can be trained to identify new types of objects in videos and images.',
        'It can be used for security purposes to track baggage or suspicious objects, classifying vehicle type at parking areas, detecting objects for inventory management and a lot more.'
      ],
      specs: [
        { k: 'CAPABILITIES', v: 'Multi-Class Detection & Custom Models' },
        { k: 'TRACKING', v: 'Baggage, Vehicles, Pallets, Defects' },
        { k: 'APPLICATIONS', v: 'Airports, Warehouses, Manufacturing' }
      ],
      glyph: '<g><path d="m50 18 28 16v32L50 82 22 66V34l28-16Z"/><path d="m22 34 28 16 28-16M50 50v32M14 27V14h13M73 14h13v13M86 73v13H73M27 86H14V73"/></g>'
    },
    {
      num: '03',
      code: 'ENGINE // IMAGE_CLS',
      title: 'Image Recognition',
      latency: '<20ms',
      accuracy: '99.6%',
      img: 'assets/img/core-assets/engine-3.png',
      description: [
        'The image recognition engine identifies the type of element in the image and presents the result i.e., whether it is a person, object, animal etc.',
        'Image recognition technology can be implemented in various industries and has the potential to revolutionize those industries by providing accurate and efficient ways to analyze and understand visual information, leading to improved decision-making and innovative applications.'
      ],
      specs: [
        { k: 'PROCESSING', v: 'Scene, Entity & Taxonomy Classification' },
        { k: 'THROUGHPUT', v: 'Batch Archive & Real-Time Still Feeds' },
        { k: 'APPLICATIONS', v: 'Media Archival, Artwork Recovery, QA' }
      ],
      glyph: '<g><rect x="17" y="19" width="66" height="62" rx="2"/><circle cx="62" cy="39" r="7"/><path d="m23 70 18-18 12 11 8-7 16 14M10 31V12h19M71 12h19v19M90 69v19H71M29 88H10V69"/></g>'
    },
    {
      num: '04',
      code: 'ENGINE // NEURAL_OCR',
      title: 'OCR',
      latency: '<26ms',
      accuracy: '99.5%',
      img: 'assets/img/core-assets/engine-4.png',
      description: [
        'Prisma AI’s OCR engine executes and transmutes the most complex forms of any article to the simplest form. Powered by the precision of Artificial Intelligence, it identifies different characters and converts them into readable form.',
        'It also extracts text from an image, video, or document and may include handwriting, license plates, or documents of various kinds.'
      ],
      specs: [
        { k: 'INPUTS', v: 'License Plates, Passports, Handwriting' },
        { k: 'RESILIENCE', v: 'Skewed, Low-Light & Motion Frames' },
        { k: 'APPLICATIONS', v: 'ANPR, Banking Docs, Container Yard' }
      ],
      glyph: '<g><path d="M25 13h37l14 14v60H25V13Z"/><path d="M62 13v15h14M36 43h30M36 55h30M36 67h20M13 30V13h17M70 87h17V70"/></g>'
    },
    {
      num: '05',
      code: 'ENGINE // POSE_EST',
      title: 'Body Pose Estimation',
      latency: '<29ms',
      accuracy: '99.2%',
      img: 'assets/img/core-assets/engine-5.png',
      description: [
        'Body Behavioral Analysis is a computer vision-based technology used for understanding human behavior, body gestures, identifying movement and detecting suspicious behavior.'
      ],
      specs: [
        { k: 'SIGNATURES', v: 'Skeletal Keypoints & Gesture Kinematics' },
        { k: 'ALERTS', v: 'Falls, Aggression, Tailgating, Irregular Motion' },
        { k: 'APPLICATIONS', v: 'Exam Integrity, Assisted Care, Catering QA' }
      ],
      glyph: '<g><circle cx="50" cy="20" r="9"/><path d="M50 29v28M50 39 31 52M50 39l19 13M50 57 36 83M50 57l15 26M20 23V11h13M67 11h13v12M80 77v12H67M33 89H20V77"/></g>'
    },
    {
      num: '06',
      code: 'ENGINE // BIOMETRIC',
      title: 'Biometric',
      latency: '<22ms',
      accuracy: '99.9%',
      img: 'assets/img/core-assets/engine-6.png',
      description: [
        'Biometrics are used as a form of identification and access control. Biometrics technology is used to measure and analyze physical characteristics such as fingerprints and iris scans to name a few.',
        'Prisma’s Biometric engine is specially designed to deliver accurate outputs. Biometrics can be used in various sectors for different purposes.'
      ],
      specs: [
        { k: 'MODALITIES', v: 'Face, Iris, Fingerprint & Multi-Factor' },
        { k: 'TRUST', v: 'VAPT Certified Zero-Trust Match Pipeline' },
        { k: 'APPLICATIONS', v: 'National ID, Vault Access, Stadium Ticketing' }
      ],
      glyph: '<g><path d="M29 72c0-16 5-41 21-41s21 25 21 41M38 78c0-16 2-35 12-35s12 19 12 35M47 81c0-12 0-26 3-26s3 14 3 26M21 64c0-27 10-46 29-46s29 19 29 46M17 31V14h17M66 14h17v17M83 69v17H66M34 86H17V69"/></g>'
    },
    {
      num: '07',
      code: 'ENGINE // VIDEO_AI',
      title: 'Video Recognition',
      latency: '<30ms',
      accuracy: '99.7%',
      img: 'assets/img/core-assets/engine-7.png',
      description: [
        'Video Recognition engine is capable of identifying various elements such as objects, people, animals, incidents, within any live or recorded video easily deducing the type of each element.',
        'This is very useful for identifying and tracking down lost or misplaced objects or pets, finding specific people or those who are deemed suspicious, and locations where any incident takes place.'
      ],
      specs: [
        { k: 'STREAMS', v: 'Live RTSP & Forensic Video Indexing' },
        { k: 'CONTINUITY', v: 'Cross-Camera Multi-Feed Re-Identification' },
        { k: 'APPLICATIONS', v: 'Highways, Airports, Campus & Smart Cities' }
      ],
      glyph: '<g><rect x="14" y="20" width="72" height="60" rx="2"/><path d="m43 39 23 11-23 12V39ZM14 33h72M14 68h72"/></g>'
    }
  ];

  function initCoreConsole() {
    const navEl = document.getElementById('coreEngineNav');
    const numEl = document.getElementById('coreEngineNum');
    const codeEl = document.getElementById('coreEngineCode');
    const titleEl = document.getElementById('coreEngineTitle');
    const descEl = document.getElementById('coreEngineDesc');
    const specsEl = document.getElementById('coreEngineSpecs');
    const glyphEl = document.getElementById('coreEngineGlyph');
    const imgEl = document.getElementById('coreEngineImg');
    const latencyEl = document.getElementById('coreEngineLatency');
    const accuracyEl = document.getElementById('coreEngineAccuracy');
    const prevBtn = document.getElementById('corePrevBtn');
    const nextBtn = document.getElementById('coreNextBtn');

    if (!navEl || !titleEl) return;

    let current = 0;
    const stageCard = titleEl.closest('.ns-card');

    function render(idx, animate = true) {
      current = (idx + CORE_ENGINES.length) % CORE_ENGINES.length;
      const item = CORE_ENGINES[current];

      const applyContent = () => {
        numEl.textContent = `${item.num} / 0${CORE_ENGINES.length}`;
        codeEl.textContent = item.code;
        titleEl.textContent = item.title;
        descEl.innerHTML = item.description.map((p) => `<p class="mb-2" style="color: var(--text-muted); line-height: 1.7;">${p}</p>`).join('');
        specsEl.innerHTML = item.specs
          .map((s) => `<div class="ns-spec-row"><span class="ns-spec-key">${s.k}</span><span class="ns-spec-val">${s.v}</span></div>`)
          .join('');
        glyphEl.innerHTML = item.glyph;
        if (imgEl) {
          imgEl.src = item.img;
          imgEl.alt = item.title;
        }
        if (latencyEl) latencyEl.textContent = item.latency;
        if (accuracyEl) accuracyEl.textContent = item.accuracy;

        navEl.querySelectorAll('button').forEach((btn, i) => {
          btn.classList.toggle('is-active', i === current);
        });
      };

      if (!animate || !stageCard || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        applyContent();
        return;
      }

      stageCard.style.transition = 'opacity 0.2s ease, transform 0.28s cubic-bezier(0.16, 1, 0.3, 1)';
      stageCard.style.opacity = '0.35';
      stageCard.style.transform = 'translateY(8px)';
      setTimeout(() => {
        applyContent();
        requestAnimationFrame(() => {
          stageCard.style.opacity = '1';
          stageCard.style.transform = 'translateY(0)';
        });
      }, 130);
    }

    CORE_ENGINES.forEach((item, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ns-console-btn';
      btn.innerHTML = `<span class="font-mono small">${item.num}</span> <span>${item.title}</span> <i class="bi bi-arrow-right ms-auto"></i>`;
      btn.addEventListener('click', () => render(i));
      navEl.appendChild(btn);
    });

    if (prevBtn) prevBtn.addEventListener('click', () => render(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => render(current + 1));

    render(0);
  }

  document.addEventListener('DOMContentLoaded', initCoreConsole);
})();
