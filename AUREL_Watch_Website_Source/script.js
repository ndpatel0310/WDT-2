// AUREL website interactions: theme, responsive menu, slider, gallery, search and form validation.
document.addEventListener('DOMContentLoaded', () => {
  // 1. Light / dark mode (saved in the browser)
  const themeButtons = document.querySelectorAll('.theme-toggle');
  const savedTheme = localStorage.getItem('aurel-theme');
  if (savedTheme === 'dark') document.body.classList.add('dark');
  const updateThemeIcon = () => themeButtons.forEach(btn => btn.textContent = document.body.classList.contains('dark') ? '☀' : '☾');
  updateThemeIcon();
  themeButtons.forEach(btn => btn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    localStorage.setItem('aurel-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    updateThemeIcon();
  }));

  // 2. Responsive navigation menu
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (menuButton && nav) menuButton.addEventListener('click', () => {
    nav.classList.toggle('open');
    menuButton.textContent = nav.classList.contains('open') ? '×' : '☰';
  });

  // 3. Homepage image slider
  const slides = [...document.querySelectorAll('.hero-image')];
  let currentSlide = 0;
  const showSlide = index => {
    if (!slides.length) return;
    slides[currentSlide].classList.remove('active');
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
  };
  document.getElementById('nextSlide')?.addEventListener('click', () => showSlide(currentSlide + 1));
  document.getElementById('prevSlide')?.addEventListener('click', () => showSlide(currentSlide - 1));
  if (slides.length > 1) setInterval(() => showSlide(currentSlide + 1), 5000);

  // 4. Gallery preview: click a product photo to enlarge it
  const modal = document.getElementById('imageModal');
  const modalImage = document.getElementById('modalImage');
  document.querySelectorAll('.gallery-image').forEach(img => img.addEventListener('click', () => {
    modalImage.src = img.src; modalImage.alt = img.alt; modal.classList.add('open');
  }));
  const closeModal = () => modal?.classList.remove('open');
  document.querySelector('.modal-close')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // 5. Live search filters the watch cards on Explore page
  const search = document.getElementById('siteSearch');
  const clear = document.getElementById('clearSearch');
  const cards = [...document.querySelectorAll('.searchable')];
  const status = document.getElementById('searchStatus');
  const noResults = document.getElementById('noResults');
  const filterCards = () => {
    if (!search) return;
    const term = search.value.trim().toLowerCase();
    let count = 0;
    cards.forEach(card => {
      const match = (card.innerText + ' ' + card.dataset.search).toLowerCase().includes(term);
      card.style.display = match ? '' : 'none'; if (match) count++;
    });
    if (status) status.textContent = term ? `${count} matching watch${count === 1 ? '' : 'es'} found` : 'Showing all featured watches';
    if (noResults) noResults.hidden = count !== 0;
  };
  search?.addEventListener('input', filterCards);
  clear?.addEventListener('click', () => { search.value = ''; filterCards(); search.focus(); });

  // Form validation: name, email format, Indian 10-digit mobile and message
  const form = document.getElementById('contactForm');
  form?.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const mobile = document.getElementById('mobile').value.trim();
    const message = document.getElementById('message').value.trim();
    const emailOK = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    const mobileOK = /^[6-9]\d{9}$/.test(mobile);
    document.getElementById('nameError').textContent = name.length >= 2 ? '' : 'Please enter your name (at least 2 characters).';
    document.getElementById('emailError').textContent = emailOK ? '' : 'Enter a valid email address.';
    document.getElementById('mobileError').textContent = mobileOK ? '' : 'Enter a valid 10-digit Indian mobile number.';
    document.getElementById('messageError').textContent = message.length >= 10 ? '' : 'Message should contain at least 10 characters.';
    if (name.length >= 2 && emailOK && mobileOK && message.length >= 10) {
      document.getElementById('formSuccess').textContent = 'Thank you! Your details passed validation. (Demo form — no message is sent.)';
      form.reset();
    } else document.getElementById('formSuccess').textContent = '';
  });
});