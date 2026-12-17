/* Menu delle pagine interne: si apre con il pulsante "Menu" su telefono e tablet */
(() => {
  const menu = document.getElementById('menu'), btn = document.getElementById('menuBtn');
  if (!menu || !btn) return;
  const set = on => { menu.classList.toggle('open', on); btn.setAttribute('aria-expanded', on); };
  btn.addEventListener('click', e => { e.stopPropagation(); set(!menu.classList.contains('open')); });
  document.addEventListener('click', e => { if (menu.classList.contains('open') && !menu.contains(e.target)) set(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')){ set(false); btn.focus(); } });
})();
