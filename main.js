/* =============================================
   XUSUUS — main.js
   All interactivity: loader, nav, scroll, hero,
   cursor glow, contact form, animations
   ============================================= */

'use strict';

/* ── 1. Page Loader ─────────────────────────── */
(function initLoader() {
  const loader = document.createElement('div');
  loader.className = 'page-loader';
  loader.id = 'page-loader';
  loader.innerHTML = '<span class="page-loader__logo">XUSUUS</span>';
  document.body.prepend(loader);

  const dismiss = () => {
    loader.classList.add('is-done');
    setTimeout(() => loader.remove(), 700);
  };

  if (document.readyState === 'complete') {
    dismiss();
  } else {
    window.addEventListener('load', dismiss);
    // Fallback: dismiss after 3s regardless
    setTimeout(dismiss, 3000);
  }
})();

/* ── 2. Cursor Glow (desktop pointer only) ──── */
(function initCursor() {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  const cursor = document.createElement('div');
  cursor.className = 'cursor-glow';
  cursor.id = 'cursor-glow';
  document.body.appendChild(cursor);

  let mx = -100, my = -100;
  let cx = -100, cy = -100;
  let rafId;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
  });

  const loop = () => {
    cx += (mx - cx) * 0.18;
    cy += (my - cy) * 0.18;
    cursor.style.left = cx + 'px';
    cursor.style.top  = cy + 'px';
    rafId = requestAnimationFrame(loop);
  };
  loop();

  // Grow on interactive elements
  const interactive = 'a, button, [role="listitem"], .portfolio__card, .album-card';
  document.querySelectorAll(interactive).forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width  = '52px';
      cursor.style.height = '52px';
      cursor.style.background = 'rgba(255,255,255,0.12)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width  = '24px';
      cursor.style.height = '24px';
      cursor.style.background = 'rgba(255,255,255,0.08)';
    });
  });
})();

/* ── 3. Sticky nav active state ─────────────── */
(function initNav() {
  const nav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav__link');
  const sections = document.querySelectorAll('section[id], header[id]');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  // Hamburger toggle
  hamburger?.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('is-open');
    hamburger.setAttribute('aria-expanded', isOpen);
    mobileMenu.classList.toggle('is-open', isOpen);
    mobileMenu.setAttribute('aria-hidden', !isOpen);
  });

  // Close mobile menu on link click
  document.querySelectorAll('.nav__mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', false);
      mobileMenu.classList.remove('is-open');
      mobileMenu.setAttribute('aria-hidden', true);
    });
  });

  // Active nav link based on scroll
  const sectionMap = {
    'hero':      'nav-about',
    'about':     'nav-about',
    'albums':    'nav-albums',
    'frames':    'nav-frames',
    'services':  'nav-services',
    'portfolio': 'nav-portfolio',
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const targetId = sectionMap[entry.target.id];
        navLinks.forEach(l => l.classList.remove('nav__link--active'));
        if (targetId) {
          document.getElementById(targetId)?.classList.add('nav__link--active');
        }
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });

  sections.forEach(s => observer.observe(s));

  // Smooth scroll for all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
})();

/* ── 4. Scroll Reveal Animation ─────────────── */
(function initScrollReveal() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const items = document.querySelectorAll('.reveal-item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach(item => observer.observe(item));
})();

/* ── 5. Hero Category Switcher ───────────────── */
(function initHeroCats() {
  const cats = document.querySelectorAll('.hero__cat');
  const headline = document.getElementById('hero-headline');
  const prevBtn  = document.getElementById('hero-prev');
  const nextBtn  = document.getElementById('hero-next');

  const categoryData = {
    natural:    { headline: 'NATURAL\nBEAUTY\nIN EVERY\nFRAME' },
    product:    { headline: 'PRODUCTS\nCOME\nALIVE\nWITH US' },
    wedding:    { headline: 'THE BEST\nFOR ALL YOUR\nPHOTOGRAPHY\nNEEDS' },
    prewedding: { headline: 'YOUR LOVE\nSTORY\nBEFORE\nTHE DAY' },
    videography:{ headline: 'CINEMATIC\nVIDEO\nART FOR\nYOUR LIFE' },
    event:      { headline: 'EVERY\nMOMENT\nWORTH\nREMEMBERING' },
    portrait:   { headline: 'FACES\nTELL THE\nGREATEST\nSTORIES' },
  };

  const catKeys = Object.keys(categoryData);
  let current = catKeys.indexOf('wedding');

  function setActive(index) {
    current = (index + catKeys.length) % catKeys.length;
    const key = catKeys[current];

    cats.forEach((btn, i) => {
      btn.classList.toggle('hero__cat--active', i === current);
      btn.classList.toggle('hero__cat--dim', i !== current);
    });

    // Animate headline
    if (headline) {
      headline.style.opacity = '0';
      headline.style.transform = 'translateY(12px)';
      setTimeout(() => {
        headline.innerHTML = categoryData[key].headline.replace(/\n/g, '<br>');
        headline.style.opacity = '1';
        headline.style.transform = 'translateY(0)';
      }, 180);
    }
  }

  // Transition styles on headline
  if (headline) {
    headline.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
  }

  cats.forEach((btn, i) => {
    btn.addEventListener('click', () => setActive(i));
  });

  prevBtn?.addEventListener('click', () => setActive(current - 1));
  nextBtn?.addEventListener('click', () => setActive(current + 1));

  // Auto-cycle every 4s
  let autoTimer = setInterval(() => setActive(current + 1), 4000);
  const heroEl = document.getElementById('hero');
  heroEl?.addEventListener('mouseenter', () => clearInterval(autoTimer));
  heroEl?.addEventListener('mouseleave', () => {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => setActive(current + 1), 4000);
  });
})();

