/* Mobile menu toggle. */
(function () {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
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
