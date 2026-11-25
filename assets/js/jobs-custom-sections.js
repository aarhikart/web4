/* ==========================================================================
   Prisma AI — Jobs Custom Sections Interactive Controller
   Handles Video Play/Pause Controls & Viewport Performance Optimization
   Standalone Vanilla JS (ES6+)
   ========================================================================== */

(function () {
  'use strict';

  function initVideoControls() {
    const video = document.getElementById('jcsIntroVideo');
    const ctrlBtn = document.getElementById('jcsVideoCtrlBtn');
    if (!video) return;

    function togglePlayback() {
      if (video.paused) {
        video.play().then(() => {
          if (ctrlBtn) {
            ctrlBtn.innerHTML = '<i class="bi bi-pause-fill"></i>';
            ctrlBtn.setAttribute('aria-label', 'Pause video');
          }
        }).catch(() => {
          // Autoplay policy fallback
        });
      } else {
        video.pause();
        if (ctrlBtn) {
          ctrlBtn.innerHTML = '<i class="bi bi-play-fill"></i>';
          ctrlBtn.setAttribute('aria-label', 'Play video');
        }
      }
    }

    if (ctrlBtn) {
      ctrlBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        togglePlayback();
      });
    }

    // Clicking the video itself also toggles playback
    video.addEventListener('click', togglePlayback);

    video.addEventListener('play', () => {
      if (ctrlBtn) ctrlBtn.innerHTML = '<i class="bi bi-pause-fill"></i>';
    });

    video.addEventListener('pause', () => {
      if (ctrlBtn) ctrlBtn.innerHTML = '<i class="bi bi-play-fill"></i>';
    });

    // Pause video when out of viewport to optimize CPU/GPU
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting && !video.paused) {
            video.pause();
          } else if (entry.isIntersecting && video.paused) {
            video.play().catch(() => {});
          }
        });
      }, { threshold: 0.25 });

      observer.observe(video);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initVideoControls);
  } else {
    initVideoControls();
  }
})();
