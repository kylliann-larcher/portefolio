document.documentElement.classList.add('js');

// ---------- Thème clair / sombre (persistant) ----------
const root = document.documentElement;
const themeBtn = document.getElementById('themeToggle');
themeBtn.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  const apply = () => { root.dataset.theme = next; localStorage.setItem('theme', next); };
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();
  // le nouveau thème s'ouvre en cercle depuis le bouton
  const r = themeBtn.getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.classList.add('vt-theme');
  const t = document.startViewTransition(apply);
  t.ready.then(() => {
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 650, easing: 'cubic-bezier(.6,0,.2,1)', pseudoElement: '::view-transition-new(root)' }
    );
  });
  t.finished.finally(() => root.classList.remove('vt-theme'));
});

// ---------- Menu mobile ----------
const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menuToggle');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
function closeMenu(focusBtn) {
  if (!nav.classList.contains('is-open')) return;
  nav.classList.remove('is-open');
  menuBtn.setAttribute('aria-expanded', 'false');
  if (focusBtn) menuBtn.focus();
}
nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => closeMenu(false)));
// Échap ou un clic à côté ferme le menu
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(true); });
document.addEventListener('click', (e) => {
  if (!nav.contains(e.target) && !menuBtn.contains(e.target)) closeMenu(false);
});

