const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#mainNav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '✕' : '☰';
});
document.querySelectorAll('#mainNav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.textContent = '☰';
}));
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.querySelector('#name').value.trim();
  const email = document.querySelector('#email').value.trim();
  const message = document.querySelector('#message').value.trim();
  const status = document.querySelector('#formMessage');
  if (!name || !email || !message) { status.textContent = 'Please complete all required fields.'; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { status.textContent = 'Please enter a valid email address.'; return; }
  status.textContent = 'Thank you, ' + name + '! Your enquiry is ready. Connect this form to an email service to receive submissions.';
  event.target.reset();
});