'use strict';

/* =========================================================
   Bonnes Choses : note les bonnes choses de ta journée.
   Tout est stocké localement sur l'appareil (localStorage).
   ========================================================= */

// ---------- Icônes dessinées à l'encre (même trait que la mascotte) ----------

const ICONS = {
  gens: '<circle class="f-blush" cx="11.5" cy="11" r="4.5"/><path class="f-leaf" d="M3.5 27c0-5.5 3.6-8.5 8-8.5s8 3 8 8.5z"/><circle class="f-sun" cx="22" cy="12.5" r="3.8"/><path class="f-leaf2" d="M18.6 20.2c1-.9 2.2-1.4 3.6-1.4 3.8 0 6.6 3 6.6 8.2h-9.3"/>',
  corps: '<path d="M9 16h14"/><rect class="f-leaf" x="5" y="9.5" width="4.5" height="13" rx="1.6"/><rect class="f-leaf" x="22.5" y="9.5" width="4.5" height="13" rx="1.6"/><path d="M2.5 13v6M29.5 13v6"/>',
  repas: '<path class="f-cream" d="M4.5 16h23c0 6.2-5 10.5-11.5 10.5S4.5 22.2 4.5 16z"/><path class="f-leaf" d="M10 16c.8-2.6 3.6-3.6 6-2 1.8-1.7 4.6-1 5.6 2"/><path d="M11.5 4.5c-1.5 2 1.5 3 0 5M16.5 3.5c-1.5 2 1.5 3 0 5M21.5 4.5c-1.5 2 1.5 3 0 5"/>',
  fierte: '<path d="M8 28.5V4.5"/><path class="f-sun" d="M8 6c4-2 7 2 11 0s5-1 6.5 0v10c-1.5-1-3.5-2-6.5 0s-7-2-11 0z"/>',
  calme: '<path class="f-cream" d="M5.5 13h16v7a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7z"/><path d="M21.5 15h2a3 3 0 0 1 0 6h-2"/><path d="M10.5 4.5c-1.5 2 1.5 3 0 5M15.5 4.5c-1.5 2 1.5 3 0 5"/>',
  dehors: '<path d="M16 28v-9"/><path class="f-leaf" d="M16 3.5c5 0 8.5 4 8.5 8.3 0 4.3-3.4 7.4-8.5 7.4s-8.5-3.1-8.5-7.4C7.5 7.5 11 3.5 16 3.5z"/><path d="M16 21l-3.5-2.5M16 18.5l3-2"/><path d="M8 28h16"/>',
  plaisir: '<path d="M12 23V7.5l13-3V20"/><ellipse class="f-leaf" cx="8.8" cy="23.5" rx="3.6" ry="3"/><ellipse class="f-leaf" cx="21.8" cy="20.5" rx="3.6" ry="3"/>',
  autre: '<path class="f-sun" d="M16 3.5c1.3 7 4 9.7 11 12-7 1.3-9.7 4-11 12-1.3-8-4-10.7-11-12 7-2.3 9.7-5 11-12z"/>',
  matin: '<path class="f-sun" d="M7 21a9 9 0 0 1 18 0z"/><path d="M3 21h26M7.5 25.5h17M16 6v3.5M6.5 10.5l2.2 2.2M25.5 10.5l-2.2 2.2"/>',
  aprem: '<circle class="f-sun" cx="16" cy="16" r="6.2"/><path d="M16 3v3M16 26v3M3 16h3M26 16h3M6.8 6.8l2.1 2.1M23.1 23.1l2.1 2.1M6.8 25.2l2.1-2.1M23.1 8.9l2.1-2.1"/>',
  soir: '<path class="f-sun" d="M19.5 4.5a11.5 11.5 0 1 0 8.5 15.5A9.5 9.5 0 0 1 19.5 4.5z"/><path class="f-cream" d="M25 4l.8 2.2L28 7l-2.2.8L25 10l-.8-2.2L22 7l2.2-.8z"/>',
  coeur: '<path class="f-blush" d="M16 27.5S4 20.5 4 12.3A6.2 6.2 0 0 1 16 10a6.2 6.2 0 0 1 12 2.3c0 8.2-12 15.2-12 15.2z"/>',
  feuille: '<path class="f-leaf" d="M5.5 26.5C5.5 14 13 5.5 27 5c0 14-8.5 21.5-21.5 21.5z"/><path d="M5.5 26.5L18 14"/>',
  calendrier: '<rect class="f-cream" x="5" y="7" width="22" height="20" rx="4"/><path d="M5 13h22M11 4v6M21 4v6"/>',
  telephone: '<rect class="f-cream" x="9" y="3.5" width="14" height="25" rx="3.5"/><path d="M14 24.5h4"/>',
  porte: '<path class="f-cream" d="M6 28V14a10 10 0 0 1 20 0v14z"/><path d="M16 4v24M6 28h20M11 14v14M21 14v14"/><circle class="f-sun" cx="16" cy="12" r="2.4"/>',
  hasard: '<rect class="f-cream" x="5" y="5" width="22" height="22" rx="5"/><circle class="f-ink" cx="11" cy="11" r="1.6"/><circle class="f-ink" cx="16" cy="16" r="1.6"/><circle class="f-ink" cx="21" cy="21" r="1.6"/>',
};

function icon(name, cls = '') {
  return `<svg class="ico ${cls}" viewBox="0 0 32 32" aria-hidden="true">${ICONS[name] || ICONS.autre}</svg>`;
}

// ---------- Données de base ----------

const CATEGORIES = [
  { id: 'gens',   emo: icon('gens'), label: 'Des gens' },
  { id: 'corps',  emo: icon('corps'), label: 'Sport & corps' },
  { id: 'repas',  emo: icon('repas'), label: 'Bien mangé' },
  { id: 'fierte', emo: icon('fierte'), label: 'Une réussite' },
  { id: 'calme',  emo: icon('calme'), label: 'Moment calme' },
  { id: 'dehors', emo: icon('dehors'), label: 'Dehors' },
  { id: 'plaisir',emo: icon('plaisir'), label: 'Petit plaisir' },
  { id: 'autre',  emo: icon('autre'), label: 'Autre' },
];
const CAT = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

