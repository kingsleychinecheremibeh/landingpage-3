document.getElementById('year').textContent = new Date().getFullYear();
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
toggle && toggle.addEventListener('click', () => {
  const expanded = toggle.getAttribute('aria-expanded') === 'true';
  // toggle.setAttribute('aria-expanded') === 'true'; // This line was a no-op and could be removed.
  toggle.setAttribute('aria-expanded', String(!expanded));
  nav.classList.toggle('open');

});