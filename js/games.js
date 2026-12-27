// Jeux tactiles : trier, ordonner, paires, rythme, pieds, piste, explorer.
import { h, btn, icon, starsRow } from './ui.js';
import { SCENES, CARDS, SOURCES } from './content.js';
import { sorts, orders, pairs, crossings } from '../content/activities.js';
import { media, spotScene, photoFor } from './media.js';
import { arena, animate, FIGURES } from './arena.js';
import { guide, say, chime, fanfare, playGait, stopSpeech } from './audio.js';
import { shuffle } from './srs.js';
import { award } from './badges.js';

export const GAMES = [
  { id: 'explorer', title: 'Explore les photos', icon: 'eye', text: 'Touche une partie pour entendre son nom.' },
  { id: 'tri', title: 'Range à la bonne place', icon: 'check', text: 'Classe chaque chose dans la bonne boîte.' },
  { id: 'ordre', title: 'Dans le bon ordre', icon: 'steps', text: 'Remets les étapes en ordre.' },
  { id: 'paires', title: 'Les paires', icon: 'game', text: 'Associe la photo et son nom.' },
  { id: 'rythme', title: 'Écoute le galop', icon: 'sound', text: 'Pas, trot ou galop ?' },
  { id: 'pieds', title: 'Les quatre pieds', icon: 'hoof', text: 'Pose les pieds dans l’ordre de l’allure.' },
  { id: 'piste', title: 'La figure mystère', icon: 'arena', text: 'Regarde le poney et nomme la figure.' },
  { id: 'croisement', title: 'Qui a la priorité ?', icon: 'cross', text: 'Les règles de circulation.' },
];

function source(src) {
  const s = SOURCES[src];
  return s && h('p', { class: 'muted small' }, h('a', { href: s.url, target: '_blank', rel: 'noopener' }, s.label));
}

function frame(root, title, say_, ...children) {
  root.replaceChildren(h('div', { class: 'game' },
    h('div', { class: 'session-top' }, h('a', { class: 'btn ghost small', href: '#/jeux' }, icon('back'), h('span', {}, 'Jeux')), h('h1', {}, title),
      h('button', { type: 'button', class: 'btn icon-only', 'aria-label': 'Réécouter', onClick: () => say(say_) }, icon('sound'))),
    ...children));
  window.scrollTo(0, 0);
  guide(say_);
}

// Enchaînement différé, abandonné si l'écran a changé entre-temps (retour, autre jeu).
function later(root, fn, ms) {
  const screen = root.firstElementChild;
  setTimeout(() => { if (root.firstElementChild === screen) fn(); }, ms);
}

function win(root, store, title, errors, again) {
  const n = errors === 0 ? 3 : errors <= 2 ? 2 : 1;
  fanfare();
  store.touchDay();
  award(store.data, { game: true });
  store.save();
  frame(root, title, `Gagné ! ${errors ? `Avec ${errors} essai${errors > 1 ? 's' : ''} à refaire.` : 'Sans aucune erreur.'}`,
    h('div', { class: 'result' }, starsRow(n), h('h2', {}, 'Gagné !'),
      h('p', {}, errors ? `${errors} essai${errors > 1 ? 's' : ''} à refaire.` : 'Sans aucune erreur.'),
      h('div', { class: 'actions' }, btn('Rejouer', again, 'primary big', 'refresh'), h('a', { class: 'btn big', href: '#/jeux' }, 'Autres jeux'))));
}

function list(root, title, items, onPick) {
  frame(root, title, 'Choisis un jeu.', h('div', { class: 'tiles' }, items.map(x =>
    h('button', { type: 'button', class: 'tile', onClick: () => onPick(x) }, h('strong', {}, x.title), x.galop && h('span', { class: 'tag' }, `Galop ${x.galop}`)))));
}

