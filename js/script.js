document.documentElement.classList.add('js');

// ---------- Thème clair / sombre (persistant) ----------
const root = document.documentElement;
document.getElementById('themeToggle').addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  localStorage.setItem('theme', next);
});

// ---------- Menu mobile ----------
const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menuToggle');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
  })
);

// ---------- Bordure du header au défilement ----------
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// ---------- Apparition au défilement ----------
const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        // les animations SVG (voiture CarOutremer, messages du Brain) démarrent avec les animations CSS
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
          const smil = e.target.querySelectorAll('animateMotion, animate, animateTransform');
          if (smil.length) {
            // même instant de départ pour le CSS et le SVG : les deux restent synchronisés
            e.target.getAnimations({ subtree: true }).forEach((a) => { a.currentTime = 0; });
            smil.forEach((a) => a.beginElement());
          }
        }
        revealObs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));

// ---------- Animations des projets phares : en pause hors de l'écran ----------
// économise la batterie ; CSS et SVG sont arrêtés au même instant, donc restent synchronisés
const visualObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    const svg = e.target.querySelector('svg');
    e.target.classList.toggle('is-paused', !e.isIntersecting);
    if (!svg || !svg.pauseAnimations) return;
    if (e.isIntersecting) svg.unpauseAnimations(); else svg.pauseAnimations();
  });
});
document.querySelectorAll('.feature-visual').forEach((el) => visualObs.observe(el));

// ---------- Lien actif dans la navigation ----------
const links = [...nav.querySelectorAll('a')];
const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const navObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
      }
    });
  },
  { rootMargin: '-45% 0px -50% 0px' }
);
sections.forEach((s) => navObs.observe(s));

// ---------- Filtres des projets ----------
const grid = document.getElementById('projectGrid');
const moreBtn = document.getElementById('moreProjects');
function showAllProjects() {
  grid.classList.add('show-all');
  if (moreBtn) { moreBtn.setAttribute('aria-expanded', 'true'); moreBtn.parentElement.hidden = true; }
}
if (moreBtn) moreBtn.addEventListener('click', showAllProjects);
const chips = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('#projectGrid .card');
chips.forEach((chip) =>
  chip.addEventListener('click', () => {
    const f = chip.dataset.filter;
    chips.forEach((c) => {
      const active = c === chip;
      c.classList.toggle('is-active', active);
      c.setAttribute('aria-pressed', String(active));
    });
    // un filtre précis montre tous les projets de sa catégorie, y compris les secondaires
    if (f !== 'all') showAllProjects();
    cards.forEach((card) => {
      card.hidden = f !== 'all' && card.dataset.cat !== f;
      if (!card.hidden) card.classList.add('is-visible');
    });
    // masque les années sans projet visible
    document.querySelectorAll('#projectGrid .year-sep').forEach((sep) => {
      sep.hidden = ![...cards].some((c) => !c.hidden && c.dataset.year === sep.dataset.year);
    });
  })
);

// ---------- Phrases d'accroche : effacement puis écriture ----------
(function () {
  const rotator = document.getElementById('rotator');
  const out = document.getElementById('typed');
  if (!rotator || !out) return;

  const TYPE = 38;    // ms par caractère écrit
  const ERASE = 18;   // ms par caractère effacé
  const HOLD = 1800;  // ms d'affichage d'une phrase complète
  const GAP = 250;    // ms entre l'effacement et la phrase suivante

  // Chaque phrase devient une liste de segments { text, em }
  const phrases = [...rotator.querySelectorAll('.phrase')].map((el) =>
    [...el.childNodes].map((n) => ({ text: n.textContent, em: n.nodeName === 'EM' }))
  );
  const lengths = phrases.map((segs) => segs.reduce((t, s) => t + s.text.length, 0));

  const escape = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  function render(i, count) {
    let html = '', left = count;
    for (const seg of phrases[i]) {
      if (left <= 0) break;
      const part = escape(seg.text.slice(0, left));
      html += seg.em ? '<em>' + part + '</em>' : part;
      left -= seg.text.length;
    }
    out.innerHTML = html;
  }

  // Mouvement réduit : première phrase fixe
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    render(0, lengths[0]);
    return;
  }

  let i = 0, count = 0, mode = 'type', paused = false, timer = null;

  function step() {
    if (paused) return;
    let delay;
    if (mode === 'type') {
      rotator.classList.add('is-typing');
      render(i, ++count);
      if (count >= lengths[i]) { mode = 'erase'; delay = HOLD; rotator.classList.remove('is-typing'); }
      else delay = TYPE;
    } else {
      rotator.classList.add('is-typing');
      render(i, --count);
      if (count <= 0) { mode = 'type'; i = (i + 1) % phrases.length; delay = GAP; }
      else delay = ERASE;
    }
    timer = setTimeout(step, delay);
  }

  function pause() { paused = true; clearTimeout(timer); rotator.classList.remove('is-typing'); }
  function resume() { if (!paused) return; paused = false; timer = setTimeout(step, 400); }
  rotator.addEventListener('mouseenter', pause);
  rotator.addEventListener('mouseleave', resume);
  document.addEventListener('visibilitychange', () => (document.hidden ? pause() : resume()));

  // La première phrase s'affiche déjà écrite, puis le cycle démarre
  count = lengths[0];
  render(0, count);
  mode = 'erase';
  timer = setTimeout(step, HOLD);
})();

// ---------- Année du pied de page ----------
document.getElementById('year').textContent = new Date().getFullYear();
