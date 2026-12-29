document.addEventListener('DOMContentLoaded', () => {
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-header nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      menuButton.textContent = open ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      menuButton.textContent = '☰';
    }));
  }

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
    }), {threshold:.12});
    cards.forEach(card => observer.observe(card));
  } else cards.forEach(card => card.classList.add('visible'));

  const form = document.querySelector('#enquiryForm');
  const status = document.querySelector('#formStatus');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const fields = [
      ['Student name', data.get('student')],
      ['Father name', data.get('father')],
      ['Mobile', data.get('mobile')],
      ['Email', data.get('email')],
      ['Qualification', data.get('qualification')],
      ['Course', data.get('course')],
      ['Address', data.get('address')],
      ['Question', data.get('message') || 'Not provided']
    ];
    const subject = encodeURIComponent('Admission enquiry - Sigma Institute of Education - 2027-28');
    const body = encodeURIComponent('Admission enquiry for session 2027-28\n\n' +
      fields.map(([label,value]) => label + ': ' + (value || 'Not provided')).join('\n') +
      '\n\nPlease contact me with admission information.');
    if (status) status.textContent = 'Your email app is opening. Review the details and press Send there.';
    window.location.href = 'mailto:Sigmainstituteofeducation@gmail.com?subject=' + subject + '&body=' + body;
  });
});