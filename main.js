document.getElementById('year').textContent = new Date().getFullYear();

// ---- Language (EN / AR) ----
const root = document.documentElement;
const TITLES = {
  en: 'Ahmed Ali | Operation Center Supervisor',
  ar: 'أحمد علي | مشرف مركز العمليات'
};
function setLang(lang, persist) {
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = TITLES[lang];
  if (persist) { try { localStorage.setItem('lang', lang); } catch (e) {} }
}
setLang(root.lang === 'ar' ? 'ar' : 'en', false);
document.querySelector('.lang-toggle')?.addEventListener('click', () => {
  setLang(root.lang === 'ar' ? 'en' : 'ar', true);
});

// ---- Nav: border on scroll, active link, mobile menu ----
const navBar = document.querySelector('.nav');
const onScroll = () => navBar.classList.toggle('scrolled', window.scrollY > 8);
onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

const links = [...document.querySelectorAll('.nav nav a')];
const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(s => io.observe(s));
}

const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  links.forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

// ---- Reveal on scroll ----
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const targets = document.querySelectorAll('.sec-head, .about-grid > *, .lead-panel, .role, .skill, .cert-feature, .cert, .case, .project');
  const ro = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } });
  }, { threshold: 0.1 });
  targets.forEach(el => { el.classList.add('reveal'); ro.observe(el); });
}

// ---- Scroll progress + back-to-top ----
const bar = document.querySelector('.progress i');
const toTop = document.querySelector('.to-top');
const onProgress = () => {
  const h = document.documentElement.scrollHeight - innerHeight;
  const p = h > 0 ? Math.min(1, scrollY / h) : 0;
  if (bar) bar.style.setProperty('--p', p.toFixed(4));
  if (toTop) toTop.classList.toggle('show', scrollY > innerHeight * 0.8);
};
onProgress(); addEventListener('scroll', onProgress, { passive: true });

// ---- Count-up numbers (stats band) ----
const counters = document.querySelectorAll('[data-count]');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const co = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, end = +el.dataset.count, t0 = performance.now(), dur = 1100;
      const tick = now => {
        const k = Math.min(1, (now - t0) / dur), eased = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(end * eased);
        if (k < 1) requestAnimationFrame(tick);
      };
      el.textContent = '0'; requestAnimationFrame(tick); co.unobserve(el);
    });
  }, { threshold: 0.6 });
  counters.forEach(c => co.observe(c));
}
