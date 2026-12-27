// Démarrage, navigation par ancres et mises à jour hors ligne.
import { h, btn, ask } from './ui.js';
import { createStore } from './store.js';
import { CARDS, CARD_BY_ID, CHAPTER_BY_ID, chaptersOfGalop } from './content.js';
import { setPhotos } from './media.js';
import { setAudioPrefs, stopSpeech } from './audio.js';
import { createSession } from './quiz.js';
import { dailyPlan, examPlan, shuffle } from './srs.js';
import { openGame } from './games.js';
import * as views from './views.js';

const app = document.getElementById('app');
const store = createStore();
let session = null;
let parentOpen = false;
let current = location.hash || '#/';
let skipGuard = false;

const go = hash => { if (location.hash === hash) render(); else location.hash = hash; };

/* ---------- Mises à jour ---------- */
const update = {
  ready: false,
  worker: null,
  apply() { update.worker?.postMessage('SKIP_WAITING'); },
  async status() {
    if (!('serviceWorker' in navigator)) return 'Le mode hors ligne n’est pas disponible sur ce navigateur.';
    const reg = await navigator.serviceWorker.getRegistration();
    if (!reg?.active) return 'Préparation du mode hors ligne : gardez Internet puis revenez ici.';
    const channel = new MessageChannel();
    return new Promise(resolve => {
      const t = setTimeout(() => resolve('Vérification impossible pour l’instant.'), 5000);
      channel.port1.onmessage = e => { clearTimeout(t); resolve(e.data.ready ? 'Prête hors ligne. La voix dépend de la tablette.' : 'Téléchargement incomplet : rouvrez avec Internet.'); };
      reg.active.postMessage('STATUS', [channel.port2]);
    });
  },
};

function showUpdate(worker) {
  update.ready = true;
  update.worker = worker;
  if (document.querySelector('.update-banner')) return;
  document.body.append(h('div', { class: 'update-banner', role: 'status' },
    h('span', {}, 'Une nouvelle version est prête.'), btn('Mettre à jour', () => update.apply(), 'primary small')));
}

function registerWorker() {
  if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
  let reloading = false;
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadController && !reloading) { reloading = true; location.reload(); }
  });
  navigator.serviceWorker.register('./sw.js', { scope: './' }).then(reg => {
    if (reg.waiting && hadController) showUpdate(reg.waiting);
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      w?.addEventListener('statechange', () => { if (w.state === 'installed' && hadController) showUpdate(w); });
    });
  }).catch(() => {});
}

/* ---------- Séances ---------- */
function startSession({ mode, items, title, galop, back }) {
  if (!items.length) return go(back);
  app.replaceChildren();
  session = createSession({ root: app, store, mode, items, title, galop,
    onExit: () => go(back),
    onRetry: cards => startSession({ mode: 'practice', items: shuffle(cards).map(card => ({ card, lesson: false })), title, galop, back }) });
  session.start();
}

function route(parts) {
  const [a = '', b, c] = parts;
  const view = el => app.replaceChildren(el);
  if (a !== 'parent') parentOpen = false;
  switch (a) {
    case 'galop': return view(views.galop(store, Number(b)));
    case 'chapitre': return view(views.chapter(store, b));
    case 'poney': return view(views.pony(store));
    case 'jeux': return view(views.gamesHub());
    case 'jeu': return openGame(app, store, b);
    case 'trophees': return view(views.trophies(store));
    case 'chercher': return view(views.search());
    case 'apprendre':
    case 'entrainer': {
      const ch = CHAPTER_BY_ID.get(b);
      if (!ch) return go('#/');
      const learn = a === 'apprendre';
      const cards = learn ? ch.cards : shuffle(ch.cards).slice(0, 12);
      return startSession({ mode: learn ? 'learn' : 'practice', items: cards.map(card => ({ card, lesson: learn })), title: ch.title, galop: ch.galop, back: `#/chapitre/${ch.id}` });
    }
    case 'notion': {
      const card = CARD_BY_ID.get(b);
      if (!card) return go('#/');
      return startSession({ mode: 'learn', items: [{ card, lesson: true }], title: card.title, galop: card.galop, back: `#/chapitre/${card.ch}` });
    }
    case 'seance': {
      const g = store.prefs.galop;
      const pool = [...CARDS.filter(x => x.galop === g), ...CARDS.filter(x => x.galop < g)];
      return startSession({ mode: 'daily', items: dailyPlan(pool, store.data.stats), title: 'Séance du jour', galop: g, back: '#/' });
    }
    case 'examen': {
      const n = Number(b);
      if (c !== 'go') return view(views.examIntro(store, n));
      const items = examPlan(chaptersOfGalop(n), 30).map(card => ({ card, lesson: false }));
      return startSession({ mode: 'test', items, title: `Examen blanc Galop ${n}`, galop: n, back: `#/examen/${n}` });
    }
    case 'parent': {
      if (!parentOpen) return view(views.gate(() => { parentOpen = true; render(); }));
      return view(views.parent(store, b, { rerender: () => { setAudioPrefs(store.prefs); render(); }, update }));
    }
    default: return view(views.home(store));
  }
}

function render() {
  stopSpeech();
  session = null;
  current = location.hash || '#/';
  setAudioPrefs(store.prefs);
  route(current.replace(/^#\/?/, '').split('/').filter(Boolean));
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', async () => {
  if (skipGuard) { skipGuard = false; return; }
  const target = location.hash;
  if (session?.active) {
    // Retour arrière pendant une séance : on demande avant de la perdre.
    skipGuard = true;
    location.hash = current;
    if (document.querySelector('.modal')) return;
    if (!(await ask('Quitter la séance ? Les réponses déjà données sont gardées.', 'Quitter', 'Continuer'))) return;
    session = null;
    go(target);
    return;
  }
  render();
});

async function boot() {
  try {
    const res = await fetch('./assets/photos/credits.json');
    setPhotos(await res.json());
  } catch {
    setPhotos([]);
  }
  document.documentElement.classList.toggle('large', !!store.prefs.large);
  store.save();
  render();
  registerWorker();
}

boot();
