/* ==========================================================================
   Prisma AI — Interactive Page Modules (Vanilla JavaScript)
   - Homepage 4-Engine GRYPHOS Console Switcher
   - Core Algorithm 7-Engine Interactive Stage & Rail Controls
   - Industries Deployment Horizontal Rail Controls
   - Contact Interactive Global Node Map & Reduced Motion Video Fallback
   - Demo & Contact Form Validation & Feedback
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Homepage — Interactive GRYPHOS® 4 Core Engines Console
     ------------------------------------------------------------------------ */
  const HOME_ENGINES = [
    {
      name: 'Face Engine',
      label: 'Identity intelligence',
      copy: 'High-fidelity facial detection and matching across complex, real-world environments—built for speed, scale and responsible deployment.',
      image: 'https://images.unsplash.com/photo-1695902173528-0b15104c4554?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=1600',
      metrics: [
        ['FACIAL LANDMARKS', 'MAPPED'],
        ['MATCHING PIPELINE', 'READY'],
        ['FACE VECTOR', 'GENERATED']
      ],
      detectionHTML: `
        <div class="engine-detection face-detection" aria-hidden="true">
          <span>FACIAL LANDMARKS · MAPPED</span>
          <i></i><i></i><i></i>
        </div>`
    },
    {
      name: 'Object Engine',
      label: 'Spatial intelligence',
      copy: 'Detect, classify and track people, vehicles and assets across cameras to understand journeys, interactions and anomalies.',
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=1600',
      metrics: [
        ['OBJECT STATE', 'TRACKED'],
        ['SPATIAL CONTEXT', 'INDEXED'],
        ['JOURNEY GRAPH', 'ACTIVE']
      ],
      detectionHTML: `
        <div class="engine-detection object-detection" aria-hidden="true">
          <span class="detection-box vehicle-a">VEHICLE · TRACKED</span>
          <span class="detection-box vehicle-b">VEHICLE · TRACKED</span>
          <span class="tracking-path"></span>
        </div>`
    },
    {
      name: 'OCR Engine',
      label: 'Text intelligence',
      copy: 'Read license plates, container codes and contextual text in motion, across low light, skewed angles and challenging conditions.',
      image: 'https://images.unsplash.com/photo-1606964212858-c215029db704?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=1600',
      metrics: [
        ['TEXT REGIONS', 'LOCATED'],
        ['CHARACTERS', 'EXTRACTED'],
        ['CONTEXT', 'INDEXED']
      ],
      detectionHTML: `
        <div class="engine-detection ocr-detection" aria-hidden="true">
          <span class="ocr-box ocr-one">ONE</span>
          <span class="ocr-box ocr-hapag">HAPAG-LLOYD</span>
          <div class="ocr-result">
            <small>EXTRACTED TEXT</small>
            <strong>ONE</strong>
            <strong>HAPAG-LLOYD</strong>
            <span>CONTAINER MARKINGS</span>
          </div>
        </div>`
    },
    {
      name: 'Decision Science',
      label: 'Outcome intelligence',
      copy: 'Fuse visual evidence with enterprise data to surface risk, automate workflows and recommend the next best action.',
      image: 'https://images.unsplash.com/photo-1708807472445-d33589e6b090?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=1600',
      metrics: [
        ['VISUAL SIGNALS', 'FUSED'],
        ['OPERATIONAL CONTEXT', 'APPLIED'],
        ['WORKFLOW', 'READY']
      ],
      detectionHTML: `
        <div class="engine-detection decision-detection" aria-hidden="true">
          <i></i><i></i><i></i>
          <span>CONTEXT FUSION · ACTIVE</span>
        </div>`
    }
  ];

  function initHomeEngineConsole() {
    const tabs = document.querySelectorAll('#homeEngineTabs button');
    const visual = document.getElementById('homeEngineVisual');
    const imgEl = document.getElementById('homeEngineImg');
    const detectionMount = document.getElementById('homeEngineDetection');
    const metricsMount = document.getElementById('homeEngineMetrics');
    const eyebrowEl = document.getElementById('homeEngineEyebrow');
    const titleEl = document.getElementById('homeEngineTitle');
    const copyEl = document.getElementById('homeEngineCopy');

    if (!tabs.length || !visual) return;

    function selectEngine(index) {
      const data = HOME_ENGINES[index];
      if (!data) return;

      tabs.forEach((btn, i) => {
        const isActive = i === index;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      visual.classList.remove('is-switching');
      void visual.offsetWidth;
      visual.classList.add('is-switching');

      if (imgEl) {
        imgEl.src = data.image;
        imgEl.alt = `${data.name} demonstration`;
      }
      if (detectionMount) {
        detectionMount.innerHTML = data.detectionHTML;
      }
      if (metricsMount) {
        metricsMount.innerHTML = data.metrics
          .map(([k, v]) => `<div><span>${k}</span><strong>${v}</strong></div>`)
          .join('');
      }
      if (eyebrowEl) {
        eyebrowEl.textContent = `Engine 0${index + 1}`;
      }
      if (titleEl) {
        titleEl.textContent = data.name;
      }
      if (copyEl) {
        copyEl.textContent = data.copy;
      }
    }

    tabs.forEach((btn, idx) => {
      btn.addEventListener('click', () => selectEngine(idx));
    });
  }

  /* ------------------------------------------------------------------------
     2. Core Algorithm — Interactive 7 Visual AI Engines Stage
     ------------------------------------------------------------------------ */
  const CORE_ENGINES = [
    {
      title: 'Face Recognition',
      description: 'Prisma AI’s facial recognition is a technology capable of identifying or verifying a person from a digital image or a video frame from a video source.\n\nFacial recognition can be used for security and access, payment authorization, attendance tracking and many more.',
      glyph: `<g><path d="M50 22c18 0 29 13 29 31 0 22-12 39-29 39S21 75 21 53c0-18 11-31 29-31Z"/><path d="M36 51h1M63 51h1M39 70c7 6 15 6 22 0M17 37V20h17M66 20h17v17M83 67v17H66M34 84H17V67"/></g>`
    },
    {
      title: 'Object Recognition',
      description: 'Prisma AI’s Object recognition engine can detect and identify objects of various types in images and videos.\n\nThe algorithm identifies the shape, size and nature of the object and presents the result i.e., what the object is. Object recognition algorithms can be trained to identify new types of objects in videos and images.\n\nIt can be used for security purposes to track baggage or suspicious objects, classifying vehicle type at parking areas, detecting objects for inventory management and a lot more.',
      glyph: `<g><path d="m50 18 28 16v32L50 82 22 66V34l28-16Z"/><path d="m22 34 28 16 28-16M50 50v32M14 27V14h13M73 14h13v13M86 73v13H73M27 86H14V73"/></g>`
    },
    {
      title: 'Image Recognition',
      description: 'The image recognition engine identifies the type of element in the image and presents the result i.e., whether it is a person, object, animal etc.\n\nImage recognition technology can be implemented in various industries and has the potential to revolutionize those industries by providing accurate and efficient ways to analyze and understand visual information, leading to improved decision-making and innovative applications.',
      glyph: `<g><rect x="17" y="19" width="66" height="62" rx="2"/><circle cx="62" cy="39" r="7"/><path d="m23 70 18-18 12 11 8-7 16 14M10 31V12h19M71 12h19v19M90 69v19H71M29 88H10V69"/></g>`
    },
    {
      title: 'OCR',
      description: 'Prisma AI’s OCR engine executes and transmutes the most complex forms of any article to the simplest form. Powered by the precision of Artificial Intelligence, it identifies different characters and converts them into readable form.\n\nIt also extracts text from an image, video, or document and may include handwriting, license plates, or documents of various kinds.',
      glyph: `<g><path d="M25 13h37l14 14v60H25V13Z"/><path d="M62 13v15h14M36 43h30M36 55h30M36 67h20M13 30V13h17M70 87h17V70"/></g>`
    },
    {
      title: 'Body Pose Estimation',
      description: 'Body Behavioral Analysis is a computer vision-based technology used for understanding human behavior, body gestures, identifying movement and detecting suspicious behavior.',
      glyph: `<g><circle cx="50" cy="20" r="9"/><path d="M50 29v28M50 39 31 52M50 39l19 13M50 57 36 83M50 57l15 26M20 23V11h13M67 11h13v12M80 77v12H67M33 89H20V77"/></g>`
    },
    {
      title: 'Biometric',
      description: 'Biometrics are used as a form of identification and access control. Biometrics technology is used to measure and analyze physical characteristics such as fingerprints and iris scans to name a few.\n\nPrisma’s Biometric engine is specially designed to deliver accurate outputs. Biometrics can be used in various sectors for different purposes.',
      glyph: `<g><path d="M29 72c0-16 5-41 21-41s21 25 21 41M38 78c0-16 2-35 12-35s12 19 12 35M47 81c0-12 0-26 3-26s3 14 3 26M21 64c0-27 10-46 29-46s29 19 29 46M17 31V14h17M66 14h17v17M83 69v17H66M34 86H17V69"/></g>`
    },
    {
      title: 'Video Recognition',
      description: 'Video Recognition engine is capable of identifying various elements such as objects, people, animals, incidents, within any live or recorded video easily deducing the type of each element.\n\nThis is very useful for identifying and tracking down lost or misplaced objects or pets, finding specific people or those who are deemed suspicious, and locations where any incident takes place.',
      glyph: `<g><rect x="14" y="20" width="72" height="60" rx="2"/><path d="m43 39 23 11-23 12V39ZM14 33h72M14 68h72"/></g>`
    }
  ];

  function initCoreEngineConsole() {
    const indexRail = document.getElementById('coreEngineIndex');
    const stage = document.getElementById('coreEngineStage');
    const glyphSvg = document.getElementById('coreEngineGlyph');
    const numEl = document.getElementById('coreEngineNumber');
    const titleEl = document.getElementById('coreEngineTitle');
    const descEl = document.getElementById('coreEngineDesc');
    const prevBtn = document.getElementById('corePrevBtn');
    const nextBtn = document.getElementById('coreNextBtn');

    if (!indexRail || !stage) return;

    const buttons = indexRail.querySelectorAll('button');
    let currentIdx = 0;

    function selectCoreEngine(idx) {
      currentIdx = (idx + CORE_ENGINES.length) % CORE_ENGINES.length;
      const item = CORE_ENGINES[currentIdx];

      buttons.forEach((b, i) => b.classList.toggle('active', i === currentIdx));

      stage.classList.remove('is-switching');
      void stage.offsetWidth;
      stage.classList.add('is-switching');

      if (glyphSvg) glyphSvg.innerHTML = item.glyph;
      if (numEl) numEl.textContent = String(currentIdx + 1).padStart(2, '0');
      if (titleEl) titleEl.textContent = item.title;
      if (descEl) descEl.textContent = item.description;
    }

    buttons.forEach((btn, idx) => {
      btn.addEventListener('click', () => selectCoreEngine(idx));
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        indexRail.scrollBy({ left: -320, behavior: 'smooth' });
        selectCoreEngine(currentIdx - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        indexRail.scrollBy({ left: 320, behavior: 'smooth' });
        selectCoreEngine(currentIdx + 1);
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Industries — Deployment Horizontal Rail Controls
     ------------------------------------------------------------------------ */
  function initDeploymentRail() {
    const rail = document.getElementById('deploymentRail');
    const prevBtn = document.getElementById('deployPrevBtn');
    const nextBtn = document.getElementById('deployNextBtn');
    if (!rail) return;

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        rail.scrollBy({ left: -430, behavior: 'smooth' });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        rail.scrollBy({ left: 430, behavior: 'smooth' });
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Contact Page — Interactive Map Markers & Reduced Motion Video Fallback
     ------------------------------------------------------------------------ */
  function initContactMap() {
    const markers = document.querySelectorAll('.contact-map-marker');
    if (markers.length) {
      markers.forEach((marker) => {
        marker.addEventListener('click', () => {
          markers.forEach((m) => m.classList.remove('is-active'));
          marker.classList.add('is-active');
        });
      });
    }

    const earthVideo = document.getElementById('contactEarthVideo');
    if (earthVideo && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      earthVideo.pause();
    }
  }

  /* ------------------------------------------------------------------------
     5. Forms — Request a Demo & Contact Form Validation + Feedback
     ------------------------------------------------------------------------ */
  function initForms() {
    document.querySelectorAll('form[data-prisma-form]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }
        const statusEl = form.querySelector('[data-form-status]');
        const submitBtnText = form.querySelector('button[type="submit"] span:first-child');
        const originalText = submitBtnText ? submitBtnText.textContent : '';

        if (submitBtnText) {
          submitBtnText.textContent = form.dataset.successLabel || 'Request received';
        }
        if (statusEl) {
          statusEl.classList.remove('is-hidden');
        }
        form.reset();

        if (submitBtnText) {
          setTimeout(() => {
            submitBtnText.textContent = originalText;
          }, 5000);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Important Notice Popup Modal (index.html only)
     ------------------------------------------------------------------------ */
  function initImportantNoticeModal() {
    const noticeModal = document.getElementById('prismaNoticeModal');
    if (!noticeModal) return;

    const closeBtn = document.getElementById('noticeModalClose');

    function openNotice() {
      noticeModal.classList.add('is-open');
      noticeModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeNotice() {
      noticeModal.classList.remove('is-open');
      noticeModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    // Auto-open whenever a visitor opens or reloads index.html
    requestAnimationFrame(() => {
      openNotice();
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeNotice);
    }

    noticeModal.addEventListener('click', (e) => {
      if (e.target === noticeModal) {
        closeNotice();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && noticeModal.classList.contains('is-open')) {
        closeNotice();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHomeEngineConsole();
    initCoreEngineConsole();
    initDeploymentRail();
    initContactMap();
    initForms();
    initImportantNoticeModal();
  });
})();
