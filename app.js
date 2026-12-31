// Glow Finder — AI treatment recommender (demo). Recommends only verified
// Lou's Beauty Lounge treatments. Nothing is sent anywhere.
const transcript = document.querySelector('#transcript');
const chipsBox = document.querySelector('#chips');
const composer = document.querySelector('#composer');
const input = document.querySelector('#chatInput');
const summary = document.querySelector('#summary');
const summaryList = document.querySelector('#summaryList');

const TREATMENTS = {
  natural: { name: 'Korean Lash Lift', price: '£35',
    why: 'A Korean lash lift enhances your own lashes — lifted, curled and wide-awake with zero mascara and very little upkeep. It is the soft, natural finish you asked for.' },
  glam: { name: 'Bespoke Eyelash Extensions', price: '£45',
    why: 'Bespoke extensions are designed around your eye shape, so you get real length and fullness that still looks like you — just more. Perfect for the full-glam finish.' },
  glow: { name: 'Korean Glass-Skin Facial', price: '£40',
    why: 'The Korean glass-skin facial is all about that dewy, luminous, lit-from-within finish — skin that looks hydrated and glowing before any make-up goes on.' },
  brows: { name: 'Eyebrow Wax, Tint & Shape', price: '£18',
    why: 'Waxing, tinting and shaping together give brows definition and symmetry — the frame that makes every other treatment look better.' },
};

let state, step;
function reset(presetGoal) {
  state = { goal: presetGoal || null, occasion: null, maintenance: null, name: null, day: null };
  step = presetGoal ? 'occasion' : 'goal';
  transcript.innerHTML = '';
  summary.hidden = true;
  bot("Hello, I'm the <strong>Glow Finder</strong> — Lou's AI treatment assistant (demo). I'll match you to a real treatment in about 30 seconds.");
  if (presetGoal) {
    bot(`Lovely choice — you picked the <strong>${label(presetGoal)}</strong> mood. What's the occasion?`);
    showChips(['Everyday confidence', 'A special event', 'Holiday coming up', 'Just a treat for me']);
  } else {
    bot('First — what look are you chasing?');
    showChips(['Soft & natural lift', 'Full glam lashes', 'Glass-skin glow', 'Brows, perfected']);
  }
}
function label(g) {
  return { natural: 'Soft & Natural', glam: 'Full Glam', glow: 'Glass-Skin Glow', brows: 'Brows, Perfected' }[g];
}
function bot(html) {
  const d = document.createElement('div');
  d.className = 'msg bot'; d.innerHTML = html;
  transcript.appendChild(d); transcript.scrollTop = transcript.scrollHeight;
}
function user(text) {
  const d = document.createElement('div');
  d.className = 'msg user'; d.textContent = text;
  transcript.appendChild(d); transcript.scrollTop = transcript.scrollHeight;
}
function showChips(list) {
  chipsBox.innerHTML = '';
  list.forEach(t => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = t;
    b.onclick = () => handle(t);
    chipsBox.appendChild(b);
  });
}
function detectGoal(t) {
  t = t.toLowerCase();
  if (/brow/.test(t)) return 'brows';
  if (/glass|skin|glow|facial|dewy/.test(t)) return 'glow';
  if (/glam|extension|full|dramatic|volume/.test(t)) return 'glam';
  if (/natural|lift|soft|subtle|mascara/.test(t)) return 'natural';
  return null;
}
function recommend() {
  const t = TREATMENTS[state.goal];
  let extra = '';
  if (/event|wedding|party|special/i.test(state.occasion || ''))
    extra = ' For a special occasion, booking a few days ahead is a good idea so everything settles beautifully.';
  if (/low|minimal|none|easy/i.test(state.maintenance || '') && state.goal === 'glam')
    extra += ' One honest note: extensions need infill upkeep — if you want truly low maintenance, the Korean Lash Lift is the easier road.';
  bot(`My recommendation for you: <strong>${t.name}</strong> (demo price ${t.price} — concept only).<br><br>${t.why}${extra}`);
  bot('Shall I draft your booking request? What name shall I put on it?');
  step = 'name'; showChips([]);
}
function finish() {
  const t = TREATMENTS[state.goal];
  bot(`All set, <strong>${state.name}</strong> — your demo booking request is drafted below. Nothing has been sent: to book for real, message <strong>@lous.beauty.loft</strong> on Instagram with these details. The lounge normally opens Tuesday–Saturday with late-evening appointments, so your preferred day fits the pattern.`);
  summaryList.innerHTML =
    `<dt>Name</dt><dd>${state.name}</dd>` +
    `<dt>Treatment</dt><dd>${t.name}</dd>` +
    `<dt>Occasion</dt><dd>${state.occasion}</dd>` +
    `<dt>Upkeep style</dt><dd>${state.maintenance}</dd>` +
    `<dt>Preferred day</dt><dd>${state.day}</dd>` +
    `<dt>Demo price</dt><dd>${t.price} — demo price, concept only</dd>`;
  summary.hidden = false;
  step = 'done';
  showChips(['Start again']);
}
function handle(raw) {
  const text = raw.trim();
  if (!text) return;
  user(text);
  if (step === 'done') { reset(); return; }
  if (step === 'goal') {
    const g = detectGoal(text);
    if (!g) { bot('I want to get this right — is it a <strong>natural lift</strong>, <strong>full glam</strong>, <strong>skin glow</strong>, or <strong>brows</strong> you are after?'); return; }
    state.goal = g;
    bot(`<strong>${label(g)}</strong> — beautiful. What's the occasion?`);
    step = 'occasion';
    showChips(['Everyday confidence', 'A special event', 'Holiday coming up', 'Just a treat for me']);
  } else if (step === 'occasion') {
    state.occasion = text;
    bot('And how much upkeep are you happy with between appointments?');
    step = 'maintenance';
    showChips(['Low maintenance, please', 'Happy with regular upkeep', 'Whatever gets the best result']);
  } else if (step === 'maintenance') {
    state.maintenance = text;
    recommend();
  } else if (step === 'name') {
    state.name = text.replace(/^(i'?m|my name is|it'?s)\s+/i, '').slice(0, 40);
    bot(`Thank you, <strong>${state.name}</strong>. Which day suits you best? The lounge normally opens Tuesday–Saturday, with late evenings available.`);
    step = 'day';
    showChips(['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'A late evening']);
  } else if (step === 'day') {
    state.day = text;
    finish();
  }
}
composer.addEventListener('submit', e => {
  e.preventDefault();
  const v = input.value; input.value = '';
  handle(v);
});
document.querySelector('#glowRestart').addEventListener('click', () => reset());

// Look picker feeds the Glow Finder
document.querySelectorAll('.look-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.look-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    reset(card.dataset.look);
    document.querySelector('#glow-finder').scrollIntoView({ behavior: 'smooth' });
  });
});

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