/* ── 6. Portfolio / Hero pagination stubs ───── */
(function initPagination() {
  // Portfolio nav (stub — in a real app would load more images)
  const portfolioCards = document.querySelector('.portfolio__grid');
  let portfolioIndex = 0;
  document.getElementById('portfolio-prev')?.addEventListener('click', () => {
    portfolioIndex = Math.max(0, portfolioIndex - 1);
    portfolioCards?.classList.add('portfolio--animating');
    setTimeout(() => portfolioCards?.classList.remove('portfolio--animating'), 400);
  });
  document.getElementById('portfolio-next')?.addEventListener('click', () => {
    portfolioIndex++;
    portfolioCards?.classList.add('portfolio--animating');
    setTimeout(() => portfolioCards?.classList.remove('portfolio--animating'), 400);
  });
})();

/* ── 7. Contact Form ─────────────────────────── */
(function initContactForm() {
  const form    = document.getElementById('contact-form');
  const status  = document.getElementById('form-status');
  const submitBtn = document.getElementById('form-submit');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name    = document.getElementById('form-name').value.trim();
    const email   = document.getElementById('form-email').value.trim();
    const message = document.getElementById('form-message').value.trim();

    if (!name || !email || !message) {
      status.textContent = 'PLEASE FILL ALL REQUIRED FIELDS.';
      status.style.color = '#ba1a1a';
      return;
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = 'PLEASE ENTER A VALID EMAIL ADDRESS.';
      status.style.color = '#ba1a1a';
      return;
    }

    // Simulate send (replace with real API call)
    submitBtn.disabled = true;
    submitBtn.textContent = 'SENDING…';
    status.textContent = '';

    await new Promise(r => setTimeout(r, 1200));

    submitBtn.disabled = false;
    submitBtn.textContent = 'SEND MESSAGE →';
    status.textContent = 'MESSAGE SENT! WE WILL BE IN TOUCH SHORTLY.';
    status.style.color = '#1b1b1b';
    form.reset();
  });
})();

/* ── 8. Parallax CTA word ────────────────────── */
(function initParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctaWord = document.querySelector('.cta__word');
  if (!ctaWord) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const rect = ctaWord.closest('.cta')?.getBoundingClientRect();
        if (rect && rect.top < window.innerHeight && rect.bottom > 0) {
          const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
          const shift = (progress - 0.5) * 40;
          ctaWord.style.transform = `translateY(${shift}px)`;
        }
        ticking = false;
      });
      ticking = true;
    }
  });
})();

/* ── 9. Services accordion (mobile) ─────────── */
(function initServicesAccordion() {
  // On mobile, clicking a service shows a subtle highlight
  const items = document.querySelectorAll('.services__item');
  items.forEach(item => {
    item.addEventListener('click', () => {
      const isActive = item.classList.contains('services--active');
      items.forEach(i => i.classList.remove('services--active'));
      if (!isActive) item.classList.add('services--active');
    });
  });
})();

/* ── 11. Frame size selectors ────────────────── */
(function initFrameSizes() {
  // For each frame card, make size pills interactive
  document.querySelectorAll('.frame-card').forEach(card => {
    const sizes = card.querySelectorAll('.frame-card__size');
    sizes.forEach(size => {
      size.addEventListener('click', () => {
        sizes.forEach(s => s.classList.remove('frame-card__size--active'));
        size.classList.add('frame-card__size--active');
      });
    });
  });
})();

(function initLang() {
  const langLinks = document.querySelectorAll('.footer__lang-link');
  langLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      langLinks.forEach(l => {
        l.classList.remove('footer__lang-link--active');
        l.removeAttribute('aria-current');
      });
      link.classList.add('footer__lang-link--active');
      link.setAttribute('aria-current', 'true');
    });
  });
})();
