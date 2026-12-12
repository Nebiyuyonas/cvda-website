const $ = (s, r = document) => r.querySelector(s);

// NAVBAR SCROLL
const nav = $('#nav');
function onScroll() { nav.classList.toggle('scrolled', scrollY > 24); }
addEventListener('scroll', onScroll, { passive: true });

// MOBILE MENU
const menu = $('#menu'), menuBtn = $('#menuBtn');
menuBtn.addEventListener('click', () => { const o = menu.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o); });

// MARQUEE
const track = $('#track');
if (track) {
  const partners = ['USAID', 'UN', 'GAVI', 'WFP', 'IRC'];
  track.innerHTML = [0, 1, 2, 3].map(() => partners.map(p => `<span>${p}</span>`).join('')).join('');
}

// SCROLL REVEAL
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const els = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reduced) {
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .12 });
  els.forEach(el => {
    const idx = [...el.parentElement.children].indexOf(el);
    el.style.transitionDelay = (el.dataset.d ? +el.dataset.d : el.classList.contains('stat') || el.parentElement.id === 'preview' ? idx * 110 : 0) + 'ms';
    io.observe(el);
  });
} else els.forEach(el => el.classList.add('in'));

// COUNT UP
function countUp(el) {
  const end = +el.dataset.count, suf = el.dataset.suffix || '', dur = 1800, t0 = performance.now();
  const step = t => {
    const p = Math.min((t - t0) / dur, 1), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
    el.textContent = v.toLocaleString('en-US') + suf;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
if ('IntersectionObserver' in window && !reduced) {
  const so = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { countUp(en.target); so.unobserve(en.target); } }), { threshold: .6 });
  document.querySelectorAll('[data-count]').forEach(n => so.observe(n));
}

// FOOTER YEAR
const yr = document.getElementById('yr');
if (yr) yr.textContent = new Date().getFullYear();