// ---------- Bordure du header au défilement ----------
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// ---------- Apparition au défilement ----------
// les éléments qui entrent ensemble à l'écran apparaissent en cascade
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const revealObs = new IntersectionObserver(
  (entries) => {
    let k = 0;
    entries.forEach((e) => {
      if (e.isIntersecting) {
        if (!reduceMotion.matches && !e.target.classList.contains('feature')) {
          const delay = Math.min(k++, 6) * 80;
          if (delay) {
            e.target.style.transitionDelay = delay + 'ms';
            // le délai ne doit pas ralentir le survol ensuite
            setTimeout(() => { e.target.style.transitionDelay = ''; }, delay + 750);
          }
        }
        e.target.classList.add('is-visible');
        // les animations SVG (voiture CarOutremer, messages du Brain) démarrent avec les animations CSS
        if (!reduceMotion.matches) {
          const smil = e.target.querySelectorAll('animateMotion, animate, animateTransform');
          if (smil.length) {
            // même instant de départ pour le CSS et le SVG : les deux restent synchronisés
            e.target.getAnimations({ subtree: true }).forEach((a) => {
              if (a.timeline === document.timeline) a.currentTime = 0; // pas les animations liées au défilement
            });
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
        movePill();
      }
    });
  },
  { rootMargin: '-45% 0px -50% 0px' }
);
sections.forEach((s) => navObs.observe(s));

// pastille qui glisse sous le lien actif (menu horizontal uniquement)
const pill = document.createElement('span');
pill.className = 'nav-pill';
pill.setAttribute('aria-hidden', 'true');
nav.prepend(pill);
nav.classList.add('has-pill');
function movePill() {
  const active = nav.querySelector('a.is-active');
  const horizontal = getComputedStyle(nav).flexDirection === 'row';
  nav.classList.toggle('has-pill', horizontal);
  if (!active || !horizontal) { pill.classList.remove('is-on'); return; }
  pill.style.width = active.offsetWidth + 'px';
  pill.style.transform = `translateX(${active.offsetLeft}px)`;
  pill.classList.add('is-on');
}
// passe la pastille du lien actif au haut de la page : on la cache
window.addEventListener('scroll', () => {
  if (scrollY < innerHeight * 0.4) { links.forEach((a) => a.classList.remove('is-active')); movePill(); }
}, { passive: true });
window.addEventListener('resize', movePill);
document.fonts && document.fonts.ready.then(movePill);

// ---------- Filtres des projets ----------
const grid = document.getElementById('projectGrid');
const moreBtn = document.getElementById('moreProjects');
function showAllProjects() {
  grid.classList.add('show-all');
  if (moreBtn) { moreBtn.setAttribute('aria-expanded', 'true'); moreBtn.parentElement.hidden = true; }
}
if (moreBtn) moreBtn.addEventListener('click', () => withTransition(showAllProjects));

// les cartes glissent vers leur nouvelle place (View Transitions), sinon cascade simple
function withTransition(update, fallback) {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    update(); if (fallback) fallback(); return;
  }
  const items = grid.querySelectorAll('.card, .year-sep');
  items.forEach((el, i) => { el.style.viewTransitionName = 'lab-' + i; });
  root.classList.add('vt-filter');
  const t = document.startViewTransition(update);
  t.finished.finally(() => {
    root.classList.remove('vt-filter');
    items.forEach((el) => { el.style.viewTransitionName = ''; });
  });
}
const chips = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('#projectGrid .card');
// nombre de projets par filtre
chips.forEach((chip) => {
  const f = chip.dataset.filter;
  const n = [...cards].filter((c) => f === 'all' || c.dataset.cat === f).length;
  const badge = document.createElement('span');
  badge.className = 'chip-count';
  badge.textContent = n;
  badge.setAttribute('aria-label', n + ' projets');
  chip.append(badge);
});
chips.forEach((chip) =>
  chip.addEventListener('click', () => withTransition(() => {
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
  }, cascade))
);
// repli sans View Transitions : les cartes restantes réapparaissent en cascade
function cascade() {
  let k = 0;
  cards.forEach((card) => {
    card.classList.remove('is-refiltered');
    if (card.hidden) return;
    void card.offsetWidth; // relance l'animation
    card.style.setProperty('--k', Math.min(k++, 12));
    card.classList.add('is-refiltered');
  });
}
cards.forEach((card) => card.addEventListener('animationend', (e) => {
  if (e.animationName === 'card-in') card.classList.remove('is-refiltered');
}));

// ---------- Projets phares : « Lire la suite » ----------
document.querySelectorAll('.more-toggle').forEach((btn) => {
  const panel = document.getElementById(btn.getAttribute('aria-controls'));
  const label = btn.querySelector('.more-label');
  if (!panel) return;
  panel.inert = true; // contenu replié : hors du parcours clavier
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    panel.classList.toggle('is-open', open);
    panel.inert = !open;
    label.textContent = open ? 'Réduire' : 'Lire la suite';
    // en repliant un long texte, on garde le bouton à l'écran
    if (!open && btn.getBoundingClientRect().top < 80) {
      btn.scrollIntoView({ block: 'center', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    }
  });
});

// ---------- Chiffres qui défilent à l'apparition ----------
(function () {
  const counts = document.querySelectorAll('.count');
  if (!counts.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const fmt = (v, dec) => {
    const [int, frac] = v.toFixed(dec).split('.');
    return int.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (frac ? ',' + frac : '');
  };
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      obs.unobserve(e.target);
      const el = e.target, to = parseFloat(el.dataset.to), dec = +(el.dataset.dec || 0);
      const dur = 1400, t0 = performance.now();
      const tick = (now) => {
        const p = Math.min((now - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = fmt(to * eased, dec);
        if (p < 1) requestAnimationFrame(tick);
      };
      el.textContent = fmt(0, dec);
      requestAnimationFrame(tick);
    });
  }, { threshold: 1 });
  counts.forEach((el) => obs.observe(el));
})();

// ---------- Halo lumineux qui suit la souris sur les cartes ----------
if (matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.card, .feature, .skill-group').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
}

// ---------- Bouton de retour en haut (avec progression de lecture) ----------
(function () {
  const btn = document.getElementById('toTop');
  const ring = document.getElementById('toTopRing');
  if (!btn) return;
  const LEN = 138.23; // circonférence du cercle (r = 22)
  let ticking = false;
  function update() {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(scrollY / max, 1) : 0;
    btn.classList.toggle('is-shown', scrollY > innerHeight * 0.8);
    if (ring) ring.style.strokeDashoffset = String(LEN * (1 - p));
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    history.replaceState(null, '', location.pathname + location.search);
    document.querySelector('.brand').focus({ preventScroll: true });
  });
})();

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