function sortGame(root, store, game) {
  const items = shuffle(game.items).map(([label, bin]) => ({ label, bin }));
  let k = 0, errors = 0;
  const again = () => sortGame(root, store, game);
  const next = () => {
    if (k >= items.length) return win(root, store, game.title, errors, again);
    const it = items[k];
    const card = h('div', { class: 'sort-item' }, it.label);
    let solved = false;
    const bins = h('div', { class: 'bins' }, game.bins.map((name, b) => h('button', { type: 'button', class: 'bin', onClick: e => {
      if (solved) return;
      if (b === it.bin) { solved = true; chime(true); e.currentTarget.classList.add('right'); k++; later(root, next, 450); }
      else { errors++; chime(false); e.currentTarget.classList.add('wrong'); say('Essaie encore.'); }
    } }, name)));
    frame(root, game.title, k === 0 ? `${game.say} ${it.label}.` : it.label,
      h('p', { class: 'help' }, game.say), h('p', { class: 'count' }, `${k + 1} / ${items.length}`), card, bins, source(game.src));
  };
  next();
}

function orderGame(root, store, game) {
  let k = 0, errors = 0;
  const done = h('ol', { class: 'ordered' });
  const pool = h('div', { class: 'pool' }, shuffle(game.steps).map(step => h('button', { type: 'button', class: 'choice', onClick: e => {
    if (step === game.steps[k]) {
      chime(true);
      done.append(h('li', {}, step));
      e.currentTarget.remove();
      k++;
      if (k === game.steps.length) later(root, () => win(root, store, game.title, errors, () => orderGame(root, store, game)), 700);
      else say(step);
    } else { errors++; chime(false); const b = e.currentTarget; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 500); }
  } }, step)));
  frame(root, game.title, game.say, h('p', { class: 'help' }, game.say), done, pool, source(game.src));
}

function pairsGame(root, store, game) {
  const chosen = shuffle(game.items).slice(0, 6);
  const tiles = shuffle(chosen.flatMap(([img, name]) => [{ img, name, kind: 'img' }, { name, kind: 'name' }]));
  let open = [], found = 0, errors = 0;
  const board = h('div', { class: 'memory' }, tiles.map(t => {
    const face = t.kind === 'img' ? media(t.img, { mini: true }) : h('span', {}, t.name);
    const el = h('button', { type: 'button', class: 'flip', 'aria-label': 'Carte cachée', 'data-pair': t.name, 'data-kind': t.kind }, h('div', { class: 'back' }, icon('horse')), h('div', { class: 'face' }, face));
    el.addEventListener('click', () => {
      if (open.length === 2 || el.classList.contains('open')) return;
      el.classList.add('open');
      el.setAttribute('aria-label', t.kind === 'name' ? t.name : 'Photo');
      if (t.kind === 'name') say(t.name);
      open.push({ el, t });
      if (open.length < 2) return;
      const [a, b] = open;
      if (a.t.name === b.t.name && a.t.kind !== b.t.kind) {
        chime(true);
        a.el.classList.add('right'); b.el.classList.add('right');
        open = [];
        if (++found === chosen.length) later(root, () => win(root, store, game.title, Math.max(0, errors - 3), () => pairsGame(root, store, game)), 900);
      } else {
        errors++;
        setTimeout(() => { for (const o of open) { o.el.classList.remove('open'); o.el.setAttribute('aria-label', 'Carte cachée'); } open = []; }, 1300);
      }
    });
    return el;
  }));
  frame(root, game.title, 'Retourne deux cartes : une photo et son nom.', board);
}

function rhythmGame(root, store) {
  const rounds = shuffle(['pas', 'trot', 'galop', 'pas', 'trot', 'galop']);
  let k = 0, errors = 0;
  const next = () => {
    if (k >= rounds.length) return win(root, store, 'Écoute le galop', errors, () => rhythmGame(root, store));
    const g = rounds[k];
    const listen = btn('Écouter', () => playGait(g), 'primary big', 'play');
    let solved = false;
    frame(root, 'Écoute le galop', k === 0 ? 'Appuie sur Écouter, puis choisis : pas, trot ou galop.' : 'Écoute, puis choisis.',
      h('p', { class: 'count' }, `${k + 1} / ${rounds.length}`), listen,
      h('div', { class: 'bins' }, [['pas', 'Le pas'], ['trot', 'Le trot'], ['galop', 'Le galop']].map(([id, label]) => h('button', { type: 'button', class: 'bin', onClick: e => {
        if (solved) return;
        stopSpeech();
        if (id === g) { solved = true; chime(true); e.currentTarget.classList.add('right'); k++; later(root, next, 700); }
        else { errors++; chime(false); e.currentTarget.classList.add('wrong'); }
      } }, label))));
  };
  next();
}

