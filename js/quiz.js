// Déroulé d'une séance : leçon, question, correction, bilan.
import { h, btn, icon, starsRow } from './ui.js';
import { ANSWER_IMAGE, SOURCES, SCENES, CARDS, CHAPTER_BY_ID, CHAPTERS } from './content.js';
import { media, spotScene } from './media.js';
import { record, shuffle, stars } from './srs.js';
import { guide, say, stopSpeech, chime, fanfare } from './audio.js';
import { award } from './badges.js';

const lcFirst = s => s.charAt(0).toLowerCase() + s.slice(1);
const family = key => key?.split(':')[0];

export function optionImages(card) {
  const opts = [card.answer, ...card.wrong];
  if (!card.img || !ANSWER_IMAGE.has(card.answer)) return null;
  const imgs = opts.map(o => ANSWER_IMAGE.get(o));
  return imgs.every(i => i && family(i) === family(card.img)) && new Set(imgs).size === imgs.length ? imgs : null;
}

// Parties trop étendues pour être désignées par une seule pastille.
export const REGIONS = new Set(['tete', 'membres_anterieurs', 'membres_posterieurs', 'sabots']);

// « Comment s'appelle la partie entourée ? » : on propose des parties voisines, de vraies hésitations,
// et jamais une partie qui englobe la bonne réponse.
export function nameOptions(card, rand = Math.random) {
  const [sceneId, id] = card.spot;
  const { points } = SCENES[sceneId];
  const [x, y] = points[id];
  const near = Object.entries(points)
    .filter(([other]) => other !== id && !REGIONS.has(other))
    .map(([other, q]) => ({ title: CARDS.find(c => c.spot?.[0] === sceneId && c.spot[1] === other)?.answer, d: Math.hypot(q[0] - x, q[1] - y) }))
    .filter(o => o.title && o.title !== card.answer && o.d > 2)
    .sort((a, b) => a.d - b.d);
  const titles = [...new Set(near.map(o => o.title))].slice(0, 6);
  return titles.length < 2 ? card.wrong : shuffle(titles, rand).slice(0, 3);
}

export function kindFor(card, mode, rand = Math.random) {
  if (card.spot) return mode === 'learn' || REGIONS.has(card.spot[1]) || rand() < 0.65 ? 'point' : 'name';
  return optionImages(card) ? 'picture' : 'choice';
}

export function sourceLine(card) {
  const s = SOURCES[card.src];
  if (!s) return null;
  return h('details', { class: 'adult' }, h('summary', {}, 'Pour l’adulte : source'),
    h('p', {}, h('a', { href: s.url, target: '_blank', rel: 'noopener' }, s.label)));
}

