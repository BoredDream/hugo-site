(function() {
  'use strict';

  const toggleBtn = document.querySelector('.toc-toggle');
  const panel = document.querySelector('.toc-panel');
  const closeBtn = document.querySelector('.toc-close');

  if (!toggleBtn || !panel) return;

  function openPanel() {
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    toggleBtn.setAttribute('aria-expanded', 'true');
  }

  function closePanel() {
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    toggleBtn.setAttribute('aria-expanded', 'false');
  }

  toggleBtn.addEventListener('click', function() {
    if (panel.classList.contains('open')) {
      closePanel();
    } else {
      openPanel();
    }
  });

  closeBtn.addEventListener('click', closePanel);

  // Close on click outside
  document.addEventListener('click', function(e) {
    if (!panel.contains(e.target) && !toggleBtn.contains(e.target)) {
      closePanel();
    }
  });

  // Close on TOC link click (mobile friendly)
  panel.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      if (window.innerWidth <= 640) {
        closePanel();
      }
    });
  });

  // Scroll spy: highlight current heading
  const headings = document.querySelectorAll('.post-content h1[id], .post-content h2[id], .post-content h3[id], .post-content h4[id], .post-content h5[id], .post-content h6[id]');
  const tocLinks = panel.querySelectorAll('a[href^="#"]');

  if (!headings.length || !tocLinks.length) return;

  let currentActive = null;

  function onScroll() {
    let current = null;
    const scrollY = window.scrollY + 100;

    headings.forEach(function(h) {
      if (h.offsetTop <= scrollY) {
        current = h;
      }
    });

    if (!current) return;

    const id = current.getAttribute('id');
    const targetLink = Array.from(tocLinks).find(function(link) {
      return link.getAttribute('href') === '#' + id;
    });

    if (targetLink === currentActive) return;

    tocLinks.forEach(function(link) {
      link.classList.remove('active');
    });

    if (targetLink) {
      targetLink.classList.add('active');
      currentActive = targetLink;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