// Pieds vus de dessus : AG, AD en haut ; PG, PD en bas. Le cheval avance vers le haut.
const FEET = { AG: 'Antérieur gauche', AD: 'Antérieur droit', PG: 'Postérieur gauche', PD: 'Postérieur droit' };
const SEQUENCES = [
  { id: 'pas', title: 'Le pas', steps: [['PD'], ['AD'], ['PG'], ['AG']], say: 'Au pas, les pieds se posent un par un : postérieur droit, antérieur droit, postérieur gauche, antérieur gauche.' },
  { id: 'trot', title: 'Le trot', steps: [['AG', 'PD'], ['AD', 'PG']], say: 'Au trot, deux pieds en diagonale se posent ensemble : d’abord le diagonal gauche, puis le diagonal droit.' },
  { id: 'galop', title: 'Le galop à droite', steps: [['PG'], ['AG', 'PD'], ['AD']], say: 'Au galop à droite : postérieur gauche, puis le diagonal gauche, puis l’antérieur droit.' },
];

function feetGame(root, store, index = 0, errors = 0) {
  const seq = SEQUENCES[index];
  let step = 0, hit = new Set();
  const feet = {};
  const horse = h('div', { class: 'feet' },
    h('div', { class: 'feet-head' }, 'Tête'),
    ['AG', 'AD', 'PG', 'PD'].map(id => (feet[id] = h('button', { type: 'button', class: 'foot ' + id, 'aria-label': `${id}, ${FEET[id].toLowerCase()}`, onClick: () => {
      const wanted = seq.steps[step];
      if (!wanted) return; // allure terminée, la suivante arrive
      if (!wanted.includes(id) || hit.has(id)) { errors++; chime(false); feet[id].classList.add('wrong'); setTimeout(() => feet[id].classList.remove('wrong'), 400); return; }
      hit.add(id);
      feet[id].classList.add('down');
      chime(true);
      if (hit.size === wanted.length) {
        step++; hit = new Set();
        if (step === seq.steps.length) {
          later(root, () => (index + 1 < SEQUENCES.length ? feetGame(root, store, index + 1, errors) : win(root, store, 'Les quatre pieds', errors, () => feetGame(root, store))), 900);
        }
        setTimeout(() => Object.values(feet).forEach(f => f.classList.remove('down')), 600);
      }
    } }, h('span', {}, id)))));
  const demo = () => {
    Object.values(feet).forEach(f => f.classList.remove('demo'));
    seq.steps.forEach((ids, n) => later(root, () => {
      Object.entries(feet).forEach(([id, f]) => f.classList.toggle('demo', ids.includes(id)));
      playGait(seq.id, 1);
      if (n === seq.steps.length - 1) setTimeout(() => Object.values(feet).forEach(f => f.classList.remove('demo')), 700);
    }, n * 900));
  };
  frame(root, 'Les quatre pieds', `${seq.say} À toi de toucher les pieds dans l’ordre.`,
    h('h2', {}, seq.title), h('p', { class: 'help' }, seq.say), h('div', { class: 'actions' }, btn('Montre-moi', demo, 'soft', 'play')), horse, source('ALLURES'));
}