/* items : [{card, lesson}] ; mode : learn | practice | daily | test */
export function createSession({ root, store, mode, items, title, galop = 0, onExit, onRetry }) {
  const queue = items.map(x => ({ ...x }));
  const results = [];
  let i = 0;
  let run = 0;
  let bestRun = 0;
  let finished = false;

  const total = () => queue.length;
  const progressBar = () => h('div', { class: 'progress', role: 'progressbar', 'aria-label': 'Avancement de la séance', 'aria-valuemin': '0', 'aria-valuemax': String(total()), 'aria-valuenow': String(i) },
    h('span', { style: `width:${(i / total()) * 100}%` }));

  function screen(...children) {
    root.replaceChildren(h('div', { class: 'session' },
      h('div', { class: 'session-top' },
        btn('Quitter', onExit, 'ghost small', 'back'),
        progressBar(),
        h('span', { class: 'count' }, `${Math.min(i + 1, total())} / ${total()}`),
        h('button', { type: 'button', class: 'btn icon-only', 'aria-label': 'Réécouter', onClick: () => import('./audio.js').then(a => a.replay()) }, icon('sound'))),
      ...children));
    window.scrollTo(0, 0);
  }

  function show() {
    stopSpeech();
    if (i >= queue.length) return finish();
    const item = queue[i];
    if (item.lesson) lesson(item);
    else question(item);
  }

  function lesson(item) {
    const c = item.card;
    store.data.seen[c.id] ||= Date.now();
    store.save();
    const visual = c.spot
      ? spotScene(c.spot[0], { target: c.spot[1], show: [{ id: c.spot[1], cls: 'good', label: c.title }] })
      : media(c.img);
    screen(
      h('p', { class: 'eyebrow' }, CHAPTER_BY_ID.get(c.ch).title),
      h('h1', {}, c.title),
      h('div', { class: 'stage' + (visual ? '' : ' text-only') }, visual || icon(CHAPTER_BY_ID.get(c.ch).icon, 'huge'),
        h('div', { class: 'side' },
          h('p', { class: 'lead' }, c.text),
          c.why && h('p', { class: 'muted' }, c.why),
          h('div', { class: 'actions' },
            btn('À moi de trouver', () => { item.lesson = false; show(); }, 'primary big', 'next')),
          sourceLine(c))));
    guide(`${c.title}. ${c.text} Quand tu veux, appuie sur « À moi de trouver ».`);
  }

  function question(item) {
    const c = item.card;
    const kind = item.kind ||= kindFor(c, mode);
    let selected = null;
    let locked = false;
    const validate = btn('Valider mon choix', () => respond(selected), 'primary big', 'check');
    validate.disabled = true;
    const shownAt = performance.now();
    // Un double appui ne doit pas sauter la question suivante.
    const unsure = btn('Je ne sais pas encore', () => { if (performance.now() - shownAt > 400) respond(null); }, 'ghost');
    const actions = h('div', { class: 'actions' }, validate, unsure);
    const select = v => {
      selected = v;
      validate.disabled = false;
      guide('Ton choix est prêt. Appuie sur le bouton vert « Valider mon choix ».');
    };

    let heading = c.q;
    let help = 'Écoute les propositions, puis touche ta réponse.';
    let visual = null;
    let choices = null;
    let options = [];

    if (kind === 'point') {
      heading = `Touche ${lcFirst(c.title)} sur la photo.`;
      help = 'Pose ton doigt au bon endroit, puis valide.';
      visual = spotScene(c.spot[0], { target: c.spot[1], onTap: id => { if (!locked) select(id || ''); } });
    } else {
      options = shuffle([c.answer, ...(kind === 'name' ? nameOptions(c) : c.wrong)]);
      const imgs = kind === 'picture' ? options.map(o => ANSWER_IMAGE.get(o)) : null;
      if (kind === 'name') {
        heading = 'Comment s’appelle la partie entourée ?';
        visual = spotScene(c.spot[0], { target: c.spot[1], show: [{ id: c.spot[1], cls: 'ask' }] });
      } else if (kind === 'choice' && c.img) {
        visual = media(c.img, { role: mode === 'test' ? 'test' : 'practice', labels: false });
      }
      if (kind === 'picture') help = 'Touche la bonne image.';
      choices = h('div', { class: 'choices' + (imgs ? ' pictures' : ''), role: 'radiogroup' }, options.map((o, k) => {
        const main = h('button', { type: 'button', class: 'choice', role: 'radio', 'aria-checked': 'false', 'aria-label': imgs ? `Image ${k + 1}` : null,
          onClick: () => {
            if (locked) return;
            choices.querySelectorAll('.choice').forEach(b => { b.classList.remove('selected'); b.setAttribute('aria-checked', 'false'); });
            main.classList.add('selected');
            main.setAttribute('aria-checked', 'true');
            select(o);
          } },
          imgs ? media(imgs[k], { role: mode === 'test' ? 'test' : 'practice', mini: true, labels: false }) : h('span', {}, o));
        const listen = h('button', { type: 'button', class: 'listen', 'aria-label': `Écouter la proposition ${k + 1}`, onClick: () => say(imgs ? `Image ${k + 1}` : o) }, icon('sound'));
        return h('div', { class: 'option', 'data-answer': o }, main, !imgs && listen);
      }));
    }

    const panel = h('div', { class: 'side' }, choices, actions);
    screen(
      h('p', { class: 'eyebrow' }, mode === 'test' ? 'Examen blanc' : CHAPTER_BY_ID.get(c.ch).title, item.retry ? ' · on réessaie' : ''),
      h('h1', { class: 'question' }, heading),
      h('p', { class: 'help' }, help),
      h('div', { class: 'stage' + (visual ? '' : ' no-visual') + (kind === 'picture' ? ' wide' : '') }, visual, panel));
    guide(`${heading} ${help}`);

    function respond(value) {
      if (locked) return;
      locked = true;
      stopSpeech();
      const ok = value !== null && (kind === 'point' ? value === c.spot[1] : value === c.answer);
      store.data.stats[c.id] = record(store.data.stats[c.id], ok);
      store.data.seen[c.id] ||= Date.now();
      store.touchDay();
      store.save();
      if (!item.retry) results.push({ card: c, ok });
      run = ok ? run + 1 : 0;
      bestRun = Math.max(bestRun, run);

      if (mode === 'test') { i++; show(); return; }

      if (!ok && !item.retry && mode !== 'learn') queue.push({ card: c, lesson: false, retry: true });
      chime(ok);
      if (kind === 'point' || kind === 'name') {
        const [scene, target] = c.spot;
        const shown = [{ id: target, cls: 'good', label: c.title }];
        if (kind === 'point' && value && value !== target) shown.push({ id: value, cls: 'bad' });
        panel.parentElement.firstChild.replaceWith(spotScene(scene, { target, show: shown }));
      }
      if (choices) {
        choices.querySelectorAll('.option').forEach(el => {
          const a = el.getAttribute('data-answer');
          if (a === c.answer) el.classList.add('right');
          else if (a === value) el.classList.add('wrong');
          el.querySelector('.choice').disabled = true;
        });
      }
      const last = i === queue.length - 1;
      const nextLabel = last ? 'Voir mon bilan' : 'Continuer';
      const feedback = h('div', { class: 'feedback ' + (ok ? 'ok' : 'ko'), role: 'status' },
        h('strong', {}, icon(ok ? 'check' : 'book'), ok ? 'Oui, bravo !' : 'Regardons ensemble.'),
        !ok && kind !== 'point' && h('p', { class: 'answer' }, `La réponse : ${c.answer}`),
        h('p', {}, c.text),
        c.why && h('p', { class: 'muted' }, c.why));
      const next = btn(nextLabel, () => { i++; show(); }, 'primary big', 'next');
      actions.replaceChildren(next);
      actions.before(feedback);
      feedback.after(actions);
      panel.append(sourceLine(c) || '');
      guide(`${ok ? 'Oui, bravo !' : 'Regardons ensemble.'} ${!ok && kind !== 'point' ? 'La réponse est : ' + c.answer + '.' : ''} ${c.text} Appuie sur « ${nextLabel} ».`);
      next.focus({ preventScroll: true });
      feedback.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }

  function finish() {
    finished = true;
    const good = results.filter(r => r.ok).length;
    const n = results.length || 1;
    const rate = good / n;
    const rating = rate >= 0.9 ? 3 : rate >= 0.7 ? 2 : rate >= 0.4 ? 1 : 0;
    if (mode === 'test') {
      store.data.history.unshift({ date: Date.now(), score: good, total: results.length, galop });
      store.data.history.length = Math.min(store.data.history.length, 50);
    }
    const mastered = CHAPTERS.filter(ch => stars(ch.cards, store.data.stats) === 3).length;
    const badges = award(store.data, { bestRun, mode, galop, rate, total: results.length, mastered });
    store.save();
    if (rating >= 2) fanfare();
    const missed = results.filter(r => !r.ok);
    const byChapter = [...new Set(results.map(r => r.card.ch))].map(id => {
      const rs = results.filter(r => r.card.ch === id);
      return { title: CHAPTER_BY_ID.get(id).title, ok: rs.filter(r => r.ok).length, n: rs.length };
    });
    const msg = mode === 'test'
      ? (rate >= 0.8 ? 'Examen blanc réussi.' : 'Encore un peu d’entraînement et tu y seras.')
      : (rate >= 0.8 ? 'Belle séance !' : 'Tu avances. On reverra les notions difficiles.');
    screen(
      h('div', { class: 'result' },
        starsRow(rating),
        h('h1', {}, msg),
        h('p', { class: 'score' }, `${good} / ${results.length} du premier coup`),
        badges.length > 0 && h('div', { class: 'badges' }, badges.map(b => h('div', { class: 'badge on' }, icon(b.icon), h('span', {}, b.label)))),
        mode === 'test' && h('table', {}, h('tbody', {}, byChapter.map(r => h('tr', {}, h('td', {}, r.title), h('td', {}, `${r.ok} / ${r.n}`))))),
        missed.length > 0 && h('section', { class: 'card' }, h('h2', {}, 'À revoir'),
          h('ul', {}, missed.map(r => h('li', {}, h('strong', {}, r.card.title), r.card.answer !== r.card.title && ` : ${r.card.answer}`)))),
        h('div', { class: 'actions' },
          missed.length > 0 && btn('Revoir ces notions', () => onRetry(missed.map(r => r.card)), 'primary big', 'refresh'),
          btn('Terminer', onExit, missed.length ? 'big' : 'primary big', 'home'))));
    guide(`${msg} Tu as trouvé ${good} réponses sur ${results.length} du premier coup.`);
  }

  return {
    start: show,
    get active() { return !finished && (i > 0 || results.length > 0); },
  };
}
