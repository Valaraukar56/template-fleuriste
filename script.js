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

// Form submit feedback
document.querySelector('.contact__form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = 'Message envoyé ✓';
  btn.style.background = 'var(--sage)';
  setTimeout(() => {
    btn.textContent = 'Envoyer le message';
    btn.style.background = '';
    e.target.reset();
  }, 3000);
});