function arenaGame(root, store) {
  const ids = Object.keys(FIGURES);
  const rounds = shuffle(ids);
  let k = 0, errors = 0;
  const next = () => {
    if (k >= rounds.length) return win(root, store, 'La figure mystère', errors, () => arenaGame(root, store));
    const fig = rounds[k];
    const svg = arena(fig);
    let solved = false;
    const options = shuffle([fig, ...shuffle(ids.filter(x => x !== fig)).slice(0, 2)]);
    frame(root, 'La figure mystère', 'Regarde le poney. Quelle figure fait-il ?',
      h('p', { class: 'count' }, `${k + 1} / ${rounds.length}`), svg, h('div', { class: 'actions' }, btn('Revoir', () => animate(svg), 'soft', 'refresh')),
      h('div', { class: 'bins' }, options.map(o => h('button', { type: 'button', class: 'bin', onClick: e => {
        if (solved) return;
        if (o === fig) { solved = true; chime(true); e.currentTarget.classList.add('right'); say(FIGURES[o].name); k++; later(root, next, 1100); }
        else { errors++; chime(false); e.currentTarget.classList.add('wrong'); }
      } }, FIGURES[o].name))), source('FIGURES'));
    requestAnimationFrame(() => animate(svg));
  };
  next();
}

function crossingGame(root, store) {
  const rounds = shuffle(crossings);
  let k = 0, errors = 0;
  const next = () => {
    if (k >= rounds.length) return win(root, store, 'Qui a la priorité ?', errors, () => crossingGame(root, store));
    const q = rounds[k];
    const why = h('p', { class: 'feedback ok', role: 'status', hidden: true }, q.why);
    frame(root, 'Qui a la priorité ?', q.say,
      h('p', { class: 'count' }, `${k + 1} / ${rounds.length}`), h('h2', {}, q.say),
      h('div', { class: 'bins' }, q.options.map((o, n) => h('button', { type: 'button', class: 'bin', onClick: e => {
        if (n === q.answer) {
          chime(true); e.currentTarget.classList.add('right'); why.hidden = false; say(q.why);
          e.currentTarget.parentElement.replaceWith(h('div', { class: 'actions' }, btn('Continuer', () => { k++; next(); }, 'primary big', 'next')));
        } else { errors++; chime(false); e.currentTarget.classList.add('wrong'); }
      } }, o))), why, source('USAGE'));
  };
  next();
}

const SCENE_ORDER = ['horse', 'hoof', 'saddle', 'saddlehorse', 'bridle', 'reins', 'halter'];
const partName = (scene, id) => CARDS.find(c => c.spot?.[0] === scene && c.spot[1] === id);

function explore(root, sceneId = 'horse') {
  const scene = SCENES[sceneId];
  const info = h('div', { class: 'explore-info', role: 'status' }, h('p', {}, 'Touche une partie de la photo.'));
  const holder = h('div', {});
  const draw = chosen => {
    const show = Object.keys(scene.points).filter(id => partName(sceneId, id)).map(id => ({ id, cls: id === chosen ? 'good' : 'dot', label: id === chosen ? partName(sceneId, id).title : null }));
    holder.replaceChildren(spotScene(sceneId, { show, zoom: false, onTap: id => {
      const card = id && partName(sceneId, id);
      if (!card) return;
      draw(id);
      info.replaceChildren(h('h2', {}, card.title), h('p', {}, card.text));
      say(`${card.title}. ${card.text}`);
    } }));
    holder.querySelectorAll('.marker.picked').forEach(e => e.remove());
  };
  draw(null);
  frame(root, 'Explore les photos', 'Choisis une photo, puis touche une partie pour entendre son nom.',
    h('div', { class: 'tabs' }, SCENE_ORDER.filter(s => photoFor(SCENES[s].img)).map(s =>
      h('button', { type: 'button', class: 'tab' + (s === sceneId ? ' on' : ''), onClick: () => explore(root, s) }, SCENES[s].label))),
    h('div', { class: 'stage' }, holder, info));
}

export function openGame(root, store, id) {
  stopSpeech();
  if (id === 'tri') return list(root, 'Range à la bonne place', sorts, g => sortGame(root, store, g));
  if (id === 'ordre') return list(root, 'Dans le bon ordre', orders, g => orderGame(root, store, g));
  if (id === 'paires') return list(root, 'Les paires', pairs, g => pairsGame(root, store, g));
  if (id === 'rythme') return rhythmGame(root, store);
  if (id === 'pieds') return feetGame(root, store);
  if (id === 'piste') return arenaGame(root, store);
  if (id === 'croisement') return crossingGame(root, store);
  return explore(root);
}
