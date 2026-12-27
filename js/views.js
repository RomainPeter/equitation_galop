// Écrans : accueil, Galops, chapitres, trophées, recherche, espace adulte.
import { h, btn, icon, starsRow, ask } from './ui.js';
import { GALOPS, CHAPTERS, CARDS, CHAPTER_BY_ID, PONY, SOURCES, chaptersOfGalop, cardsOfGalop } from './content.js';
import { stars, isMastered, isDue, dayKey } from './srs.js';
import { guide, say, frenchVoices } from './audio.js';
import { BADGES } from './badges.js';
import { GAMES } from './games.js';
import { allPhotos } from './media.js';
import { skills, SKILL_STATES } from '../content/skills.js';

export const APP_VERSION = '2.0.1';

const bar = (value, label) => h('div', { class: 'progress', role: 'progressbar', 'aria-label': label, 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(Math.round(value * 100)) },
  h('span', { style: `width:${value * 100}%` }));
const share = (cards, stats) => (cards.length ? cards.filter(c => isMastered(stats[c.id])).length / cards.length : 0);
const link = (href, cls, ...children) => h('a', { href, class: cls }, ...children);

function page(title, back, ...children) {
  return h('div', { class: 'page' },
    h('header', { class: 'bar' },
      back ? link(back, 'btn ghost small', icon('back'), h('span', {}, 'Retour')) : h('span', { class: 'brand' }, 'équi', h('small', {}, 'Mes Galops')),
      back ? h('span', { class: 'brand small' }, 'équi') : null,
      h('nav', {}, back && h('a', { href: '#/', class: 'btn icon-only', 'aria-label': 'Accueil' }, icon('home')), link('#/parent', 'btn ghost small', icon('parent'), h('span', {}, 'Adulte')))),
    title && h('h1', {}, title),
    ...children);
}

export function home(store) {
  const { stats } = store.data;
  const g = store.galop;
  const due = CARDS.filter(c => c.galop <= g && isDue(stats[c.id])).length;
  const hello = store.profile.name ? `Bonjour ${store.profile.name} !` : 'Bonjour !';
  const el = page(null, null,
    h('section', { class: 'hero card' },
      h('div', {},
        h('p', { class: 'eyebrow' }, `Galop ${g} en préparation`),
        h('h1', {}, hello),
        h('p', {}, due ? `${due} notion${due > 1 ? 's' : ''} à revoir aujourd’hui.` : 'Prête pour quelques nouvelles notions ?')),
      link('#/seance', 'btn primary huge-btn', icon('play'), h('span', {}, 'Ma séance du jour'))),
    h('div', { class: 'galops' }, GALOPS.map(x => {
      const cards = cardsOfGalop(x.n);
      const chs = chaptersOfGalop(x.n);
      const earned = chs.reduce((s, c) => s + stars(c.cards, stats), 0);
      return link(`#/galop/${x.n}`, `galop g${x.n}` + (x.n === g ? ' current' : ''),
        h('span', { class: 'num' }, x.n),
        h('strong', {}, x.title), h('span', {}, x.subtitle),
        bar(share(cards, stats), `Notions acquises du ${x.title}`),
        h('span', { class: 'muted' }, `${earned} / ${chs.length * 3} étoiles`));
    })),
    h('div', { class: 'tiles' },
      link('#/jeux', 'tile', icon('game'), h('strong', {}, 'Jeux')),
      link(`#/examen/${g}`, 'tile', icon('flag'), h('strong', {}, 'Examen blanc')),
      link('#/poney', 'tile', icon('horse'), h('strong', {}, 'Galops Poneys')),
      link('#/trophees', 'tile', icon('medal'), h('strong', {}, 'Mes trophées')),
      link('#/chercher', 'tile', icon('search'), h('strong', {}, 'Chercher'))),
    h('p', { class: 'muted center small' }, 'Application indépendante, non officielle. Les Galops se passent au club avec un enseignant.'));
  guide(`${hello} Appuie sur « Ma séance du jour », ou choisis un Galop.`);
  return el;
}

