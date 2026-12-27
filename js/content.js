// Assemble les fichiers de contenu en une base de cartes normalisée.
import { chapters as c1, moved } from '../content/galop1.js';
import { chapters as c2 } from '../content/galop2.js';
import { chapters as c3 } from '../content/galop3.js';
import { SOURCES } from '../content/sources.js';
import { SCENES } from '../content/scenes.js';

// Cibles des schémas dessinés de la v1 -> photos de la v2.
const RETARGET = {
  'horse/anterieurs': ['horse', 'membres_anterieurs'], 'horse/posterieurs': ['horse', 'membres_posterieurs'],
  'halter/sousgorge': ['halter', 'sous_gorge'], 'bridle/sousgorge': ['bridle', 'sous_gorge'],
  'bridle/renes': ['reins', 'renes'], 'saddle/sangle': ['saddlehorse', 'sangle'], 'saddle/contresanglons': null,
};
const PATCH = {
  selle_08: { q: 'À quoi attache-t-on la sangle ?', answer: 'Aux contre-sanglons', wrong: ['Aux étrivières', 'Au pommeau', 'Aux anneaux du mors'] },
};

function toCard(row, chapter) {
  const [id, title, text, q, answer, wrong, o = {}] = row;
  let spot = o.spot || null;
  if (spot) {
    const k = spot.join('/');
    if (k in RETARGET) spot = RETARGET[k];
  }
  const card = { id, title, text, q, answer, wrong, ch: chapter.id, galop: chapter.galop, theme: chapter.theme,
    src: o.src || chapter.src, img: o.img || null, spot, why: o.why || '' };
  return Object.assign(card, PATCH[id]);
}

const all = [...c1, ...c2.map(c => ({ ...c, galop: 2 })), ...c3.map(c => ({ ...c, galop: 3 }))];
export const CHAPTERS = [];
export const CARDS = [];
for (const ch of all) {
  let rows = ch.cards;
  if (moved[ch.id]) rows = [...moved[ch.id], ...rows];
  const chapter = { id: ch.id, galop: ch.galop, title: ch.title, icon: ch.icon, theme: ch.theme, src: ch.src };
  chapter.cards = rows.map(r => toCard(r, chapter));
  CHAPTERS.push(chapter);
  CARDS.push(...chapter.cards);
}
CHAPTERS.sort((a, b) => a.galop - b.galop);
export const CARD_BY_ID = new Map(CARDS.map(c => [c.id, c]));
export const CHAPTER_BY_ID = new Map(CHAPTERS.map(c => [c.id, c]));

// Une réponse possède une image si une carte du même chapitre l'illustre par une photo.
export const ANSWER_IMAGE = new Map();
for (const c of CARDS) if (c.img && /^(coat|tool|food|fig|breed|disc|house):/.test(c.img)) ANSWER_IMAGE.set(c.answer, c.img);

export const GALOPS = [
  { n: 1, title: 'Galop 1', subtitle: 'Devenir cavalier' },
  { n: 2, title: 'Galop 2', subtitle: 'Évoluer aux trois allures' },
  { n: 3, title: 'Galop 3', subtitle: 'Conduite, contrôle et saut' },
];

// Correspondances indicatives avec le cycle 2 des Galops Poneys (7-10 ans).
export const PONY = [
  { id: 'bronze', title: 'Galop Poney de Bronze', subtitle: 'Je comprends les bases de la communication', chapters: ['aides', 'licol', 'filet', 'comportement', 'securitepied', 'securitemontee', 'robes', 'allures', 'figures2', 'activites'] },
  { id: 'argent', title: 'Galop Poney d’Argent', subtitle: 'Je fais des choix selon les réactions du poney', chapters: ['corps', 'club', 'soins', 'preparer', 'comportement', 'aliments', 'securitemontee'] },
  { id: 'or', title: 'Galop Poney d’Or', subtitle: 'Un premier stade d’autonomie', chapters: ['circulation', 'selle', 'races', 'logements', 'sens', 'bouche', 'aliments2', 'membres', 'outils2'] },
];

export { SOURCES, SCENES };
export const cardsOfGalop = n => CARDS.filter(c => c.galop === n);
export const chaptersOfGalop = n => CHAPTERS.filter(c => c.galop === n);
