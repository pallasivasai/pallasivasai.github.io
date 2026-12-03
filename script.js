// Lightweight portfolio interactions — no jQuery or animation library required.
(() => {
  const body = document.body;

  // Remove the intro overlay as soon as the document is ready; do not wait for images.
  const hideLoader = () => {
    const loader = document.querySelector('.loader-wrapper');
    if (!loader) return;
    requestAnimationFrame(() => {
      loader.classList.add('is-hidden');
      window.setTimeout(() => loader.remove(), 260);
    });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hideLoader, { once: true });
  } else {
    hideLoader();
  }

  // Lightweight type rotation, replacing the external Typed.js dependency.
  const typedTarget = document.querySelector('.animate');
  if (typedTarget) {
    const phrases = ['a SQL Developer', 'a Database Developer', 'a SQL & Database Engineer', 'a Database-Focused Developer'];
    let phraseIndex = 0, charIndex = 0, deleting = false;
    const typeStep = () => {
      const phrase = phrases[phraseIndex];
      charIndex += deleting ? -1 : 1;
      typedTarget.textContent = phrase.slice(0, charIndex);
      let delay = deleting ? 28 : 48;
      if (!deleting && charIndex === phrase.length) {
        deleting = true;
        delay = 1250;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 260;
      }
      window.setTimeout(typeStep, delay);
    };
    typeStep();
  }

  // Mobile navigation.
  window.myFunction = () => {
    const nav = document.getElementById('myTopnav');
    const icon = document.getElementById('myDIV');
    if (!nav || !icon) return;
    const open = nav.classList.toggle('responsive');
    icon.className = open ? 'fa fa-times' : 'fa fa-bars';
    icon.style.fontSize = open ? '30px' : '24px';
  };

  // Native smooth scrolling avoids loading a separate DOM library.
  document.querySelectorAll('.nav-items[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', link.getAttribute('href'));
      const nav = document.getElementById('myTopnav');
      const icon = document.getElementById('myDIV');
      if (nav && nav.classList.contains('responsive')) {
        nav.classList.remove('responsive');
        if (icon) {
          icon.className = 'fa fa-bars';
          icon.style.fontSize = '24px';
        }
      }
    });
  });

  // Magnetic fluid cursor: desktop only, with no work while the pointer is still.
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reduceMotion) return;

  const aura = document.createElement('span');
  const dot = document.createElement('span');
  aura.className = 'fluid-cursor-aura';
  dot.className = 'fluid-cursor';
  aura.setAttribute('aria-hidden', 'true');
  dot.setAttribute('aria-hidden', 'true');
  body.append(aura, dot);
  body.classList.add('has-fluid-cursor');

  let x = -100, y = -100, auraX = x, auraY = y, raf = 0;
  const animate = () => {
    auraX += (x - auraX) * 0.20;
    auraY += (y - auraY) * 0.20;
    aura.style.transform = 'translate3d(' + auraX + 'px,' + auraY + 'px,0) translate(-50%,-50%)';
    dot.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) translate(-50%,-50%)';
    if (Math.abs(x - auraX) > .18 || Math.abs(y - auraY) > .18) {
      raf = requestAnimationFrame(animate);
    } else {
      raf = 0;
    }
  };

  document.addEventListener('pointermove', event => {
    x = event.clientX;
    y = event.clientY;
    body.classList.add('fluid-cursor-ready');
    if (!raf) raf = requestAnimationFrame(animate);
  }, { passive: true });

  document.addEventListener('pointerover', event => {
    const target = event.target.closest('a, button, [role="button"], .project-card, .expertise-item, .contact-action');
    body.classList.toggle('fluid-cursor-hover', Boolean(target));
  }, { passive: true });

  document.addEventListener('pointerleave', () => {
    body.classList.remove('fluid-cursor-ready', 'fluid-cursor-hover');
  });
})();