export function galop(store, n) {
  const info = GALOPS[n - 1];
  if (!info) return home(store);
  const { stats } = store.data;
  const themes = { cheval: 'Le cheval', soins: 'S’en occuper', materiel: 'Le matériel', equitation: 'À cheval', securite: 'La sécurité', club: 'Le club' };
  const chs = chaptersOfGalop(n);
  const el = page(`${info.title} : ${info.subtitle}`, '#/',
    h('div', { class: 'actions row' },
      // La séance du jour suit le Galop préparé : visiter un autre Galop ne la change pas.
      n === store.galop && link('#/seance', 'btn primary', icon('play'), h('span', {}, 'Séance du jour')),
      link(`#/examen/${n}`, 'btn', icon('flag'), h('span', {}, 'Examen blanc'))),
    Object.entries(themes).map(([theme, label]) => {
      const list = chs.filter(c => c.theme === theme);
      return list.length > 0 && h('section', {}, h('h2', {}, label), h('div', { class: 'chapters' }, list.map(c =>
        link(`#/chapitre/${c.id}`, 'chapter', icon(c.icon, 'big'), h('strong', {}, c.title), starsRow(stars(c.cards, stats)),
          h('span', { class: 'muted small' }, `${c.cards.length} notions`)))));
    }));
  guide(`${info.title}. Choisis un chapitre.`);
  return el;
}

export function chapter(store, id) {
  const c = CHAPTER_BY_ID.get(id);
  if (!c) return home(store);
  const { stats } = store.data;
  const status = x => (isMastered(stats[x.id]) ? ['acquise', 'ok'] : stats[x.id]?.n ? (stats[x.id].lastOK ? ['en cours', 'mid'] : ['à revoir', 'ko']) : ['nouvelle', 'new']);
  const el = page(c.title, `#/galop/${c.galop}`,
    h('div', { class: 'chapter-head' }, icon(c.icon, 'big'), starsRow(stars(c.cards, stats)), h('span', { class: 'muted' }, `${c.cards.length} notions`)),
    h('div', { class: 'actions row' },
      link(`#/apprendre/${c.id}`, 'btn primary big', icon('book'), h('span', {}, 'J’apprends')),
      link(`#/entrainer/${c.id}`, 'btn big', icon('check'), h('span', {}, 'Je m’entraîne'))),
    h('ul', { class: 'cards-list' }, c.cards.map(x => {
      const [label, cls] = status(x);
      return h('li', {}, link(`#/notion/${x.id}`, '', h('span', {}, x.title), h('span', { class: 'status ' + cls }, label)));
    })));
  guide(`${c.title}. Appuie sur « J’apprends » pour découvrir, ou sur « Je m’entraîne » pour répondre.`);
  return el;
}

export function pony(store) {
  const { stats } = store.data;
  return page('Galops Poneys', '#/',
    h('p', {}, 'Les Galops Poneys s’adressent aux enfants de 3 à 10 ans. Voici les chapitres utiles pour le cycle des 7 à 10 ans. La correspondance est indicative.'),
    PONY.map(level => {
      const chs = level.chapters.map(id => CHAPTER_BY_ID.get(id)).filter(Boolean);
      return h('section', { class: 'card' }, h('h2', {}, level.title), h('p', { class: 'muted' }, level.subtitle),
        h('div', { class: 'chapters compact' }, chs.map(c => link(`#/chapitre/${c.id}`, 'chapter', icon(c.icon), h('strong', {}, c.title), starsRow(stars(c.cards, stats))))));
    }),
    h('p', { class: 'small muted' }, h('a', { href: SOURCES.PONEY.url, target: '_blank', rel: 'noopener' }, SOURCES.PONEY.label)));
}

export function examIntro(store, n) {
  const info = GALOPS[n - 1];
  if (!info) return home(store);
  const size = 30;
  const past = store.data.history.filter(x => x.galop === n).slice(0, 5);
  const el = page(`Examen blanc ${info.title}`, `#/galop/${n}`,
    h('section', { class: 'card' },
      h('p', { class: 'lead' }, `${size} questions sur tout le ${info.title}. Les corrections arrivent à la fin. Pas de chronomètre.`),
      h('p', { class: 'muted' }, 'Un entraînement : seul ton enseignant peut délivrer le Galop.'),
      link(`#/examen/${n}/go`, 'btn primary big', icon('flag'), h('span', {}, 'Commencer'))),
    past.length > 0 && h('section', {}, h('h2', {}, 'Mes essais'), h('ul', {}, past.map(x => h('li', {}, `${new Date(x.date).toLocaleDateString('fr-FR')} : ${x.score} / ${x.total}`)))),
    h('div', { class: 'row' }, GALOPS.filter(g => g.n !== n).map(g => link(`#/examen/${g.n}`, 'btn ghost', h('span', {}, `Examen ${g.title}`)))));
  guide(`Examen blanc du ${info.title}. ${size} questions. Appuie sur « Commencer » quand tu veux.`);
  return el;
}