// Questions qui changent chaque jour (garder la fraîcheur, cf. Lyubomirsky)
const PROMPTS = [
  "Qu'est-ce qui t'a fait sourire aujourd'hui ?",
  "Qui a rendu ta journée un peu meilleure ?",
  "De quoi es-tu fier aujourd'hui, même un tout petit peu ?",
  "Quel petit plaisir as-tu eu aujourd'hui ?",
  "Qu'est-ce qui s'est mieux passé que prévu ?",
  "Quel moment aimerais-tu revivre ?",
  "Qu'est-ce que ton corps a apprécié aujourd'hui ?",
  "Qu'as-tu appris ou découvert aujourd'hui ?",
  "Quelle conversation t'a fait du bien ?",
  "Qu'est-ce qui était beau aujourd'hui ?",
  "Quelle chose simple s'est bien passée ?",
  "Pour quoi peux-tu dire merci aujourd'hui ?",
];

// Bilan du soir : on reparcourt la journée dans l'ordre (méthode Kahneman),
// puis par thèmes, pour faire remonter ce qu'on aurait oublié.
const REVIEW_STEPS = [
  { emo: icon('matin'), q: 'Ce matin…',          hint: 'Un bon réveil, un petit-déj, un trajet agréable, un message sympa ?', cat: 'autre' },
  { emo: icon('aprem'), q: 'Cet après-midi…',     hint: 'Le déjeuner, le travail, une pause, une bonne nouvelle ?', cat: 'autre' },
  { emo: icon('soir'), q: 'Ce soir…',            hint: 'Le dîner, un film, un appel, un moment tranquille ?', cat: 'autre' },
  { emo: icon('gens'), q: 'Des gens',            hint: "Tu as vu, appelé ou écrit à quelqu'un ? Quelqu'un a été gentil ?", cat: 'gens' },
  { emo: icon('corps'), q: 'Ton corps',           hint: 'Sport, marche, bien mangé, bien dormi, une douche chaude ?', cat: 'corps' },
  { emo: icon('fierte'), q: 'Une petite victoire', hint: "Une tâche finie, un truc que tu as osé, un progrès, même minuscule ?", cat: 'fierte' },
];

const DAY_MS = 86400000;
const WEEKDAYS_SHORT = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

// ---------- Stockage ----------

const STORE_KEY = 'bonnes-choses:v1';
const DEFAULT_SETTINGS = { savor: true, askWhy: true, reminderTime: '21:30', prayerSize: 19 };

function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      return { entries: data.entries || [], prayerDays: data.prayerDays || [], settings: { ...DEFAULT_SETTINGS, ...(data.settings || {}) } };
    }
  } catch (_) { /* stockage indisponible : on continue en mémoire */ }
  return { entries: [], prayerDays: [], settings: { ...DEFAULT_SETTINGS } };
}

let state = load();

function save() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch (_) {
    toast("⚠️ Impossible d'enregistrer sur cet appareil");
  }
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function addEntry({ text, cat = 'autre', why = '', date = currentDay }) {
  const entry = { id: uid(), date, text: text.trim(), cat, why: why.trim(), createdAt: Date.now() };
  state.entries.push(entry);
  save();
  return entry;
}

function deleteEntry(id) {
  state.entries = state.entries.filter((e) => e.id !== id);
  save();
}

function entriesOn(day) {
  return state.entries.filter((e) => e.date === day).sort((a, b) => a.createdAt - b.createdAt);
}

// ---------- Dates ----------

function dayKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${dd}`;
}
function parseDay(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}
function addDays(key, n) {
  const d = parseDay(key);
  d.setDate(d.getDate() + n);
  return dayKey(d);
}
function mondayOf(key) {
  const d = parseDay(key);
  const offset = (d.getDay() + 6) % 7; // lundi = 0
  d.setDate(d.getDate() - offset);
  return dayKey(d);
}
function fmtDay(key, opts = { weekday: 'long', day: 'numeric', month: 'long' }) {
  return parseDay(key).toLocaleDateString('fr-FR', opts);
}
function relativeLabel(key) {
  const today = dayKey();
  if (key === today) return "Aujourd'hui";
  if (key === addDays(today, -1)) return 'Hier';
  return fmtDay(key);
}
// Avant 4 h du matin, on considère que c'est encore "hier" (bilan tardif).
function logicalToday() {
  const now = new Date();
  if (now.getHours() < 4) return dayKey(new Date(now.getTime() - DAY_MS));
  return dayKey(now);
}

// ---------- Utilitaires UI ----------

const $view = document.getElementById('view');
const $overlay = document.getElementById('overlay');
const $toast = document.getElementById('toast');

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

let toastTimer;
function toast(msg) {
  $toast.textContent = msg;
  $toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $toast.hidden = true; }, 2600);
}

// Mascotte : une petite pousse dessinée à l'encre, façon étiquette rétro.
function mascot(cls = '') {
  return `
  <svg class="mascot ${cls}" viewBox="0 0 130 140" aria-hidden="true">
    <g stroke="#1f2a22" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M64 40 C62 28 63 20 68 12" fill="none"/>
      <path d="M67 18 C78 4 98 6 106 13 C95 25 79 27 67 18Z" fill="#8cc152"/>
      <path d="M80 14 C88 12 94 12 100 13" fill="none" stroke-width="2"/>
      <path d="M64 25 C53 11 33 11 26 18 C37 31 54 33 64 25Z" fill="#6fa540"/>
      <path d="M50 20 C42 18 36 18 31 19" fill="none" stroke-width="2"/>
      <path d="M32 78 C32 52 46 40 64 40 C82 40 96 52 96 78 L96 104 C96 118 84 126 64 126 C44 126 32 118 32 104Z" fill="#f7f4e3"/>
      <path d="M40 58 l3 6 M46 54 l3 6" stroke-width="2" fill="none"/>
      <path d="M32 94 C21 93 15 86 17 78" fill="none"/>
      <path d="M96 92 C106 90 112 82 110 72" fill="none"/>
      <path d="M50 126 v8 h-8 M78 126 v8 h8" fill="none"/>
    </g>
    <path d="M111 50 c1.5 7 3.5 9 10 10.5 c-6.5 1.5 -8.5 3.5 -10 10.5 c-1.5 -7 -3.5 -9 -10 -10.5 c6.5 -1.5 8.5 -3.5 10 -10.5z" fill="#f6c445" stroke="#1f2a22" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="54" cy="76" r="3.6" fill="#1f2a22"/>
    <circle cx="75" cy="76" r="3.6" fill="#1f2a22"/>
    <ellipse cx="46" cy="87" rx="5" ry="3" fill="#f2b8a0"/>
    <ellipse cx="83" cy="87" rx="5" ry="3" fill="#f2b8a0"/>
    <path d="M58 86 Q64.5 93 71 86" fill="none" stroke="#1f2a22" stroke-width="3" stroke-linecap="round"/>
  </svg>`;
}

function shortDay(key) {
  const today = dayKey();
  if (key === today) return "Aujourd'hui";
  if (key === addDays(today, -1)) return 'Hier';
  return fmtDay(key, { weekday: 'short', day: 'numeric', month: 'short' });
}

// Petit saut de la mascotte (rejoue l'animation à chaque appel)
function jump(el) {
  if (!el) return;
  el.classList.remove('jump');
  void el.getBoundingClientRect();
  el.classList.add('jump');
}

// Pluie de feuilles pour fêter la fin du bilan
function leafRain(count = 28) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rain = document.createElement('div');
  rain.className = 'rain';
  const kinds = ['f-leaf', 'f-leaf2', 'f-sun'];
  for (let k = 0; k < count; k++) {
    const leaf = document.createElement('span');
    const cls = kinds[k % kinds.length];
    leaf.innerHTML = cls === 'f-sun' ? icon('autre') : icon('feuille').replace('f-leaf', cls);
    leaf.style.left = `${Math.random() * 100}%`;
    leaf.style.setProperty('--size', `${18 + Math.random() * 18}px`);
    leaf.style.setProperty('--dur', `${2.2 + Math.random() * 1.8}s`);
    leaf.style.setProperty('--delay', `${Math.random() * 0.9}s`);
    leaf.style.setProperty('--spin', `${(Math.random() < 0.5 ? -1 : 1) * (180 + Math.random() * 360)}deg`);
    leaf.style.setProperty('--drift', `${(Math.random() - 0.5) * 120}px`);
    rain.appendChild(leaf);
  }
  document.body.appendChild(rain);
  setTimeout(() => rain.remove(), 5200);
}

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function promptOfDay(key) {
  const n = Math.floor(parseDay(key).getTime() / DAY_MS);
  return PROMPTS[((n % PROMPTS.length) + PROMPTS.length) % PROMPTS.length];
}

function entryHTML(e, { deletable = false, showDate = false } = {}) {
  const c = CAT[e.cat] || CAT.autre;
  return `
    <li class="entry">
      <div class="emo" aria-hidden="true">${c.emo}</div>
      <div class="body">
        ${showDate ? `<div class="small muted">${esc(relativeLabel(e.date))}</div>` : ''}
        <div class="txt">${esc(e.text)}</div>
        ${e.why ? `<div class="why">↳ ${esc(e.why)}</div>` : ''}
      </div>
      ${deletable ? `<button class="del" data-del="${e.id}" aria-label="Supprimer">✕</button>` : ''}
    </li>`;
}

function chipsHTML(selected, attr = 'data-cat') {
  return CATEGORIES.map((c) =>
    `<button type="button" class="chip" ${attr}="${c.id}" aria-pressed="${c.id === selected}">${c.emo} ${c.label}</button>`
  ).join('');
}

// ---------- Navigation ----------

let currentTab = 'today';
let currentDay = logicalToday();
let weekStart = mondayOf(logicalToday());
let selectedCat = 'autre';

function go(tab) {
  currentTab = tab;
  document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === tab));
  render();
  window.scrollTo(0, 0);
}

function render() {
  ({ today: renderToday, prayer: renderPrayer, memories: renderMemories, week: renderWeek, settings: renderSettings })[currentTab]();
}

document.querySelectorAll('.tab').forEach((t) => t.addEventListener('click', () => go(t.dataset.tab)));

// ---------- Écran : Aujourd'hui ----------

let introPlayed = false;

function renderToday({ celebrate = false } = {}) {
  const intro = !introPlayed;
  introPlayed = true;
  const today = logicalToday();
  const list = entriesOn(currentDay);
  const isToday = currentDay === today;

  // Semaine en cours : jours notés (pas de "série" qui retombe à zéro)
  const mon = mondayOf(today);
  let daysDone = 0;
  const dots = WEEKDAYS_SHORT.map((l, i) => {
    const k = addDays(mon, i);
    const on = state.entries.some((e) => e.date === k);
    if (on) daysDone++;
    return `<div class="dot ${on ? 'on' : ''} ${k === today ? 'today' : ''}" title="${esc(fmtDay(k))}">${l}</div>`;
  }).join('');

  $view.innerHTML = `
    <div class="${intro ? 'intro' : ''}">
    <section class="hero">
      <div class="hero-top r" style="--d:0ms">
        <button class="iconbtn" id="prevDay" aria-label="Jour précédent">‹</button>
        <svg class="arch" viewBox="0 0 260 50" aria-hidden="true">
          <path id="archPath" d="M6 48 Q130 -4 254 48" fill="none"/>
          <text><textPath href="#archPath" startOffset="50%" text-anchor="middle">TON JOURNAL DES</textPath></text>
        </svg>
        <button class="iconbtn" id="nextDay" aria-label="Jour suivant" ${isToday ? 'disabled' : ''}>›</button>
      </div>
      <h1 class="logo r" style="--d:120ms">bonnes choses</h1>
      ${mascot('hero-mascot')}
      <svg class="banner" style="--d:420ms" viewBox="0 0 340 76" role="img" aria-label="${esc(relativeLabel(currentDay))}">
        <path class="band" d="M14 26 Q170 0 326 26 L312 46 L330 68 Q170 42 10 68 L28 46 Z"/>
        <path id="bannerPath" d="M30 52 Q170 28 310 52" fill="none"/>
        <text><textPath href="#bannerPath" startOffset="50%" text-anchor="middle">${esc(shortDay(currentDay).toUpperCase())}</textPath></text>
      </svg>
      <p class="tagline r" style="--d:520ms">${esc(fmtDay(currentDay))}</p>
      <div class="meta r" style="--d:580ms">
        <span>[${daysDone}/7 JOURS]</span>
        <span>${icon('feuille', 'ico-i')} NOTÉS CETTE SEMAINE</span>
      </div>
      <div class="weekdots r" style="--d:640ms"><div class="dots">${dots}</div></div>
    </section>

    <div class="card quick r" style="--d:700ms">
      <p class="prompt">${esc(promptOfDay(currentDay))}</p>
      <textarea id="quickText" rows="2" placeholder="Ex : j'ai passé une bonne séance de sport" enterkeyhint="done"></textarea>
      <div class="chips" id="quickChips">${chipsHTML(selectedCat)}</div>
      <div class="row end"><button class="btn" id="quickAdd" disabled>Ajouter</button></div>
    </div>

    <button class="btn big block accent r" style="--d:760ms" id="startReview">${icon('soir', 'ico-i')} Faire le bilan de ${isToday ? 'ma journée' : 'cette journée'}</button>
    <p class="small muted r" style="--d:800ms;text-align:center;margin:8px 0 0">2 minutes, guidé, pour ne rien oublier</p>

    <h2>${list.length ? `${list.length} bonne${list.length > 1 ? 's' : ''} chose${list.length > 1 ? 's' : ''}` : 'Rien pour l’instant'}</h2>
    <div class="card">
      ${list.length
        ? `<ul class="entries">${list.map((e) => entryHTML(e, { deletable: true })).join('')}</ul>`
        : `<div class="empty">${mascot('small')}Une seule petite chose suffit.<br/>Même « j'ai bien dormi » compte.</div>`}
    </div>
    </div>
  `;

  // La mascotte réagit : saut de joie après un ajout, et quand on la touche.
  const $m = $view.querySelector('.hero-mascot');
  if (celebrate) jump($m);
  $m.addEventListener('click', () => jump($m));

  const $text = document.getElementById('quickText');
  const $add = document.getElementById('quickAdd');
  $text.addEventListener('input', () => { $add.disabled = !$text.value.trim(); });
  $text.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); $add.click(); }
  });
  document.getElementById('quickChips').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-cat]');
    if (!b) return;
    selectedCat = b.dataset.cat;
    ev.currentTarget.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', c === b));
  });
  $add.addEventListener('click', () => {
    const text = $text.value.trim();
    if (!text) return;
    const entry = addEntry({ text, cat: selectedCat });
    selectedCat = 'autre';
    afterAdd(entry, () => renderToday({ celebrate: true }));
  });

  document.getElementById('prevDay').addEventListener('click', () => { currentDay = addDays(currentDay, -1); renderToday(); });
  document.getElementById('nextDay').addEventListener('click', () => {
    if (currentDay < today) { currentDay = addDays(currentDay, 1); renderToday(); }
  });
  document.getElementById('startReview').addEventListener('click', () => startReview(currentDay));
  bindDeletes(renderToday);
}

function bindDeletes(rerender) {
  $view.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
    if (confirm('Supprimer cette bonne chose ?')) { deleteEntry(b.dataset.del); rerender(); }
  }));
}

// Après un ajout : "pourquoi ?" (Seligman) puis savourer (Hanson)
function afterAdd(entry, done) {
  const finish = () => (state.settings.savor ? savor(entry, done) : (toast('Noté !'), done()));
  if (state.settings.askWhy) askWhy(entry, finish);
  else finish();
}

function askWhy(entry, next) {
  openOverlay(`
    <div class="overlay-inner" style="justify-content:center">
      <div class="step-emoji">${(CAT[entry.cat] || CAT.autre).emo}</div>
      <p class="step-q">« ${esc(entry.text)} »</p>
      <p class="step-hint">Pourquoi c'est arrivé, à ton avis ? (facultatif)</p>
      <textarea id="whyText" class="search" rows="2" placeholder="Ex : parce que je me suis motivé à y aller" style="min-height:70px"></textarea>
      <div class="row">
        <button class="btn ghost" id="whySkip">Passer</button>
        <span class="spacer"></span>
        <button class="btn" id="whyOk">Valider</button>
      </div>
    </div>`);
  const $w = document.getElementById('whyText');
  setTimeout(() => $w.focus(), 50);
  const close = (keep) => {
    if (keep && $w.value.trim()) {
      const e = state.entries.find((x) => x.id === entry.id);
      if (e) { e.why = $w.value.trim(); save(); }
    }
    closeOverlay();
    next();
  };
  document.getElementById('whySkip').addEventListener('click', () => close(false));
  document.getElementById('whyOk').addEventListener('click', () => close(true));
}

function savor(entry, done) {
  const el = document.createElement('div');
  el.className = 'savor';
  el.innerHTML = `
    <div>
      <div class="orb">${mascot()}</div>
      <p>Revis ce moment quelques secondes…</p>
      <small>« ${esc(entry.text)} »</small><br/>
      <button class="btn" id="savorDone">C'est savouré 🙂</button>
    </div>`;
  document.body.appendChild(el);
  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    el.remove();
    done();
  };
  el.querySelector('#savorDone').addEventListener('click', close);
  setTimeout(close, 12000);
}

// ---------- Overlay générique ----------

function openOverlay(html) {
  $overlay.innerHTML = html;
  $overlay.hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeOverlay() {
  $overlay.hidden = true;
  $overlay.innerHTML = '';
  document.body.style.overflow = '';
}

// ---------- Bilan du soir guidé ----------

function startReview(day) {
  let i = 0;
  const added = [];

  const step = () => {
    if (i >= REVIEW_STEPS.length) return endReview();
    const s = REVIEW_STEPS[i];
    const stepAdded = added.filter((a) => a.step === i);
    openOverlay(`
      <div class="overlay-inner">
        <div class="row">
          <button class="linkbtn" id="rvClose">Fermer</button>
          <span class="spacer"></span>
          <span class="small muted">${i + 1} / ${REVIEW_STEPS.length}</span>
        </div>
        <div class="progress"><div style="width:${(i / REVIEW_STEPS.length) * 100}%"></div></div>
        <div class="step-emoji">${s.emo}</div>
        <p class="step-q">${esc(s.q)}</p>
        <p class="step-hint">${esc(s.hint)}</p>
        <textarea id="rvText" class="search" rows="2" placeholder="Écris 2-3 mots, puis + pour en ajouter une autre" style="min-height:70px" enterkeyhint="enter"></textarea>
        <div class="row">
          <button class="btn soft" id="rvAdd">+ Ajouter</button>
          <span class="spacer"></span>
          <button class="btn" id="rvNext">${stepAdded.length ? 'Suivant →' : 'Rien ici, suivant →'}</button>
        </div>
        <ul class="step-added">${stepAdded.map((a) => `<li>${esc(a.entry.text)}</li>`).join('')}</ul>
      </div>`);

    const $t = document.getElementById('rvText');
    const $next = document.getElementById('rvNext');
    setTimeout(() => $t.focus(), 50);
    const commit = () => {
      const text = $t.value.trim();
      if (!text) return false;
      added.push({ step: i, entry: addEntry({ text, cat: s.cat, date: day }) });
      return true;
    };
    $t.addEventListener('input', () => {
      $next.textContent = ($t.value.trim() || stepAdded.length) ? 'Suivant →' : 'Rien ici, suivant →';
    });
    $t.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); if (commit()) step(); }
    });
    document.getElementById('rvAdd').addEventListener('click', () => { if (commit()) step(); else $t.focus(); });
    $next.addEventListener('click', () => { commit(); i++; step(); });
    document.getElementById('rvClose').addEventListener('click', () => { commit(); endReview(); });
  };

  const endReview = () => {
    const n = added.length;
    const total = entriesOn(day).length;
    openOverlay(`
      <div class="overlay-inner" style="justify-content:center;text-align:center">
        ${mascot(n ? 'party' : '')}
        <p class="step-q">${n ? `${n} bonne${n > 1 ? 's' : ''} chose${n > 1 ? 's' : ''} retrouvée${n > 1 ? 's' : ''} !` : 'Pas grave, demain est un autre jour.'}</p>
        <p class="step-hint">${total ? `Ça fait ${total} pour ${esc(relativeLabel(day).toLowerCase())}.` : ''}</p>
        ${n ? `<button class="btn soft block" id="rvSavor" style="margin-bottom:10px">Savourer un de ces moments</button>` : ''}
        <button class="btn block" id="rvDone">Terminer</button>
      </div>`);
    const done = () => { closeOverlay(); go('today'); if (n) jump($view.querySelector('.hero-mascot')); };
    document.getElementById('rvDone').addEventListener('click', done);
    const $s = document.getElementById('rvSavor');
    if ($s) $s.addEventListener('click', () => { closeOverlay(); savor(pick(added).entry, () => go('today')); });
    if (n) leafRain();
  };

  step();
}

// ---------- Écran : Prière de remerciements ----------

// Verset : Psaumes 17:8
const VERSE = {
  he: ['שָׁמְרֵנִי כְּאִישׁוֹן בַּת עָיִן', 'בְּצֵל כְּנָפֶיךָ תַּסְתִּירֵנִי'],
  fr: "Garde-moi comme la prunelle de l'œil ; protège-moi à l'ombre de Tes ailes.",
  ref: 'Psaumes 17:8',
  refHe: 'תהילים י״ז:ח׳',
};

const PRAYER = {
  title: 'Prière de remerciements',
  intro: "Celui qui récitera cette prière régulièrement, méritera de transformer les jugements sévères en doux, et verra ses Téfilot exaucées de la part du Créateur.",
  verses: [
    "Roi des rois, Hachem, Maître du monde : merci.",
    "Merci pour toutes les fois où Tu m'as aidé, soutenu, secouru, encouragé, guéri, protégé et rendu heureux.",
    "Merci de me donner la force d'observer Tes commandements, d'accomplir de bonnes actions et de prier.",
    "Merci pour chaque souffle de vie que Tu m'accordes.",
    "Merci Hachem pour toutes les choses que j'ai et… toutes celles que je n'ai pas.",
    "Merci pour toutes mes réussites et pour tous mes « échecs »… On ne peut apprécier la lumière qu'après avoir été dans l'obscurité… En définitive tout est pour mon bien ultime.",
    "Merci pour tous les gens qui m'ont aidé et pour tous ceux qui se sont opposés à moi, afin que je grandisse.",
    "Merci pour tous les moments de proximité intense avec Toi, à travers l'étude, la prière ou chaque Mitsva.",
    "Merci pour tous les miracles visibles et cachés dont Tu entoures chacun de Tes enfants, au jour le jour.",
    "Merci de nous sauver des mains cruelles de nos ennemis, dans le monde entier.",
    "Tout ce qui vient de Toi est le meilleur pour moi, et a été conçu spécialement pour moi avec une infinie précision, dont seul Toi est capable.",
    "Merci pour l'amour qui m'entoure à travers mes proches, mes amis et ma famille.",
    "Merci d'avoir créé un Univers d'une beauté à couper le souffle : les milliards d'étoiles, la planète bleue, la lune, les montagnes, les fleurs aux couleurs et formes si variées ; Merci encore pour tous ces aliments au goût exquis…",
    "Merci pour tous les Tsadikim que Tu as parsemés à travers toutes les générations et qui nous guident dans le labyrinthe de la vie.",
    "Créateur du monde, je Te demande pardon, du plus profond de mon cœur, lorsque je n'ai pas su apprécier ce que Tu m'avais donné et qu'au lieu de Te remercier, je n'ai fait que me plaindre.",
    "Merci Hachem de pouvoir te dire merci… garde moi près de Toi !",
  ],
};

// Met en valeur le "Merci" d'ouverture de chaque verset.
function verseHTML(text) {
  const m = text.match(/^(Merci)(\s|$)/);
  if (!m) return esc(text);
  return `<span class="merci">Merci</span>${esc(text.slice(5))}`;
}

function renderPrayer() {
  const today = logicalToday();
  const mon = mondayOf(today);
  const days = state.prayerDays || [];
  const doneToday = days.includes(today);
  let weekCount = 0;
  const dots = WEEKDAYS_SHORT.map((l, i) => {
    const k = addDays(mon, i);
    const on = days.includes(k);
    if (on) weekCount++;
    return `<div class="dot ${on ? 'on' : ''} ${k === today ? 'today' : ''}">${l}</div>`;
  }).join('');
  const size = state.settings.prayerSize || 19;
  const last = PRAYER.verses.length - 1;

  $view.innerHTML = `
    <section class="prayer-head">
      <div class="gate" aria-hidden="true">${icon('porte')}</div>
      <svg class="arch" viewBox="0 0 260 50" aria-hidden="true">
        <path id="prArch" d="M6 48 Q130 -4 254 48" fill="none"/>
        <text><textPath href="#prArch" startOffset="50%" text-anchor="middle">CHAQUE JOUR, DIRE</textPath></text>
      </svg>
      <h1 class="logo prayer-title">merci</h1>
      <svg class="banner" viewBox="0 0 340 76" role="img" aria-label="${esc(PRAYER.title)}">
        <path class="band" d="M14 26 Q170 0 326 26 L312 46 L330 68 Q170 42 10 68 L28 46 Z"/>
        <path id="prBanner" d="M30 52 Q170 28 310 52" fill="none"/>
        <text class="banner-sm"><textPath href="#prBanner" startOffset="50%" text-anchor="middle" textLength="262" lengthAdjust="spacingAndGlyphs">PRIÈRE DE REMERCIEMENTS</textPath></text>
      </svg>
    </section>

    <div class="card intro-card">
      <div class="intro-ico" aria-hidden="true">${icon('autre')}</div>
      <p>${esc(PRAYER.intro)}</p>
    </div>

    <div class="row reader-tools">
      <span class="small caps muted">Taille du texte</span>
      <span class="spacer"></span>
      <button class="iconbtn" id="txtMinus" aria-label="Texte plus petit">A−</button>
      <button class="iconbtn" id="txtPlus" aria-label="Texte plus grand">A+</button>
    </div>

    <article class="card prayer" style="--prayer-size:${size}px">
      ${PRAYER.verses.map((v, i) => `
        <p class="verse ${i === 0 ? 'first' : ''} ${i === last ? 'last' : ''}">${verseHTML(v)}</p>
        ${i < last ? `<div class="sep" aria-hidden="true">${icon('feuille')}</div>` : ''}`).join('')}
    </article>

    <h2>Un verset à garder</h2>
    <figure class="verse-card">
      <div class="verse-wings" aria-hidden="true">${icon('feuille')}${icon('autre')}${icon('feuille')}</div>
      <blockquote>
        <p class="he" lang="he" dir="rtl">
          <span class="he-1">${esc(VERSE.he[0])}</span>
          <span class="he-2">${esc(VERSE.he[1])}</span>
        </p>
        <p class="fr">«&nbsp;${esc(VERSE.fr).replace(/(\S+-moi)/g, '<span class="nw">$1</span>')}&nbsp;»</p>
      </blockquote>
      <figcaption>
        <span>${esc(VERSE.ref)}</span>
        <span class="dash" aria-hidden="true">—</span>
        <span lang="he" dir="rtl">${esc(VERSE.refHe)}</span>
      </figcaption>
    </figure>

    <div class="card prayer-track">
      <p class="small caps" style="margin:0 0 10px">Récitée ${weekCount} jour${weekCount > 1 ? 's' : ''} cette semaine</p>
      <div class="weekdots" style="margin:0 0 14px"><div class="dots">${dots}</div></div>
      <button class="btn big block ${doneToday ? 'ghost' : 'accent'}" id="prayDone">
        ${doneToday ? '✓ Récitée aujourd\'hui' : `${icon('coeur', 'ico-i')} Je l'ai récitée aujourd'hui`}
      </button>
    </div>
  `;

  const setSize = (d) => {
    state.settings.prayerSize = Math.min(28, Math.max(15, size + d));
    save();
    const y = window.scrollY;
    renderPrayer();
    window.scrollTo(0, y);
  };
  document.getElementById('txtMinus').addEventListener('click', () => setSize(-2));
  document.getElementById('txtPlus').addEventListener('click', () => setSize(2));
  document.getElementById('prayDone').addEventListener('click', () => {
    if (doneToday) state.prayerDays = days.filter((d) => d !== today);
    else { state.prayerDays = [...days, today]; toast('Amen 🙏'); }
    save();
    const y = window.scrollY;
    renderPrayer();
    window.scrollTo(0, y);
  });
}

// ---------- Écran : Souvenirs ----------

let searchQuery = '';

function renderMemories() {
  const today = logicalToday();
  const lookbacks = [
    { label: 'Il y a 1 an', key: addDays(today, -365) },
    { label: 'Il y a 1 mois', key: dayKey(new Date(parseDay(today).setMonth(parseDay(today).getMonth() - 1))) },
    { label: 'Il y a 1 semaine', key: addDays(today, -7) },
  ];
  const flashbacks = lookbacks
    .map((l) => ({ ...l, list: entriesOn(l.key) }))
    .filter((l) => l.list.length);

  const past = state.entries.filter((e) => e.date !== today);
  const random = past.length ? pick(past) : null;

  const q = searchQuery.toLowerCase();
  const filtered = state.entries
    .filter((e) => !q || e.text.toLowerCase().includes(q) || (e.why || '').toLowerCase().includes(q))
    .sort((a, b) => (a.date === b.date ? b.createdAt - a.createdAt : a.date < b.date ? 1 : -1));
  const groups = [];
  filtered.forEach((e) => {
    const g = groups[groups.length - 1];
    if (g && g.date === e.date) g.list.push(e);
    else groups.push({ date: e.date, list: [e] });
  });

  $view.innerHTML = `
    <h1>Souvenirs</h1>
    <p class="sub">${state.entries.length} bonne${state.entries.length > 1 ? 's' : ''} chose${state.entries.length > 1 ? 's' : ''} au total</p>

    <button class="btn big block accent" id="hardDay" ${state.entries.length ? '' : 'disabled'}>${icon('coeur', 'ico-i')} Journée difficile ? Relis tes bons moments</button>

    ${random ? `
      <h2>Un souvenir au hasard</h2>
      <div class="card memo">
        <div class="when">${esc(relativeLabel(random.date))}</div>
        <div class="txt">${esc(random.text)}</div>
        ${random.why ? `<div class="why muted small">↳ ${esc(random.why)}</div>` : ''}
        <div class="row end"><button class="linkbtn" id="another">${icon('hasard', 'ico-i')} Un autre</button></div>
      </div>` : ''}

    ${flashbacks.map((f) => `
      <h2>${f.label}</h2>
      <div class="card memo">
        <div class="when">${esc(fmtDay(f.key, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}</div>
        <ul class="entries">${f.list.map((e) => entryHTML(e)).join('')}</ul>
      </div>`).join('')}

    <h2>Tout ton journal</h2>
    <input class="search" id="search" type="search" placeholder="Rechercher (ex : parents, sport…)" value="${esc(searchQuery)}" />
    ${groups.length
      ? groups.map((g) => `
          <div class="daygroup">
            <h3>${esc(relativeLabel(g.date))}</h3>
            <div class="card"><ul class="entries">${g.list.map((e) => entryHTML(e, { deletable: true })).join('')}</ul></div>
          </div>`).join('')
      : `<div class="empty">${state.entries.length ? 'Aucun résultat.' : 'Tes souvenirs apparaîtront ici.'}</div>`}
  `;

  const $search = document.getElementById('search');
  $search.addEventListener('input', () => {
    searchQuery = $search.value;
    const pos = $search.selectionStart;
    renderMemories();
    const s = document.getElementById('search');
    s.focus();
    s.setSelectionRange(pos, pos);
  });
  const $another = document.getElementById('another');
  if ($another) $another.addEventListener('click', renderMemories);
  document.getElementById('hardDay').addEventListener('click', hardDay);
  bindDeletes(renderMemories);
}

function hardDay() {
  const deck = [...state.entries].sort(() => Math.random() - 0.5);
  let i = 0;
  const show = () => {
    const e = deck[i];
    const c = CAT[e.cat] || CAT.autre;
    openOverlay(`
      <div class="overlay-inner">
        <div class="row">
          <button class="linkbtn" id="hdClose">Fermer</button>
          <span class="spacer"></span>
          <span class="small muted">${i + 1} / ${deck.length}</span>
        </div>
        <div class="hard-card">
          <div class="emo">${c.emo}</div>
          <div class="txt">${esc(e.text)}</div>
          ${e.why ? `<div class="why">↳ ${esc(e.why)}</div>` : ''}
          <div class="small muted" style="margin-top:12px">${esc(fmtDay(e.date, { day: 'numeric', month: 'long', year: 'numeric' }))}</div>
        </div>
        <p class="small muted" style="text-align:center">Ces moments-là existent aussi. Et il y en aura d'autres.</p>
        <button class="btn big block" id="hdNext">${i + 1 < deck.length ? 'Un autre bon moment →' : 'Recommencer'}</button>
      </div>`);
    document.getElementById('hdClose').addEventListener('click', closeOverlay);
    document.getElementById('hdNext').addEventListener('click', () => { i = (i + 1) % deck.length; show(); });
  };
  show();
}

// ---------- Écran : Semaine ----------

function renderWeek() {
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const list = state.entries.filter((e) => e.date >= days[0] && e.date <= days[6]);
  const activeDays = new Set(list.map((e) => e.date)).size;
  const counts = {};
  list.forEach((e) => { counts[e.cat] = (counts[e.cat] || 0) + 1; });
  const max = Math.max(1, ...Object.values(counts));
  const people = counts.gens || 0;
  const body = counts.corps || 0;
  const isCurrent = weekStart === mondayOf(logicalToday());

  // Phrases de bilan "humaines"
  const lines = [];
  if (list.length) lines.push(`Tu as noté <b>${list.length}</b> bonne${list.length > 1 ? 's' : ''} chose${list.length > 1 ? 's' : ''} sur <b>${activeDays}</b> jour${activeDays > 1 ? 's' : ''}.`);
  if (people) lines.push(`👥 ${people} moment${people > 1 ? 's' : ''} avec des gens qui comptent.`);
  if (body) lines.push(`🏋️ ${body} fois où tu as pris soin de ton corps.`);
  if (counts.fierte) lines.push(`🎯 ${counts.fierte} petite${counts.fierte > 1 ? 's' : ''} victoire${counts.fierte > 1 ? 's' : ''}.`);

  const bestDay = days
    .map((d) => ({ d, n: list.filter((e) => e.date === d).length }))
    .sort((a, b) => b.n - a.n)[0];

  $view.innerHTML = `
    <div class="dayhead">
      <div>
        <div class="small muted">Semaine du</div>
        <h1>${esc(fmtDay(days[0], { day: 'numeric', month: 'long' }))}</h1>
      </div>
      <div class="nav">
        <button class="iconbtn" id="prevW" aria-label="Semaine précédente">‹</button>
        <button class="iconbtn" id="nextW" aria-label="Semaine suivante" ${isCurrent ? 'disabled' : ''}>›</button>
      </div>
    </div>

    <div class="stats" style="margin-top:16px">
      <div class="stat"><b>${list.length}</b><span>bonnes choses</span></div>
      <div class="stat"><b>${activeDays}/7</b><span>jours notés</span></div>
      <div class="stat"><b>${people}</b><span>moments à plusieurs</span></div>
    </div>

    ${list.length ? `
      <div class="card">
        ${lines.map((l) => `<p style="margin:0 0 6px">${l}</p>`).join('')}
        ${bestDay && bestDay.n > 1 ? `<p class="muted small" style="margin:8px 0 0">Ta journée la plus riche : ${esc(fmtDay(bestDay.d, { weekday: 'long' }))} (${bestDay.n}).</p>` : ''}
      </div>

      <h2>Par thème</h2>
      <div class="card bars">
        ${CATEGORIES.filter((c) => counts[c.id]).sort((a, b) => counts[b.id] - counts[a.id]).map((c) => `
          <div class="bar">
            <span>${c.emo} ${c.label}</span>
            <div class="track"><div class="fill" style="width:${(counts[c.id] / max) * 100}%"></div></div>
            <span class="n">${counts[c.id]}</span>
          </div>`).join('')}
      </div>

      <h2>Toute la semaine</h2>
      ${days.filter((d) => list.some((e) => e.date === d)).map((d) => `
        <div class="daygroup">
          <h3>${esc(fmtDay(d, { weekday: 'long', day: 'numeric' }))}</h3>
          <div class="card"><ul class="entries">${entriesOn(d).map((e) => entryHTML(e)).join('')}</ul></div>
        </div>`).join('')}
    ` : `<div class="card empty">Rien de noté cette semaine${isCurrent ? ' pour l’instant' : ''}.<br/>${isCurrent ? 'Ce soir, essaie le bilan guidé' : ''}</div>`}
  `;

  document.getElementById('prevW').addEventListener('click', () => { weekStart = addDays(weekStart, -7); renderWeek(); });
  document.getElementById('nextW').addEventListener('click', () => {
    if (!isCurrent) { weekStart = addDays(weekStart, 7); renderWeek(); }
  });
}

// ---------- Écran : Réglages ----------

function renderSettings() {
  const s = state.settings;
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  $view.innerHTML = `
    <h1>Réglages</h1>
    <p class="sub">Tes données restent sur ce téléphone.</p>

    ${standalone ? '' : `
      <div class="card">
        <b>${icon('telephone', 'ico-i')} Installe l'app sur ton iPhone</b>
        <p class="small muted" style="margin:6px 0 0">Dans Safari : bouton <b>Partager</b> → <b>Sur l'écran d'accueil</b>. L'app s'ouvrira en plein écran, comme une vraie app.</p>
      </div>`}

    <h2>Rappel du soir</h2>
    <div class="card">
      <div class="setting">
        <div class="lbl">Heure du bilan<small>Choisis un moment où tu es posé (après le dîner, au lit…)</small></div>
        <input type="time" id="remTime" value="${esc(s.reminderTime)}" />
      </div>
      <button class="btn block" id="addCal" style="margin-top:10px">${icon('calendrier', 'ico-i')} Ajouter le rappel à mon calendrier</button>
      <p class="small muted" style="margin:10px 0 0">Ça crée un événement quotidien avec une alerte dans ton calendrier iPhone. Ouvre ce fichier dans <b>Safari</b> (pas depuis l'app installée) si l'ajout ne se propose pas.</p>
    </div>

    <h2>Expérience</h2>
    <div class="card">
      <label class="setting">
        <div class="lbl">Demander « pourquoi ? »<small>Comprendre pourquoi c'est arrivé renforce l'effet (Seligman)</small></div>
        <input type="checkbox" class="switch" id="askWhy" ${s.askWhy ? 'checked' : ''} />
      </label>
      <label class="setting">
        <div class="lbl">Savourer après l'ajout<small>10 secondes pour revivre le moment (Hanson)</small></div>
        <input type="checkbox" class="switch" id="savorOpt" ${s.savor ? 'checked' : ''} />
      </label>
    </div>

    <h2>Raccourcis iPhone</h2>
    <div class="card small">
      <p style="margin:0 0 8px">Pour noter en 2 secondes depuis n'importe où, crée un raccourci (app <b>Raccourcis</b> → <b>Ouvrir les URL</b>) vers :</p>
      <code style="word-break:break-all">${esc(location.origin + location.pathname)}?quick=1</code>
      <p class="muted" style="margin:8px 0 0">Tu peux ensuite l'attacher au <b>bouton Action</b> ou le lancer avec Siri.</p>
    </div>

    <h2>Sauvegarde</h2>
    <div class="card">
      <div class="row">
        <button class="btn ghost" id="exp">Exporter</button>
        <button class="btn ghost" id="imp">Importer</button>
        <span class="spacer"></span>
        <button class="linkbtn" id="wipe" style="color:#c0392b">Tout effacer</button>
      </div>
      <input type="file" id="impFile" accept="application/json,.json" hidden />
      <p class="small muted" style="margin:10px 0 0">Exporte de temps en temps : si tu effaces les données de Safari, le journal est perdu.</p>
    </div>
  `;

  document.getElementById('askWhy').addEventListener('change', (e) => { s.askWhy = e.target.checked; save(); });
  document.getElementById('savorOpt').addEventListener('change', (e) => { s.savor = e.target.checked; save(); });
  document.getElementById('remTime').addEventListener('change', (e) => { s.reminderTime = e.target.value || '21:30'; save(); });
  document.getElementById('addCal').addEventListener('click', () => downloadICS(s.reminderTime));
  document.getElementById('exp').addEventListener('click', exportData);
  document.getElementById('imp').addEventListener('click', () => document.getElementById('impFile').click());
  document.getElementById('impFile').addEventListener('change', importData);
  document.getElementById('wipe').addEventListener('click', () => {
    if (confirm('Effacer toutes tes bonnes choses ? Cette action est définitive.')) {
      state.entries = [];
      save();
      toast('Journal effacé');
      renderSettings();
    }
  });
}

function download(name, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

// Rappel quotidien via le calendrier : marche sur iPhone sans serveur de notifications.
function downloadICS(time) {
  const [h, m] = (time || '21:30').split(':');
  const start = dayKey().replace(/-/g, '') + `T${h}${m}00`;
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const appUrl = location.origin + location.pathname + '?review=1';
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Bonnes Choses//FR',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:bonnes-choses-rappel@local`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${start}`,
    'DURATION:PT5M',
    'RRULE:FREQ=DAILY',
    'SUMMARY:✨ Mes bonnes choses du jour',
    'DESCRIPTION:2 minutes pour noter ce qui s\'est bien passé aujourd\'hui.',
    `URL:${appUrl}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'DESCRIPTION:✨ Qu\'est-ce qui s\'est bien passé aujourd\'hui ?',
    'TRIGGER:PT0M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  download('rappel-bonnes-choses.ics', ics, 'text/calendar');
}

