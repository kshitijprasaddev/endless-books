/* -----------------------------------------------------------------
   main.js -- Endless-Books Cafe und Fruhstuck
----------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. STICKY NAVBAR ──────────────────────────────────────── */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── 2. MOBILE HAMBURGER MENU ──────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-label',
      navLinks.classList.contains('open') ? 'Menu schliessen' : 'Menu offnen');
  });
  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ── 3. SMOOTH SCROLL ──────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navH = parseInt(getComputedStyle(document.documentElement)
          .getPropertyValue('--nav-height'));
        const top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── 4. MENU TABS ──────────────────────────────────────────── */
  const tabs   = document.querySelectorAll('.menu-tab');
  const panels = document.querySelectorAll('.menu-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      panels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const panel = document.getElementById(`panel-${target}`);
      if (panel) panel.classList.add('active');
    });
  });

  /* ── 5. SCROLL REVEAL ──────────────────────────────────────── */
  const revealElements = () => {
    document.querySelectorAll(
      '.konzept-grid, .konzept-feature, .menu-card-featured, ' +
      '.menu-items-list, .book-card, .event-card, .testimonial-card, ' +
      '.stat-item, .kontakt-item, .footer-brand, .footer-nav, .footer-address, ' +
      '.gallery-item, .video-wrapper'
    ).forEach(el => { el.classList.add('reveal'); });
  };
  revealElements();

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ── 6. COUNTER ANIMATION ──────────────────────────────────── */
  const counters = document.querySelectorAll('.stat-number[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el  = entry.target;
        const end = parseInt(el.dataset.count, 10);
        const dur = 1800;
        const step = end / (dur / 16);
        let current = 0;
        const timer = setInterval(() => {
          current += step;
          if (current >= end) { current = end; clearInterval(timer); }
          el.textContent = Math.floor(current).toLocaleString('de-DE');
        }, 16);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  /* ── 7. HERO PARTICLE SYSTEM (no emojis, geometric shapes) ─── */
  const particleContainer = document.getElementById('hero-particles');
  const PARTICLE_CHARS = ['*', '+', 'x', 'o', '.', '-', '^', '~'];
  const PARTICLE_COUNT  = 28;

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = document.createElement('span');
    p.textContent = PARTICLE_CHARS[Math.floor(Math.random() * PARTICLE_CHARS.length)];
    p.style.cssText = `
      position: absolute;
      font-size: ${Math.random() * 16 + 6}px;
      left: ${Math.random() * 100}%;
      top:  ${Math.random() * 100}%;
      opacity: ${Math.random() * 0.35 + 0.08};
      color: rgba(212, 168, 83, ${Math.random() * 0.6 + 0.2});
      animation: float ${Math.random() * 9 + 6}s ease-in-out infinite;
      animation-delay: -${Math.random() * 9}s;
      user-select: none;
      pointer-events: none;
      font-family: monospace;
    `;
    particleContainer.appendChild(p);
  }

  /* ── 8. BACK TO TOP ────────────────────────────────────────── */
  const backToTop = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ── 9. ACTIVE NAV LINK HIGHLIGHT ON SCROLL ─────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinksAll = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinksAll.forEach(link => link.classList.remove('active-link'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active-link');
      }
    });
  }, {
    rootMargin: `-${parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'))}px 0px -50% 0px`,
    threshold: 0
  });
  sections.forEach(s => sectionObserver.observe(s));

  /* ── 10. PARALLAX HERO ──────────────────────────────────────── */
  const hero = document.querySelector('.hero');
  if (hero) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        hero.style.backgroundPositionY = `calc(50% + ${scrolled * 0.3}px)`;
      }
    }, { passive: true });
  }

  /* ── 11. HOVER RIPPLE ON BUTTONS ─────────────────────────────── */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      ripple.style.cssText = `
        position: absolute; border-radius: 50%;
        width: ${size}px; height: ${size}px;
        left: ${e.clientX - rect.left - size/2}px;
        top: ${e.clientY - rect.top - size/2}px;
        background: rgba(255,255,255,0.25);
        transform: scale(0); animation: rippleEffect 0.5s ease-out forwards;
        pointer-events: none;
      `;
      const style = document.createElement('style');
      style.textContent = `@keyframes rippleEffect { to { transform: scale(1); opacity: 0; } }`;
      document.head.appendChild(style);
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 500);
    });
  });

  /* ── 12. ACTIVE LINK CSS ─────────────────────────────────────── */
  const styleTag = document.createElement('style');
  styleTag.textContent = `
    .nav-link.active-link {
      color: var(--caramel) !important;
    }
    .navbar.scrolled .nav-link.active-link {
      color: var(--coffee) !important;
    }
  `;
  document.head.appendChild(styleTag);

  /* ── 13. BOOKING FORM HANDLER ────────────────────────────────── */
  const bookingForm    = document.getElementById('booking-form');
  const formSuccess    = document.getElementById('form-success');
  const bookingDateInp = document.getElementById('booking-date');

  // Set minimum date to today
  if (bookingDateInp) {
    const today = new Date().toISOString().split('T')[0];
    bookingDateInp.setAttribute('min', today);
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      const submitBtn = document.getElementById('booking-submit-btn');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span>Wird gesendet...</span>';
      submitBtn.disabled = true;

      const formData = new FormData(bookingForm);

      try {
        const response = await fetch(bookingForm.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          bookingForm.style.display = 'none';
          formSuccess.classList.add('visible');
          window.scrollTo({
            top: document.getElementById('reservierung').getBoundingClientRect().top + window.scrollY - 80,
            behavior: 'smooth'
          });
        } else {
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
          alert('Es gab ein Problem beim Senden. Bitte ruf uns direkt an oder schreib uns eine E-Mail.');
        }
      } catch (err) {
        // If Formspree ID is not set yet, show a friendly message
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        alert('Formspree ist noch nicht eingerichtet. Bitte kontaktiere uns direkt per Telefon oder E-Mail. Vielen Dank!');
      }
    });
  }

  console.log('Endless-Books Cafe - Website geladen.');
});