export function gamesHub() {
  const el = page('Jeux', '#/', h('div', { class: 'games' }, GAMES.map(g =>
    link(`#/jeu/${g.id}`, 'game-tile', icon(g.icon, 'big'), h('strong', {}, g.title), h('span', { class: 'muted small' }, g.text)))));
  guide('Choisis un jeu.');
  return el;
}

export function trophies(store) {
  const { badges, days } = store.data;
  return page('Mes trophées', '#/',
    h('p', {}, `${days.length} jour${days.length > 1 ? 's' : ''} d’entraînement.`),
    h('div', { class: 'badges' }, BADGES.map(b => h('div', { class: 'badge' + (badges[b.id] ? ' on' : '') }, icon(b.icon, 'big'), h('span', {}, b.label),
      h('small', {}, badges[b.id] ? 'Gagné' : 'À gagner')))));
}

const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function search() {
  const out = h('ul', { class: 'cards-list' });
  const input = h('input', { type: 'search', placeholder: 'Foin, garrot, balzane…', 'aria-label': 'Chercher une notion', autocomplete: 'off', onInput: e => run(e.target.value) });
  const run = term => {
    const t = fold(term.trim());
    const found = t.length < 2 ? [] : CARDS.filter(c => fold(`${c.title} ${c.text} ${c.answer}`).includes(t)).slice(0, 40);
    out.replaceChildren(...found.map(c => h('li', {}, link(`#/notion/${c.id}`, '', h('span', {}, c.title), h('span', { class: 'status new' }, `Galop ${c.galop}`)))));
    if (t.length >= 2 && !found.length) out.append(h('li', { class: 'muted' }, 'Aucune notion trouvée.'));
  };
  return page('Chercher une notion', '#/', input, out);
}

/* ---------- Espace adulte ---------- */
export function gate(onOpen) {
  let timer;
  const hold = btn('Maintenir appuyé 2 secondes', () => {}, 'primary big hold', 'parent');
  const start = e => { e.preventDefault(); hold.classList.add('holding'); timer = setTimeout(onOpen, 1800); };
  const stop = () => { hold.classList.remove('holding'); clearTimeout(timer); };
  hold.addEventListener('pointerdown', start);
  hold.addEventListener('contextmenu', e => e.preventDefault());
  for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) hold.addEventListener(ev, stop);
  hold.addEventListener('keydown', e => { if (e.key === 'Enter') onOpen(); });
  return page('Espace adulte', '#/', h('p', {}, 'Cet espace contient le suivi, les réglages et la sauvegarde.'), hold);
}

const TABS = [['progres', 'Suivi'], ['reglages', 'Réglages'], ['gestes', 'Au club'], ['donnees', 'Sauvegarde'], ['apropos', 'À propos']];

export function parent(store, tab, { rerender, update }) {
  const body = { progres: progress, reglages: settings, gestes: clubSkills, donnees: data, apropos: about }[tab] || progress;
  return page('Espace adulte', '#/',
    h('div', { class: 'tabs' }, TABS.map(([id, label]) => link(`#/parent/${id}`, 'tab' + (id === (tab || 'progres') ? ' on' : ''), label))),
    body(store, rerender, update));
}

function progress(store) {
  const { stats, days, history } = store.data;
  const weak = CARDS.filter(c => stats[c.id]?.n && !stats[c.id].lastOK).slice(0, 15);
  const week = Array.from({ length: 7 }, (_, i) => dayKey(Date.now() - (6 - i) * 86400000));
  return h('div', {},
    h('section', { class: 'card' },
      h('h2', {}, store.profile.name || 'Progression'),
      h('p', {}, `${days.length} jour${days.length > 1 ? 's' : ''} d’entraînement au total. Sur les 7 derniers jours : ${week.filter(d => days.includes(d)).length}.`),
      GALOPS.map(g => {
        const cards = cardsOfGalop(g.n);
        const seen = cards.filter(c => stats[c.id]?.n).length;
        const done = cards.filter(c => isMastered(stats[c.id])).length;
        return h('div', { class: 'galop-progress' }, h('strong', {}, g.title), bar(share(cards, stats), g.title),
          h('span', { class: 'small' }, `${done} acquises, ${seen} travaillées sur ${cards.length}`));
      }),
      h('p', { class: 'small muted' }, 'Une notion est « acquise » après des réussites espacées sur au moins trois jours.')),
    weak.length > 0 && h('section', { class: 'card' }, h('h2', {}, 'À reprendre ensemble'),
      h('ul', { class: 'cards-list' }, weak.map(c => h('li', {}, link(`#/notion/${c.id}`, '', h('span', {}, c.title), h('span', { class: 'status ko' }, `Galop ${c.galop}`)))))),
    h('section', { class: 'card' }, h('h2', {}, 'Chapitres'), h('table', {}, h('tbody', {}, CHAPTERS.map(c =>
      h('tr', {}, h('td', {}, `G${c.galop}`), h('td', {}, link(`#/chapitre/${c.id}`, '', c.title)), h('td', {}, starsRow(stars(c.cards, stats)))))))),
    history.length > 0 && h('section', { class: 'card' }, h('h2', {}, 'Examens blancs'),
      h('ul', {}, history.slice(0, 10).map(x => h('li', {}, `${new Date(x.date).toLocaleDateString('fr-FR')}, Galop ${x.galop} : ${x.score} / ${x.total}`)))));
}