function exportData() {
  download(`bonnes-choses-${dayKey()}.json`, JSON.stringify(state, null, 2), 'application/json');
}

function importData(ev) {
  const file = ev.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!Array.isArray(data.entries)) throw new Error('format');
      const known = new Set(state.entries.map((e) => e.id));
      const fresh = data.entries.filter((e) => e && e.id && e.date && e.text && !known.has(e.id));
      state.entries.push(...fresh);
      save();
      toast(`${fresh.length} bonne${fresh.length > 1 ? 's' : ''} chose${fresh.length > 1 ? 's' : ''} importée${fresh.length > 1 ? 's' : ''}`);
      renderSettings();
    } catch (_) {
      toast("Ce fichier n'est pas une sauvegarde valide");
    }
  };
  reader.readAsText(file);
}

// ---------- Démarrage ----------

// Quand on revient sur l'app un autre jour, revenir sur "aujourd'hui".
let lastSeenDay = logicalToday();
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && logicalToday() !== lastSeenDay) {
    lastSeenDay = currentDay = logicalToday();
    weekStart = mondayOf(currentDay);
    if ($overlay.hidden) render();
  }
});

go('today');

const params = new URLSearchParams(location.search);
if (params.has('review')) startReview(currentDay);
else if (params.has('quick')) setTimeout(() => document.getElementById('quickText')?.focus(), 100);
if (params.has('review') || params.has('quick')) history.replaceState(null, '', location.pathname);

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
