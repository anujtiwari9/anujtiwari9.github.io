/* Phone menu: full-screen panel. Locks page scroll, closes on Escape, keeps focus inside while open. */
(function () {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!btn || !nav) return;
  var header = btn.closest('.g-header');
  function setOpen(open) {
    nav.classList.toggle('open', open);
    if (header) header.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('g-nav-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  btn.addEventListener('click', function () {
    var open = !nav.classList.contains('open');
    setOpen(open);
    if (open) requestAnimationFrame(function () { var first = nav.querySelector('a'); if (first) first.focus(); });
  });
  document.addEventListener('keydown', function (e) {
    if (!nav.classList.contains('open')) return;
    if (e.key === 'Escape') { setOpen(false); btn.focus(); return; }
    if (e.key !== 'Tab') return;
    var items = [btn].concat(Array.prototype.slice.call(nav.querySelectorAll('a')));
    var i = items.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
    else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  // ponytail: fixed 900px matches the CSS breakpoint; close if the window grows past it while open.
  matchMedia('(min-width: 901px)').addEventListener('change', function (m) { if (m.matches) setOpen(false); });
})();

/* Scroll reveal: cards and blocks fade up as they enter the screen. Skipped for reduced motion. */
(function () {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var els = document.querySelectorAll('.c-card, .c-mail-in, .c-band-in, .j-theme, .j-path, .j-apply, .j-head, .p-card, .p-pi, .pp-research-in, .pp-project, .pp-paper, .p-join .g-in');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach(function (el) {
    var sib = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
    el.style.setProperty('--g-d', Math.min(sib, 4) * 0.07 + 's');   // stagger items in a row
    el.classList.add('g-reveal');
    io.observe(el);
  });
})();

/* Contact form button: brief confirmation while the email app opens */
(function () {
  var f = document.getElementById('c-form');
  if (!f) return;
  f.addEventListener('submit', function () {
    var b = f.querySelector('.c-form-btn'); if (!b || !f.checkValidity()) return;
    var html = b.innerHTML; b.textContent = 'Opening your email app…';
    setTimeout(function () { b.innerHTML = html; }, 2500);
  });
})();