function toggle(label, value, onChange) {
  const input = h('input', { type: 'checkbox', checked: value, onChange: e => onChange(e.target.checked) });
  return h('label', { class: 'toggle' }, input, h('span', {}, label));
}

function settings(store, rerender) {
  const p = store.prefs;
  const voiceSelect = h('select', { 'aria-label': 'Voix', onChange: e => store.setPref('voice', e.target.value) });
  const fill = () => {
    const voices = frenchVoices();
    voiceSelect.replaceChildren(h('option', { value: '' }, voices.length ? 'Meilleure voix disponible' : 'Aucune voix française détectée'),
      ...voices.map(v => h('option', { value: v.name }, v.name)));
    voiceSelect.value = p.voice;
  };
  fill();
  globalThis.speechSynthesis?.addEventListener?.('voiceschanged', fill, { once: true });
  const profiles = h('ul', { class: 'profiles' }, store.profiles.map(pr => h('li', {},
    h('button', { type: 'button', class: 'btn' + (pr.id === store.profileId ? ' primary' : ''), onClick: () => { store.useProfile(pr.id); rerender(); } }, pr.name || 'Sans prénom'),
    store.profiles.length > 1 && btn('Supprimer', async () => { if (await ask(`Supprimer le profil ${pr.name || 'sans prénom'} et sa progression ?`, 'Supprimer', 'Annuler')) { store.removeProfile(pr.id); rerender(); } }, 'ghost small'))));
  const galopSelect = h('select', { 'aria-label': 'Galop préparé', onChange: e => store.setGalop(Number(e.target.value)) },
    GALOPS.map(g => h('option', { value: String(g.n) }, `${g.title} : ${g.subtitle}`)));
  galopSelect.value = String(store.galop);
  const name = h('input', { type: 'text', maxlength: '20', value: store.profile.name, placeholder: 'Prénom', 'aria-label': 'Prénom du profil actif', onChange: e => { store.renameProfile(e.target.value); rerender(); } });
  return h('div', {},
    h('section', { class: 'card' }, h('h2', {}, 'Profils'), h('p', { class: 'small muted' }, 'Chaque enfant garde sa progression. Le prénom reste sur cet appareil.'),
      profiles, h('label', {}, 'Prénom du profil actif ', name),
      h('label', {}, 'Galop préparé ', galopSelect), h('div', { class: 'row' }, btn('Ajouter un profil', () => { store.addProfile(''); rerender(); }, '', 'parent'))),
    h('section', { class: 'card' }, h('h2', {}, 'Voix et sons'),
      toggle('Lire les consignes automatiquement', p.auto, v => store.setPref('auto', v)),
      toggle('Petits sons (bonne ou mauvaise réponse)', p.sound, v => store.setPref('sound', v)),
      h('label', {}, 'Vitesse de la voix ', h('input', { type: 'range', min: '0.6', max: '1.2', step: '0.05', value: p.rate, onChange: e => store.setPref('rate', Number(e.target.value)) })),
      h('label', {}, 'Voix ', voiceSelect),
      btn('Essayer la voix', () => say('Bonjour. Appuie sur le bouton vert pour commencer.'), '', 'sound')),
    h('section', { class: 'card' }, h('h2', {}, 'Affichage'),
      toggle('Texte plus grand', p.large, v => { store.setPref('large', v); document.documentElement.classList.toggle('large', v); })));
}

