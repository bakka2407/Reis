/* =============================================
   India Reis 2026 — script.js
   ============================================= */

(function () {
  'use strict';

  // ─── Tab switching ──────────────────────────────────────────

  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabSections = document.querySelectorAll('.tab-section');
  const tabsNav = document.getElementById('tabs-nav');

  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const target = btn.getAttribute('data-tab');

      tabBtns.forEach(function (b) { b.classList.remove('active'); });
      tabSections.forEach(function (s) { s.classList.remove('active'); });

      btn.classList.add('active');
      const section = document.getElementById('tab-' + target);
      if (section) section.classList.add('active');

      // Smooth scroll to content on mobile
      if (window.innerWidth < 640) {
        tabsNav.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ─── Stop accordion ─────────────────────────────────────────

  const stopHeaders = document.querySelectorAll('.stop-header');

  stopHeaders.forEach(function (header) {
    header.addEventListener('click', function () {
      toggleStop(header);
    });

    header.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleStop(header);
      }
    });
  });

  function toggleStop(header) {
    const body = header.nextElementSibling;
    const isOpen = body.classList.contains('open');

    header.classList.toggle('open', !isOpen);
    body.classList.toggle('open', !isOpen);

    // Update aria-expanded for accessibility
    header.setAttribute('aria-expanded', String(!isOpen));
  }

  // Open first stop by default
  if (stopHeaders.length > 0) {
    toggleStop(stopHeaders[0]);
  }

  // ─── Sticky nav shadow on scroll ────────────────────────────

  var lastScrollY = 0;

  window.addEventListener('scroll', function () {
    var scrollY = window.scrollY;
    if (tabsNav) {
      if (scrollY > 60) {
        tabsNav.style.boxShadow = '0 2px 12px rgba(0,0,0,0.07)';
      } else {
        tabsNav.style.boxShadow = 'none';
      }
    }
    lastScrollY = scrollY;
  }, { passive: true });

  // ─── Hero parallax (subtle) ──────────────────────────────────

  var heroBg = document.querySelector('.hero-bg');

  if (heroBg) {
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      heroBg.style.transform = 'translateY(' + (y * 0.35) + 'px)';
    }, { passive: true });
  }

  // ─── Animate cards on scroll into view ──────────────────────

  if ('IntersectionObserver' in window) {
    var fadeTargets = document.querySelectorAll(
      '.stop-card, .flight-card, .cost-card, .tip-card'
    );

    fadeTargets.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(16px)';
      el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    fadeTargets.forEach(function (el) {
      observer.observe(el);
    });
  }

})();