reset();

// ===== 3D scroll film + depth parallax (transform/opacity only) =====
(function () {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const film = document.querySelector('#film');
  const panels = [...document.querySelectorAll('.film-panel')];
  const bar = document.querySelector('#filmBar');
  const title = document.querySelector('#filmTitle');
  const caption = document.querySelector('#filmCaption');
  const heroMedia = document.querySelector('.hero-media');
  const heroCopy = document.querySelector('.hero-copy');
  const menuArches = [...document.querySelectorAll('.menu-media .arch')];
  const SCENES = [
    ['Lashes, <em>lifted.</em>', 'Bespoke extensions and Korean lash lifts, designed around your eyes.'],
    ['Skin, <em>glowing.</em>', 'Korean glass-skin facials for that dewy, lit-from-within finish.'],
    ['A lounge of <em>her own.</em>', 'From her nan\u2019s loft to Crown Courtyard — opened 28 November 2026.'],
  ];
  if (reduced || !film || !panels.length) return;
  let target = window.scrollY, current = target, scene = -1, running = false;
  const clamp01 = v => Math.min(1, Math.max(0, v));
  function render() {
    current += (target - current) * 0.09; // smooth inertia
    if (Math.abs(target - current) < 0.05) current = target;
    const vh = window.innerHeight;
    // hero depth parallax (camera push-in as you leave)
    const hp = clamp01(current / vh);
    if (heroMedia) heroMedia.style.transform = `rotateY(${-7 * hp}deg) translateZ(${-60 * hp}px) translateY(${34 * hp}px)`;
    if (heroCopy) heroCopy.style.transform = `translateY(${-26 * hp}px)`;
    // pinned film scrub
    const total = film.offsetHeight - vh;
    const p = clamp01((current - film.offsetTop) / Math.max(1, total)); // inertia-smoothed scrub
    const pos = p * (panels.length - 1); // 0..2 continuous
    panels.forEach((panel, i) => {
      const d = i - pos; // signed distance from centre stage
      const ad = Math.abs(d);
      const x = d * 42; // % sideways
      const ry = -d * 42; // deg, turning like a video frame
      const scale = 1 - Math.min(ad, 1.6) * 0.18;
      const z = -ad * 190;
      panel.style.transform = `translateX(${x}%) translateZ(${z}px) rotateY(${ry}deg) scale(${scale})`;
      panel.style.opacity = String(Math.max(0.12, 1 - ad * 0.62));
      panel.style.zIndex = String(10 - Math.round(ad * 3));
    });
    if (bar) bar.style.width = (p * 100).toFixed(1) + '%';
    const idx = Math.round(pos);
    if (idx !== scene && SCENES[idx]) {
      scene = idx;
      title.innerHTML = SCENES[idx][0];
      caption.textContent = SCENES[idx][1];
    }
    // menu arch depth drift
    menuArches.forEach((arch, i) => {
      const r = arch.getBoundingClientRect();
      const mp = clamp01((vh - r.top) / (vh + r.height));
      arch.style.transform = `rotateY(${(i ? -1 : 1) * (1 - mp) * 9}deg) translateY(${(0.5 - mp) * 26}px)`;
    });
    if (current !== target) requestAnimationFrame(render); else running = false;
  }
  function kick() { target = window.scrollY; if (!running) { running = true; requestAnimationFrame(render); } }
  window.addEventListener('scroll', kick, { passive: true });
  window.addEventListener('resize', kick);
  kick();
  // 3D tilt on look cards (pointer devices only)
  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.querySelectorAll('.look-card').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -10;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 12;
        card.style.transform = `translateY(-6px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }
})();