function clubSkills(store) {
  const saved = store.data.skills;
  return h('div', {},
    h('p', {}, 'Les gestes s’apprennent au club. Notez ici ce qui a été montré et vérifié avec l’enseignant.'),
    GALOPS.map(g => h('details', { class: 'card', open: g.n === store.galop }, h('summary', {}, h('strong', {}, g.title)),
      [...new Set(skills.filter(s => s.galop === g.n).map(s => s.group))].map(group => h('div', {}, h('h2', { class: 'sub' }, group),
        skills.filter(s => s.galop === g.n && s.group === group).map(s => {
          const sel = h('select', { 'aria-label': s.text, onChange: e => { saved[s.id] = e.target.value; store.save(); } }, SKILL_STATES.map(x => h('option', { value: x }, x)));
          sel.value = saved[s.id] || SKILL_STATES[0];
          return h('label', { class: 'skill' }, h('span', {}, s.text), sel);
        }))))));
}

function data(store, rerender) {
  const notice = h('p', { role: 'status', class: 'notice' }, store.persisted ? '' : 'Attention : le stockage local est indisponible. Exportez la progression.');
  const file = h('input', { type: 'file', accept: '.json,application/json', 'aria-label': 'Fichier de sauvegarde', onChange: async e => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      const text = await f.text();
      if (!(await ask('Remplacer la progression de ce profil par celle du fichier ?', 'Remplacer', 'Annuler'))) return;
      store.importJSON(text);
      rerender();
    } catch {
      notice.textContent = 'Fichier non reconnu. Rien n’a été modifié.';
    }
  } });
  const download = () => {
    const url = URL.createObjectURL(new Blob([store.exportJSON()], { type: 'application/json' }));
    const a = h('a', { href: url, download: `equi-${store.profile.name || 'progression'}-${dayKey()}.json` });
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    notice.textContent = 'Sauvegarde téléchargée.';
  };
  return h('div', {},
    h('section', { class: 'card' }, h('h2', {}, 'Sauvegarder'), h('p', {}, 'La progression reste dans ce navigateur. Exportez-la de temps en temps.'), btn('Exporter', download, 'primary', 'next')),
    h('section', { class: 'card' }, h('h2', {}, 'Restaurer'), h('p', {}, 'Les sauvegardes de l’ancienne version sont aussi acceptées.'), file),
    h('section', { class: 'card' }, h('h2', {}, 'Effacer'), btn('Effacer la progression de ce profil', async () => {
      if (await ask('Effacer toute la progression de ce profil ? C’est définitif.', 'Effacer', 'Annuler')) { store.reset(); rerender(); }
    }, 'danger')),
    notice);
}

function about(store, rerender, update) {
  const offline = h('p', { role: 'status' }, 'Vérification du mode hors ligne…');
  update.status().then(t => { offline.textContent = t; });
  const used = [...new Set(CARDS.map(c => c.src))].map(k => SOURCES[k]).filter(Boolean);
  return h('div', {},
    h('section', { class: 'card' }, h('h2', {}, `Équi ${APP_VERSION}`), offline,
      update.ready && btn('Installer la mise à jour', update.apply, 'primary', 'refresh'),
      h('p', {}, `${CARDS.length} notions réparties sur les Galops 1, 2 et 3.`),
      h('p', {}, 'Pour installer sur la tablette : ouvrez le site dans Edge ou Chrome, puis « Ajouter à l’écran d’accueil ».'),
      h('p', { class: 'muted small' }, 'Application indépendante, sans compte, sans publicité, sans collecte de données. Elle ne délivre aucun Galop et ne remplace pas l’enseignant.')),
    h('section', { class: 'card' }, h('h2', {}, 'Sources'), h('ul', {}, used.map(s => h('li', {}, h('a', { href: s.url, target: '_blank', rel: 'noopener' }, s.label))))),
    h('details', { class: 'card' }, h('summary', {}, h('strong', {}, `Crédits des ${allPhotos().length} photos`)),
      h('ul', { class: 'credits' }, allPhotos().map(p => h('li', {},
        h('img', { src: p.file, alt: '', loading: 'lazy', width: '64', height: '48' }),
        h('span', {}, `${p.title} · ${p.author} · `, h('a', { href: p.licenseUrl, target: '_blank', rel: 'noopener' }, p.license), ' · ',
          h('a', { href: p.sourceUrl, target: '_blank', rel: 'noopener' }, 'source'), ` (${p.modifications})`))))));
}
