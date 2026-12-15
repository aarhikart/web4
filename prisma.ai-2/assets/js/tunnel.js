/* ==========================================================================
   PRISMA AI — 3D Curved Architectural Wireframe Corridor (Reference Video Match)
   Subdivided UV-mapped 3D wall/floor/ceiling exhibits + live translucent overlay
   ========================================================================== */

(function () {
  'use strict';

  const EXHIBITS = [
    {
      id: 'gryphos-platform',
      num: '01',
      railLabel: 'PRISMA / GRYPHOS',
      kicker: 'PLATFORM ARCHITECTURE // 01',
      accent: '#38bdf8',
      title: 'Prisma Intelligence',
      subtitle: 'Transforming every camera into an intelligent decision system',
      description:
        'Enterprise Visual AI operating layer connecting live CCTV, IP cameras, edge nodes, and cloud compute into a 7-stage visual inference pipeline — Visual Input to Real-Time Output.',
      image: 'assets/img/core-assets/gryphos.png',
      surface: 'right',
      link: 'core-algorithm.html',
      linkLabel: 'View the platform',
      specs: [
        { k: 'CORE ENGINES', v: '7 Proprietary Neural Cores' },
        { k: 'DEPLOYMENTS', v: '125+ Enterprise Sites · 425k+ Cameras' },
        { k: 'GLOBAL SCALE', v: '06 Continents · $260M+ Contracts' }
      ]
    },
    {
      id: 'gryfas-identity',
      num: '02',
      railLabel: 'GRYFAS ENGINE',
      kicker: 'FINANCIAL AUTH // 2026',
      accent: '#f43f5e',
      title: 'GryFAS',
      subtitle: 'For Banking & Transaction Security',
      description:
        'Walk-through facial authentication engineered for ATMs, branches, and digital payments — combining active & passive liveness with real-time spoof and intrusion detection.',
      image: 'assets/img/products-assets/gryfas-visual.jpg',
      surface: 'ceiling',
      link: 'gryfas.html',
      linkLabel: 'View the project',
      specs: [
        { k: 'MEDIUM', v: '1:N & 1:1 Facial Biometrics' },
        { k: 'LIVENESS', v: 'Active + Passive Anti-Spoof' },
        { k: 'DEPLOYMENT', v: 'ATMs, Online Banking & Vaults' }
      ]
    },
    {
      id: 'gryscan-anpr',
      num: '03',
      railLabel: 'GRYSCAN VISION',
      kicker: 'AVIATION & BSM // 2026',
      accent: '#fb923c',
      title: 'GrySCAN',
      subtitle: 'For International Airports & Customs',
      description:
        'One connected intelligence layer from suspicious bag detection to boarding-pass profiling at BSM and red channels, delivering instant officer push alerts.',
      image: 'assets/img/products-assets/gryscan-visual.jpg',
      surface: 'floor',
      link: 'gryscan.html',
      linkLabel: 'View the project',
      specs: [
        { k: 'MEDIUM', v: 'X-Ray Vision & Facial Profiling' },
        { k: 'WORKFLOW', v: 'Baggage Security Module (BSM)' },
        { k: 'ALERTS', v: 'Real-Time Mobile Officer Sync' }
      ]
    },
    {
      id: 'grysec-perimeter',
      num: '04',
      railLabel: 'GRYSEC DEFENSE',
      kicker: 'ACCESS CONTROL // 2026',
      accent: '#22d3ee',
      title: 'GrySEC',
      subtitle: 'For Server Rooms & High-Security Vaults',
      description:
        'Face-first perimeter security eliminating vulnerable passwords across server infrastructure, bank vaults, domain access, and automated workforce attendance.',
      image: 'assets/img/products-assets/grysec-visual.jpg',
      surface: 'left',
      link: 'grysec.html',
      linkLabel: 'View the project',
      specs: [
        { k: 'MEDIUM', v: 'Biometric & Gesture Auth' },
        { k: 'SCOPE', v: 'Server Access, Vaults & Doors' },
        { k: 'SECURITY', v: 'VAPT Audited Zero-Trust Core' }
      ]
    },
    {
      id: 'veri5-ticketing',
      num: '05',
      railLabel: 'VERI5 IDV',
      kicker: 'IDENTITY VERIFICATION // 2026',
      accent: '#a78bfa',
      title: 'Veri5',
      subtitle: 'For Jaipur Pink Panthers & Global KYC',
      description:
        'Eight-channel verification uniting live facial recognition, document checks, gesture liveness, and touchless Face-As-A-Ticket stadium entry under one second.',
      image: 'assets/img/products-assets/veri5-visual.jpg',
      surface: 'floor',
      link: 'veri5.html',
      linkLabel: 'View the project',
      specs: [
        { k: 'MEDIUM', v: '8-Channel Contactless IDV' },
        { k: 'THROUGHPUT', v: 'Walk-Through Venue Turnstiles' },
        { k: 'PROVEN AT', v: 'Pro Kabaddi League Stadiums' }
      ]
    },
    {
      id: 'command-console',
      num: '06',
      railLabel: 'WEB DASHBOARD',
      kicker: 'API ORCHESTRATION // 230+ APIS',
      accent: '#10b981',
      title: 'Gryphos Cloud',
      subtitle: 'For Unified Telemetry & Model Retraining',
      description:
        'Sub-50ms inference console connecting 7 proprietary visual AI engines, live decision triggers, and continuous feedback loops on-premise or in private cloud.',
      image: 'assets/img/core-assets/dashboard.png',
      surface: 'left',
      link: 'core-algorithm.html#engines',
      linkLabel: 'Explore Core Engines',
      specs: [
        { k: 'API SUITE', v: '230+ Production Visual APIs' },
        { k: 'LATENCY', v: '<30ms GPU Stream Inference' },
        { k: 'ARCHITECTURE', v: 'On-Premise / Air-Gapped / Cloud' }
      ]
    },
    {
      id: 'aviation-hubs',
      num: '07',
      railLabel: 'AVIATION HUBS',
      kicker: 'SMART AIRPORTS // ASIA & EUROPE',
      accent: '#3b82f6',
      title: 'Aviation Hubs',
      subtitle: 'For Leading International Airport Groups',
      description:
        'Proactive passenger assistance using body posture estimation alongside visa-to-face walk-through gates across GMR, Aerocity, Adani, and Asian terminals.',
      image: 'assets/img/industries-assets/asian-airport-group.jpg',
      surface: 'right',
      link: 'industries.html#aviation',
      linkLabel: 'Explore Verticals',
      specs: [
        { k: 'CUSTOMERS', v: 'GMR, Adani, Aerocity, IndiGo' },
        { k: 'CAPABILITY', v: 'Posture Care & Boarding Auth' },
        { k: 'FOOTPRINT', v: 'Asia Pacific & Western Europe' }
      ]
    },
    {
      id: 'highway-corridors',
      num: '08',
      railLabel: 'HIGHWAY SYSTEMS',
      kicker: 'INFRASTRUCTURE // EUROPE',
      accent: '#f59e0b',
      title: 'Highway Telemetry',
      subtitle: 'For National Motorway Operators',
      description:
        'High-speed ANPR and automated traffic enforcement across one of Europe’s largest national highway systems — catching speeding, stalls, and lane violations.',
      image: 'assets/img/industries-assets/european-highway-group.jpg',
      surface: 'floor',
      link: 'case-studies.html#case-study-11',
      linkLabel: 'View Case Study',
      specs: [
        { k: 'MEDIUM', v: 'High-Speed ANPR & Trajectory' },
        { k: 'RESILIENCE', v: 'Night, Rain & Fog Ready' },
        { k: 'PLACE', v: 'European National Highways' }
      ]
    },
    {
      id: 'bfsi-security',
      num: '09',
      railLabel: 'BANKING SECURITY',
      kicker: 'BFSI // COLOMBIA & LATAM',
      accent: '#ec4899',
      title: 'Transaction Shield',
      subtitle: 'For Columbian & South American Banking',
      description:
        'Adding biometric facial authentication directly onto ATM camera feeds and crypto transaction servers to eliminate card skimming and unauthorized vault access.',
      image: 'assets/img/industries-assets/banking-group.jpg',
      surface: 'ceiling',
      link: 'case-studies.html#case-study-1',
      linkLabel: 'View Case Study',
      specs: [
        { k: 'TECHNOLOGY', v: 'GryFAS + ATM Camera Layer' },
        { k: 'COMPLIANCE', v: 'Auditable Biometric Trail' },
        { k: 'PLACE', v: 'Colombia & South America' }
      ]
    },
    {
      id: 'enterprise-trust',
      num: '10',
      railLabel: 'COMPANY HERITAGE',
      kicker: 'SINGAPORE · GERMANY // EST. 2013',
      accent: '#6366f1',
      title: 'Prisma Heritage',
      subtitle: 'From German Recognition Labs to Global HQ',
      description:
        'Led by Dr. Shreeram Iyer and 12 global executives alongside 5 strategic advisors and 10 alliance partners — honored by AsiaOne as World’s Greatest Brands.',
      image: 'assets/img/about-prisma/hero-banner.png',
      surface: 'left',
      link: 'about.html',
      linkLabel: 'Meet Leadership',
      specs: [
        { k: 'LEADERSHIP', v: '13 Executives · 5 Advisors' },
        { k: 'ECOSYSTEM', v: '39 Enterprise Organizations' },
        { k: 'HEADQUARTERS', v: 'Singapore · 7 Global Offices' }
      ]
    },
    {
      id: 'newsroom-pulse',
      num: '11',
      railLabel: 'NEWSROOM & BLOGS',
      kicker: 'PUBLICATIONS // 54 BRIEFINGS',
      accent: '#14b8a6',
      title: 'Insights & Press',
      subtitle: 'Research Articles, Dispatches & Case Reports',
      description:
        'Explore 10 official press dispatches, 28 international media stories, and 16 technical deep dives covering VAPT resilience, ports, defense, healthcare, and mining.',
      image: 'assets/img/newsroom-assets/press/01.webp',
      surface: 'right',
      link: 'blogs.html',
      linkLabel: 'Enter Newsroom',
      specs: [
        { k: 'PRESS WIRE', v: '10 Official Releases' },
        { k: 'MEDIA', v: '28 Published Stories' },
        { k: 'DEEP DIVES', v: '16 Full Blog Articles' }
      ]
    },
    {
      id: 'careers-contact',
      num: '12',
      railLabel: 'CAREERS & GLOBAL',
      kicker: 'CAREERS // GPTW 2026–2027',
      accent: '#eab308',
      title: 'Join Prisma AI',
      subtitle: 'Engineering Roles Across Mumbai & Worldwide',
      description:
        'Open positions for Sr. DevOps Engineer, .NET Developer, Machine Learning Developer, Senior IT Support, Video Editor, and Executive Assistant.',
      image: 'assets/img/company-assets/culture-main.jpg',
      surface: 'floor',
      link: 'jobs.html',
      linkLabel: 'View Open Roles',
      specs: [
        { k: 'CERTIFICATION', v: 'Great Place To Work 2026–27' },
        { k: 'ACTIVE ROLES', v: '6 Live Openings (Mumbai)' },
        { k: 'NETWORK', v: '4 Global + 19 Partner Offices' }
      ]
    }
  ];

  // Tunnel Half-Dimensions
  const HW = 1.62;
  const HH = 0.98;
  const CORNER_EXP = 0.28; // controls corner softness matching reference video

  function initTunnel() {
    const canvas = document.getElementById('tunnelCanvas');
    const stageEl = document.getElementById('tunnelStage');
    const railEl = document.getElementById('tunnelScrubRail');
    const counterEl = document.getElementById('tunnelCounter');
    const headingEl = document.getElementById('tunnelHeading');
    const ghostEl = document.getElementById('tunnelGhostHeading');
    const metaEl = document.getElementById('tunnelMeta');
    const openPill = document.getElementById('tunnelOpenPill');

    const modalEl = document.getElementById('tunnelDetailModal');
    const modalClose = document.getElementById('tunnelDetailClose');
    const modalImg = document.getElementById('detailImg');
    const modalKicker = document.getElementById('detailKicker');
    const modalTitle = document.getElementById('detailTitle');
    const modalSub = document.getElementById('detailSub');
    const modalDesc = document.getElementById('detailDesc');
    const modalSpecs = document.getElementById('detailSpecs');
    const modalLink = document.getElementById('detailPrimaryLink');
    const modalNext = document.getElementById('detailNextBtn');

    if (!canvas || !stageEl) return;
    const ctx = canvas.getContext('2d');

    const COUNT = EXHIBITS.length;
    const SPACING = 1.65;
    const MAX_Z = (COUNT - 1) * SPACING;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let targetZ = 0;
    let currentZ = 0;
    let activeIdx = -1;
    let detailIdx = 0;
    let isModalOpen = false;
    let hoveredIdx = -1;

    let pointerX = -9999;
    let pointerY = -9999;
    let targetParallaxX = 0;
    let targetParallaxY = 0;
    let parallaxX = 0;
    let parallaxY = 0;

    let isLight = document.documentElement.getAttribute('data-theme') === 'light';
    window.addEventListener('prisma:theme-changed', (e) => {
      isLight = (e.detail && e.detail.theme) === 'light';
    });

    // Preload exhibit images
    const loadedImages = EXHIBITS.map((ex) => {
      const img = new Image();
      img.src = ex.image;
      return img;
    });

    // Build Right Scrub Rail
    const railButtons = [];
    if (railEl) {
      EXHIBITS.forEach((item, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ns-scrub-tick';
        btn.setAttribute('aria-label', `Jump to ${item.num} ${item.title}`);
        btn.innerHTML = `<span class="ns-scrub-label">${item.railLabel}</span><span class="ns-scrub-bar"></span>`;
        btn.addEventListener('click', () => scrollToIndex(idx));
        railEl.appendChild(btn);
        railButtons.push(btn);
      });
    }

    function updateHUD(idx) {
      if (idx === activeIdx) return;
      const prevTitle = headingEl ? headingEl.textContent : '';
      activeIdx = idx;
      const item = EXHIBITS[idx];
      if (!item) return;

      if (counterEl) counterEl.textContent = `${item.num} / ${String(COUNT).padStart(2, '0')}`;

      if (ghostEl && prevTitle && prevTitle !== item.title) {
        ghostEl.textContent = prevTitle;
        ghostEl.style.transition = 'none';
        ghostEl.style.opacity = '0.32';
        ghostEl.style.transform = 'translateY(0)';
        requestAnimationFrame(() => {
          ghostEl.style.transition = 'opacity 0.42s ease, transform 0.42s ease';
          ghostEl.style.opacity = '0';
          ghostEl.style.transform = 'translateY(-14px)';
        });
      }

      if (headingEl) {
        headingEl.textContent = item.title;
      }

      if (metaEl) {
        metaEl.innerHTML = `<i style="background:${item.accent}"></i> ${item.kicker}`;
      }

      railButtons.forEach((b, i) => b.classList.toggle('is-active', i === idx));
    }

    function scrollToIndex(idx) {
      const clamped = Math.max(0, Math.min(COUNT - 1, idx));
      targetZ = clamped * SPACING;
    }

    function openDetailModal(idx) {
      const item = EXHIBITS[idx];
      if (!item || !modalEl) return;
      detailIdx = idx;
      scrollToIndex(idx);

      modalImg.src = item.image;
      modalImg.alt = item.title;
      modalKicker.innerHTML = `<i style="background:${item.accent}"></i> ${item.kicker}`;
      modalTitle.textContent = item.title;
      modalSub.textContent = item.subtitle;
      modalDesc.textContent = item.description;
      modalSpecs.innerHTML = item.specs
        .map((s) => `<div class="ns-spec-row"><span class="ns-spec-key">${s.k}</span><span class="ns-spec-val">${s.v}</span></div>`)
        .join('');
      modalLink.href = item.link;
      modalLink.innerHTML = `${item.linkLabel} <i class="bi bi-arrow-right ms-2"></i>`;

      if (modalNext) {
        const nextItem = EXHIBITS[(idx + 1) % COUNT];
        modalNext.innerHTML = `<small>Next exhibit</small><strong>${nextItem.title}</strong>`;
      }

      modalEl.classList.add('is-open');
      modalEl.setAttribute('aria-hidden', 'false');
      isModalOpen = true;
      if (openPill) openPill.classList.remove('is-visible');
    }

    function closeDetailModal() {
      if (!modalEl) return;
      modalEl.classList.remove('is-open');
      modalEl.setAttribute('aria-hidden', 'true');
      isModalOpen = false;
    }

    if (modalClose) modalClose.addEventListener('click', closeDetailModal);
    if (modalEl) {
      modalEl.addEventListener('click', (e) => {
        if (e.target === modalEl) closeDetailModal();
      });
    }
    if (modalNext) {
      modalNext.addEventListener('click', () => openDetailModal((detailIdx + 1) % COUNT));
    }
    if (headingEl) {
      headingEl.addEventListener('click', () => openDetailModal(Math.max(0, activeIdx)));
    }
    const prevBtn = document.getElementById('tunnelPrevBtn');
    const nextBtn = document.getElementById('tunnelNextBtn');
    const inspectBtn = document.getElementById('tunnelInspectBtn');
    if (prevBtn) prevBtn.addEventListener('click', () => scrollToIndex(Math.max(0, activeIdx) - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => scrollToIndex(Math.max(0, activeIdx) + 1));
    if (inspectBtn) inspectBtn.addEventListener('click', () => openDetailModal(Math.max(0, activeIdx)));

    // Wheel scrolling
    window.addEventListener(
      'wheel',
      (e) => {
        if (isModalOpen) return;
        const overlayOpen = document.getElementById('nsIndexOverlay')?.classList.contains('is-open');
        const bsModalOpen = document.body.classList.contains('modal-open');
        if (overlayOpen || bsModalOpen) return;
        const delta = (e.deltaY + e.deltaX) * 0.0028;
        targetZ = Math.max(0, Math.min(MAX_Z, targetZ + delta));
      },
      { passive: true }
    );

    // Keyboard controls
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isModalOpen) {
        closeDetailModal();
        return;
      }
      if (isModalOpen) {
        if (e.key === 'ArrowRight') openDetailModal((detailIdx + 1) % COUNT);
        if (e.key === 'ArrowLeft') openDetailModal((detailIdx - 1 + COUNT) % COUNT);
        return;
      }
      const overlayOpen = document.getElementById('nsIndexOverlay')?.classList.contains('is-open');
      if (overlayOpen || document.body.classList.contains('modal-open')) return;

      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
        scrollToIndex(activeIdx + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
        scrollToIndex(activeIdx - 1);
      } else if (e.key === 'Enter' && activeIdx >= 0) {
        openDetailModal(activeIdx);
      }
    });

    // Pointer Drag & Hit Testing
    let isDragging = false;
    let movedDuringDrag = false;
    let dragStartY = 0;
    let dragStartZ = 0;

    stageEl.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button, a, .ns-header, .ns-tunnel-hud-bottom, .ns-scrub-rail')) return;
      isDragging = true;
      movedDuringDrag = false;
      dragStartY = e.clientY;
      dragStartZ = targetZ;
    });

    window.addEventListener('pointermove', (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      targetParallaxX = (e.clientX / width - 0.5) * 2;
      targetParallaxY = (e.clientY / height - 0.5) * 2;
      if (!isDragging || isModalOpen) return;
      const dy = dragStartY - e.clientY;
      if (Math.abs(dy) > 5) movedDuringDrag = true;
      targetZ = Math.max(0, Math.min(MAX_Z, dragStartZ + dy * 0.0075));
    });

    window.addEventListener('pointerup', () => {
      if (isDragging && !movedDuringDrag && hoveredIdx >= 0 && !isModalOpen) {
        openDetailModal(hoveredIdx);
      }
      isDragging = false;
    });

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.addEventListener('resize', resize);
    resize();

    // Curved Gallery Corridor Spine
    function curveOffset(relZ) {
      const t = Math.max(0, relZ);
      const bendX = Math.sin(t * 0.38 + currentZ * 0.19) * 0.25 * t;
      const bendY = Math.cos(t * 0.30 + currentZ * 0.14) * 0.085 * t;
      return {
        x: bendX - parallaxX * 0.075 * t,
        y: bendY - parallaxY * 0.055 * t
      };
    }

    // Soft-Corner Superellipse Cross Section Matching Reference Video Corridor
    function corridorPoint(theta) {
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      const scaleW = width < 768 ? HW * 0.78 : HW;
      const scaleH = width < 768 ? HH * 0.92 : HH;
      return {
        wx: Math.sign(cosT) * Math.pow(Math.abs(cosT), CORNER_EXP) * scaleW,
        wy: Math.sign(sinT) * Math.pow(Math.abs(sinT), CORNER_EXP) * scaleH
      };
    }

    // Map planar (surface, u in [-1, 1]) directly onto exact tunnel wall/floor/ceiling coords
    function surfacePoint(surface, u, relZ) {
      const scaleW = width < 768 ? HW * 0.78 : HW;
      const scaleH = width < 768 ? HH * 0.92 : HH;
      let wx = 0;
      let wy = 0;
      if (surface === 'right') {
        wx = scaleW * 0.985;
        wy = u * scaleH * 0.72;
      } else if (surface === 'left') {
        wx = -scaleW * 0.985;
        wy = -u * scaleH * 0.72;
      } else if (surface === 'ceiling') {
        wx = -u * scaleW * 0.70;
        wy = -scaleH * 0.985;
      } else {
        // floor
        wx = u * scaleW * 0.70;
        wy = scaleH * 0.985;
      }
      return project(wx, wy, relZ);
    }

    function project(wx, wy, relZ) {
      const z = Math.max(0.18, relZ + 1.0);
      const focal = Math.min(width, height) * 0.78;
      const off = curveOffset(relZ);
      return {
        x: width * 0.5 + ((wx + off.x) / z) * focal,
        y: height * 0.5 + ((wy + off.y) / z) * focal,
        z
      };
    }

    // Draw affine-mapped textured triangle with tiny edge overlap to eliminate seam gaps
    function drawTexturedTriangle(img, sx0, sy0, sx1, sy1, sx2, sy2, u0, v0, u1, v1, u2, v2, iw, ih) {
      const cx = (sx0 + sx1 + sx2) / 3;
      const cy = (sy0 + sy1 + sy2) / 3;
      function dilate(x, y) {
        const dx = x - cx;
        const dy = y - cy;
        const len = Math.hypot(dx, dy) || 1;
        return [x + (dx / len) * 0.7, y + (dy / len) * 0.7];
      }
      const [dx0, dy0] = dilate(sx0, sy0);
      const [dx1, dy1] = dilate(sx1, sy1);
      const [dx2, dy2] = dilate(sx2, sy2);

      const px0 = u0 * iw;
      const py0 = v0 * ih;
      const px1 = u1 * iw;
      const py1 = v1 * ih;
      const px2 = u2 * iw;
      const py2 = v2 * ih;

      const denom = px0 * (py1 - py2) - py0 * (px1 - px2) + (px1 * py2 - px2 * py1);
      if (Math.abs(denom) < 1e-4) return;

      const a = (sx0 * (py1 - py2) - py0 * (sx1 - sx2) + (sx1 * py2 - sx2 * py1)) / denom;
      const b = (sy0 * (py1 - py2) - py0 * (sy1 - sy2) + (sy1 * py2 - sy2 * py1)) / denom;
      const c = (px0 * (sx1 - sx2) - sx0 * (px1 - px2) + (px1 * sx2 - px2 * sx1)) / denom;
      const d = (px0 * (sy1 - sy2) - sy0 * (px1 - px2) + (px1 * sy2 - px2 * sy1)) / denom;
      const e = (px0 * (py1 * sx2 - py2 * sx1) - py0 * (px1 * sx2 - px2 * sx1) + sx0 * (px1 * py2 - px2 * py1)) / denom;
      const f = (px0 * (py1 * sy2 - py2 * sy1) - py0 * (px1 * sy2 - px2 * sy1) + sy0 * (px1 * py2 - px2 * py1)) / denom;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(dx0, dy0);
      ctx.lineTo(dx1, dy1);
      ctx.lineTo(dx2, dy2);
      ctx.closePath();
      ctx.clip();
      ctx.transform(a, b, c, d, e, f);
      ctx.drawImage(img, 0, 0, iw, ih);
      ctx.restore();
    }

    // Ray-casting point in 2D quad
    function pointInPoly(px, py, poly) {
      let inside = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const xi = poly[i].x;
        const yi = poly[i].y;
        const xj = poly[j].x;
        const yj = poly[j].y;
        const intersect = yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-6) + xi;
        if (intersect) inside = !inside;
      }
      return inside;
    }

    const hitQuads = [];

    function renderFrame() {
      ctx.clearRect(0, 0, width, height);

      // 1. Background Gallery Tone (Volumetric Plaster Light OR Obsidian Dark)
      const vanish = project(0, 0, 9.2);
      if (isLight) {
        ctx.fillStyle = '#ebedf2';
        ctx.fillRect(0, 0, width, height);
        const sky = ctx.createRadialGradient(vanish.x, vanish.y, 12, vanish.x, vanish.y, Math.max(width, height) * 0.72);
        sky.addColorStop(0, '#ffffff');
        sky.addColorStop(0.55, '#f5f6f9');
        sky.addColorStop(1, '#e4e7ee');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, width, height);
      } else {
        ctx.fillStyle = '#050507';
        ctx.fillRect(0, 0, width, height);
        const darkCore = ctx.createRadialGradient(vanish.x, vanish.y, 8, vanish.x, vanish.y, Math.max(width, height) * 0.65);
        darkCore.addColorStop(0, '#090a0f');
        darkCore.addColorStop(0.6, '#050507');
        darkCore.addColorStop(1, '#030305');
        ctx.fillStyle = darkCore;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Wireframe Grid Geometry
      const maxDepth = 9.5;
      const ringStep = 0.55;
      const segs = 28;
      const frac = currentZ % ringStep;
      const rings = [];

      for (let d = -0.5; d <= maxDepth; d += ringStep) {
        const relZ = d - frac;
        if (relZ < -0.55) continue;
        const pts = [];
        for (let i = 0; i <= segs; i++) {
          const theta = (i / segs) * Math.PI * 2;
          const cp = corridorPoint(theta);
          pts.push(project(cp.wx, cp.wy, relZ));
        }
        rings.push({ relZ, pts });
      }

      const rgbLine = isLight ? '17, 19, 24' : '255, 255, 255';
      ctx.lineWidth = 1;

      // Longitudinal ribs
      for (let i = 0; i < segs; i++) {
        const isCorner = i % 7 === 0;
        const baseA = isLight ? (isCorner ? 0.22 : 0.11) : (isCorner ? 0.22 : 0.10);
        for (let r = 0; r < rings.length - 1; r++) {
          const r1 = rings[r];
          const r2 = rings[r + 1];
          const fade = Math.max(0.06, Math.pow(1 - Math.max(0, r1.relZ) / maxDepth, 1.35));
          ctx.strokeStyle = `rgba(${rgbLine}, ${(baseA * fade).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(r1.pts[i].x, r1.pts[i].y);
          ctx.lineTo(r2.pts[i].x, r2.pts[i].y);
          ctx.stroke();
        }
      }

      // Transverse rings
      rings.forEach((ring) => {
        const fade = Math.max(0.05, Math.pow(1 - Math.max(0, ring.relZ) / maxDepth, 1.25));
        const alpha = (isLight ? 0.18 : 0.17) * fade;
        ctx.strokeStyle = `rgba(${rgbLine}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ring.pts.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.stroke();
      });

      // 3. Collect & Depth-Sort Visible Wall/Floor/Ceiling Exhibits (Far -> Near)
      const visible = [];
      let closestIdx = 0;
      let minDist = Infinity;

      EXHIBITS.forEach((ex, idx) => {
        const centerZ = idx * SPACING - currentZ;
        const dist = Math.abs(centerZ);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
        // Each exhibit lies on its wall from relZ + 0.18 to relZ + 1.42
        const relZStart = centerZ + 0.18;
        const relZEnd = centerZ + 1.42;
        if (relZEnd < -0.25 || relZStart > 7.6) return;
        visible.push({ ex, idx, relZStart, relZEnd });
      });

      visible.sort((a, b) => b.relZStart - a.relZStart);
      hitQuads.length = 0;

      // Render Each Exhibit Directly Mapped onto Curved Corridor Surfaces
      visible.forEach(({ ex, idx, relZStart, relZEnd }) => {
        const img = loadedImages[idx];
        const COLS = 5;
        const ROWS = 6;
        const uMin = -0.82;
        const uMax = 0.82;

        // Build projected mesh points [r][c]
        const grid = [];
        for (let r = 0; r <= ROWS; r++) {
          const t = r / ROWS;
          const z = Math.max(-0.45, relZStart + (relZEnd - relZStart) * (1 - t));
          const row = [];
          for (let c = 0; c <= COLS; c++) {
            const s = c / COLS;
            const u = uMin + (uMax - uMin) * s;
            row.push(surfacePoint(ex.surface, u, z));
          }
          grid.push(row);
        }

        const fadeNear = relZStart < -0.1 ? Math.max(0, 1 + (relZStart + 0.1) / 0.55) : 1;
        const fadeFar = relZStart > 4.2 ? Math.max(0, 1 - (relZStart - 4.2) / 3.4) : 1;
        const alpha = Math.min(1, fadeNear * fadeFar);
        if (alpha <= 0.03) return;

        ctx.save();
        ctx.globalAlpha = alpha;

        // Ambient colored bounce glow onto dark corridor walls around closer panels
        const centerPt = surfacePoint(ex.surface, 0, Math.max(0.05, (relZStart + relZEnd) * 0.5));
        if (!isLight && relZStart < 2.8) {
          const glow = ctx.createRadialGradient(centerPt.x, centerPt.y, 10, centerPt.x, centerPt.y, Math.min(width, height) * 0.34);
          glow.addColorStop(0, ex.accent + '28');
          glow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, width, height);
        }

        if (img && img.complete && img.naturalWidth > 0) {
          const iw = img.naturalWidth;
          const ih = img.naturalHeight;
          for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
              const p00 = grid[r][c];
              const p10 = grid[r][c + 1];
              const p01 = grid[r + 1][c];
              const p11 = grid[r + 1][c + 1];

              const u0 = c / COLS;
              const u1 = (c + 1) / COLS;
              const v0 = r / ROWS;
              const v1 = (r + 1) / ROWS;

              drawTexturedTriangle(img, p00.x, p00.y, p10.x, p10.y, p11.x, p11.y, u0, v0, u1, v0, u1, v1, iw, ih);
              drawTexturedTriangle(img, p00.x, p00.y, p11.x, p11.y, p01.x, p01.y, u0, v0, u1, v1, u0, v1, iw, ih);
            }
          }
        } else {
          // Architectural fallback fill until image paints
          const tl = grid[0][0];
          const tr = grid[0][COLS];
          const br = grid[ROWS][COLS];
          const bl = grid[ROWS][0];
          ctx.fillStyle = ex.accent + '44';
          ctx.beginPath();
          ctx.moveTo(tl.x, tl.y);
          ctx.lineTo(tr.x, tr.y);
          ctx.lineTo(br.x, br.y);
          ctx.lineTo(bl.x, bl.y);
          ctx.closePath();
          ctx.fill();
        }

        // Crisp hairline gallery border around artwork
        ctx.strokeStyle = isLight ? 'rgba(17, 19, 24, 0.22)' : 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(grid[0][0].x, grid[0][0].y);
        for (let c = 1; c <= COLS; c++) ctx.lineTo(grid[0][c].x, grid[0][c].y);
        for (let r = 1; r <= ROWS; r++) ctx.lineTo(grid[r][COLS].x, grid[r][COLS].y);
        for (let c = COLS - 1; c >= 0; c--) ctx.lineTo(grid[ROWS][c].x, grid[ROWS][c].y);
        for (let r = ROWS - 1; r >= 0; r--) ctx.lineTo(grid[r][0].x, grid[r][0].y);
        ctx.stroke();

        ctx.restore();

        // Store hit polygon (near -> far check order later)
        const poly = [grid[0][0], grid[0][COLS], grid[ROWS][COLS], grid[ROWS][0]];
        hitQuads.push({ idx, ex, poly, cx: centerPt.x, cy: centerPt.y, relZ: relZStart });
      });

      // 4. Horizon Fade Depth Core
      const coreGlow = ctx.createRadialGradient(vanish.x, vanish.y, 1, vanish.x, vanish.y, Math.min(width, height) * 0.22);
      if (isLight) {
        coreGlow.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
        coreGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      } else {
        coreGlow.addColorStop(0, 'rgba(5, 5, 7, 0.94)');
        coreGlow.addColorStop(1, 'rgba(5, 5, 7, 0)');
      }
      ctx.fillStyle = coreGlow;
      ctx.fillRect(0, 0, width, height);

      // 5. Update Hover Hit-Test & Centered ● OPEN Pill
      let foundHover = -1;
      let pillTarget = null;
      for (let i = hitQuads.length - 1; i >= 0; i--) {
        if (pointInPoly(pointerX, pointerY, hitQuads[i].poly)) {
          foundHover = hitQuads[i].idx;
          pillTarget = hitQuads[i];
          break;
        }
      }
      hoveredIdx = foundHover;
      stageEl.style.cursor = hoveredIdx >= 0 ? 'pointer' : isDragging ? 'grabbing' : 'grab';

      if (!pillTarget && !isModalOpen) {
        pillTarget = hitQuads.find((h) => h.idx === closestIdx && h.relZ > -0.15 && h.relZ < 1.35) || null;
      }

      if (openPill) {
        if (pillTarget && !isModalOpen) {
          openPill.innerHTML = `<i></i> OPEN ${pillTarget.ex.title}`;
          openPill.style.left = `${pillTarget.cx.toFixed(1)}px`;
          openPill.style.top = `${pillTarget.cy.toFixed(1)}px`;
          openPill.classList.add('is-visible');
        } else {
          openPill.classList.remove('is-visible');
        }
      }

      updateHUD(closestIdx);
    }

    function tick() {
      currentZ += (targetZ - currentZ) * 0.09;
      parallaxX += (targetParallaxX - parallaxX) * 0.08;
      parallaxY += (targetParallaxY - parallaxY) * 0.08;
      renderFrame();
      requestAnimationFrame(tick);
    }

    updateHUD(0);
    tick();
  }

  document.addEventListener('DOMContentLoaded', initTunnel);
})();
