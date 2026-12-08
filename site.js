(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.nav-links');
  if (menuButton && menu) {
    menuButton.addEventListener('click', () => {
      const expanded = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!expanded));
      menuButton.setAttribute('aria-label', expanded ? 'Open navigation menu' : 'Close navigation menu');
      menu.classList.toggle('open', !expanded);
    });
    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation menu');
      menu.classList.remove('open');
    }));
  }

  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  // Gentle reveal-on-scroll, disabled for reduced-motion preferences.
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = document.querySelectorAll(
    '.hero-copy, .hero-art, .intro-grid > *, .section-heading, .service-card, .work-tile, .play-content, .about-strip-grid > *, .contact-cta-inner, .page-hero-grid > *, .content-grid > *, .gallery-card, .benefit, .portfolio-card, .about-value, .contact-layout > *, .inline-cta-inner, .contact-form'
  );
  if (!reducedMotion && 'IntersectionObserver' in window && revealTargets.length) {
    document.documentElement.classList.add('has-scroll-motion');
    revealTargets.forEach((element, index) => {
      element.classList.add('reveal-on-scroll');
      element.style.setProperty('--reveal-delay', `${(index % 4) * 55}ms`);
    });
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -28px 0px' });
    revealTargets.forEach((element) => revealObserver.observe(element));
  }

  // Brand-colored ambient mouse glow, inspired by the original WonderLab AR site.
  // Keep it subtle, desktop-only and completely out of the interaction/accessibility layer.
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer && !reducedMotion) {
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    glow.setAttribute('aria-hidden', 'true');
    document.body.prepend(glow);
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    window.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      glow.classList.add('is-active');
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        glow.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
        frame = 0;
      });
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', () => glow.classList.remove('is-active'));
  }

  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const portfolioCards = [...document.querySelectorAll('[data-category]')];
  filterButtons.forEach((button) => button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    filterButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    portfolioCards.forEach((card) => {
      card.hidden = selected !== 'all' && !card.dataset.category.split(' ').includes(selected);
    });
  }));

  const inquiryForm = document.querySelector('#inquiry-form');
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const status = document.querySelector('#form-status');
      if (!inquiryForm.reportValidity()) return;

      const data = new FormData(inquiryForm);
      const fields = [
        ['Name', data.get('name')],
        ['Company / Brand', data.get('company') || 'Not provided'],
        ['Email', data.get('email')],
        ['Phone / WhatsApp', data.get('phone') || 'Not provided'],
        ['Service Required', data.get('service')],
        ['Project Description', data.get('description')]
      ];
      const body = fields.map(([label, value]) => `${label}: ${value}`).join('\n');
      const subject = `WonderLab Studio Project Inquiry — ${data.get('service')}`;
      const email = `mailto:wonderlabstudio.lk@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      if (status) {
        status.classList.remove('error');
        status.textContent = 'Your email app should open with your inquiry prepared. This website does not send or store the form directly.';
      }
      window.location.href = email;
    });
  }
})();
