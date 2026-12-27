document.addEventListener('DOMContentLoaded', () => {
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll('nav a, .btn, .text-link, .under-link, .header-cta').forEach(link => {
    link.addEventListener('click', event => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      const target = document.querySelector(href);
      if (target) { event.preventDefault(); target.scrollIntoView({behavior:'smooth',block:'start'}); }
    });
  });

  const cards = document.querySelectorAll('.course-card');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), {threshold:.15});
    cards.forEach(card => observer.observe(card));
  } else cards.forEach(card => card.classList.add('visible'));
});