(() => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('nav');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', e => {
    if (e.target.closest('a')) { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
  });

  const box = document.getElementById('lightbox');
  const img = box.querySelector('img');
  document.querySelectorAll('.shots button').forEach(b => {
    b.addEventListener('click', () => {
      img.src = b.dataset.full;
      img.alt = b.dataset.alt;
      box.showModal();
    });
  });
  box.addEventListener('click', e => { if (e.target === box) box.close(); });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
