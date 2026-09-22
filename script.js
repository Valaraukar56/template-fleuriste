// Nav scroll effect
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// Smooth reveal on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(el => {
    if (el.isIntersecting) {
      el.target.classList.add('visible');
      observer.unobserve(el.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.service-card, .gallery__item, .review-card, .value').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// Formulaire de contact : envoi vers Formspree sans rechargement de page
const contactForm = document.querySelector('.contact__form');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const error = contactForm.querySelector('.form__error');
    const success = contactForm.querySelector('.form__success');
    const original = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Envoi en cours...';
    error.hidden = true;
    try {
      const res = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { 'Accept': 'application/json' }
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      Array.from(contactForm.children).forEach(el => { el.hidden = (el !== success); });
      contactForm.reset();
    } catch (err) {
      error.hidden = false;
      btn.disabled = false;
      btn.textContent = original;
    }
  });
}

// Menu mobile : ouverture/fermeture du burger (clic, lien, Echap, clic en dehors)
const navBurger = document.querySelector('.nav__burger');
const navRoot = document.querySelector('.nav');
if (navBurger && navRoot) {
  const isOpen = () => navRoot.classList.contains('nav--open');
  const setOpen = (open) => {
    navRoot.classList.toggle('nav--open', open);
    navBurger.setAttribute('aria-expanded', String(open));
    navBurger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  };
  navBurger.addEventListener('click', () => setOpen(!isOpen()));
  navRoot.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) { setOpen(false); navBurger.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (isOpen() && !navRoot.contains(e.target)) setOpen(false);
  });
}
