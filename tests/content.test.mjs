// Intégrité du contenu : aucune carte sans réponse, photo, zone ou source.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { CARDS, CHAPTERS, CARD_BY_ID, PONY, CHAPTER_BY_ID, SOURCES, SCENES } from '../js/content.js';
import { sorts, orders, pairs, crossings } from '../content/activities.js';
import { skills } from '../content/skills.js';
import { FIGURES } from '../js/arena.js';
import { optionImages, nameOptions, kindFor, REGIONS } from '../js/quiz.js';
import { setPhotos, hit } from '../js/media.js';
import { build } from '../tools/build-sw.mjs';

const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const credits = JSON.parse(read('assets/photos/credits.json'));
const subjects = new Set(credits.map(c => c.subject));
setPhotos(credits);
const ALIAS = { 'obj:tapis': 'scene:saddle-horse', 'obj:longe': 'scene:halter' };

const imageExists = key => {
  const [kind, name] = key.split(':');
  if (kind === 'fig') return name in FIGURES;
  if (kind === 'gait') return ['pas', 'trot', 'galop', 'all'].includes(name);
  if (key === 'food:water') return true;
  return subjects.has(ALIAS[key] || key);
};

test('identifiants uniques et identifiants de la v1 conservés', () => {
  assert.equal(CARD_BY_ID.size, CARDS.length);
  assert.equal(new Set(CHAPTERS.map(c => c.id)).size, CHAPTERS.length);
  for (const id of JSON.parse(read('tests/v1-ids.json'))) assert.ok(CARD_BY_ID.has(id), `carte v1 perdue : ${id}`);
});

test('chaque carte est complète et sans proposition en double', () => {
  for (const c of CARDS) {
    for (const k of ['title', 'text', 'q', 'answer']) assert.ok(c[k]?.trim(), `${c.id} : ${k} vide`);
    assert.ok(c.wrong.length >= 2 && c.wrong.length <= 3, `${c.id} : 2 ou 3 mauvaises réponses`);
    const all = [c.answer, ...c.wrong].map(x => x.trim().toLowerCase());
    assert.equal(new Set(all).size, all.length, `${c.id} : proposition en double`);
    assert.ok(SOURCES[c.src]?.url?.startsWith('https://'), `${c.id} : source inconnue ${c.src}`);
  }
});

test('les zones et les images référencées existent', () => {
  for (const c of CARDS) {
    if (c.spot) assert.ok(SCENES[c.spot[0]]?.points[c.spot[1]], `${c.id} : zone ${c.spot}`);
    if (c.img) assert.ok(imageExists(c.img), `${c.id} : image ${c.img}`);
    const imgs = optionImages(c);
    if (imgs) imgs.forEach(i => assert.ok(imageExists(i), `${c.id} : ${i}`));
  }
  for (const s of Object.values(SCENES)) assert.ok(subjects.has(s.img), s.img);
});

test('chaque zone est touchable à son propre emplacement', () => {
  for (const [sceneId, scene] of Object.entries(SCENES)) {
    for (const [id, [x, y]] of Object.entries(scene.points)) assert.equal(hit(sceneId, x, y, id), id, `${sceneId}/${id}`);
  }
});

test('toucher loin de la cible ne la valide pas', () => {
  assert.notEqual(hit('horse', 23, 31, 'garrot'), 'garrot');
  assert.equal(hit('horse', 5, 5, 'garrot'), null);
});

test('une partie étendue est juste où qu’on la touche', () => {
  assert.equal(hit('horse', 61.2, 73.5, 'membres_anterieurs'), 'membres_anterieurs', 'genou de l’autre membre');
  assert.equal(hit('horse', 56.3, 73.5, 'membres_anterieurs'), 'membres_anterieurs', 'genou');
  assert.equal(hit('horse', 17, 92.8, 'sabots'), 'sabots', 'sabot postérieur');
  assert.equal(hit('horse', 89, 29, 'tete'), 'tete', 'bout du nez');
  assert.notEqual(hit('horse', 56.3, 73.5, 'canon'), 'canon', 'le genou n’est pas le canon');
  assert.notEqual(hit('horse', 23, 73, 'membres_anterieurs'), 'membres_anterieurs', 'un postérieur n’est pas un antérieur');
  for (const [id, list] of Object.entries(SCENES.horse.also)) {
    for (const [x, y] of list) assert.equal(hit('horse', x, y, id), id, `${id} ${x},${y}`);
  }
});

test('nommer la partie entourée : propositions voisines, sans ambiguïté', () => {
  for (const c of CARDS.filter(x => x.spot && !REGIONS.has(x.spot[1]))) {
    for (let k = 0; k < 20; k++) {
      const others = nameOptions(c);
      assert.ok(others.length >= 2 && others.length <= 3, c.id);
      assert.equal(new Set([c.answer, ...others]).size, others.length + 1, `${c.id} : ${others}`);
    }
  }
  for (const c of CARDS.filter(x => x.spot && REGIONS.has(x.spot[1]))) assert.equal(kindFor(c, 'test', () => 0.99), 'point', c.id);
  const seen = new Set();
  const garrot = CARDS.find(c => c.spot?.[1] === 'garrot');
  for (let k = 0; k < 40; k++) nameOptions(garrot).forEach(x => seen.add(x));
  assert.ok(seen.size > 3, 'les propositions doivent varier');
});

test('chaque Galop a des notions sur tous les thèmes clés', () => {
  for (const g of [1, 2, 3]) {
    const cards = CARDS.filter(c => c.galop === g);
    assert.ok(cards.length >= 90, `Galop ${g} : ${cards.length}`);
    for (const theme of ['cheval', 'soins', 'equitation']) assert.ok(cards.some(c => c.theme === theme), `Galop ${g} : ${theme}`);
  }
});

test('jeux, Galops Poneys et savoir-faire cohérents', () => {
  for (const s of sorts) for (const [, b] of s.items) assert.ok(b >= 0 && b < s.bins.length, s.id);
  for (const o of orders) assert.ok(new Set(o.steps).size === o.steps.length && o.steps.length >= 3, o.id);
  for (const p of pairs) for (const [img] of p.items) assert.ok(imageExists(img), `${p.id} ${img}`);
  for (const x of [...sorts, ...orders]) assert.ok(SOURCES[x.src], x.id);
  for (const q of crossings) assert.ok(q.options[q.answer]);
  for (const level of PONY) for (const id of level.chapters) assert.ok(CHAPTER_BY_ID.has(id), `${level.id} : ${id}`);
  assert.equal(new Set(skills.map(s => s.id)).size, skills.length);
  // Même règle que la relecture de la sauvegarde : sinon l'état coché serait perdu au rechargement.
  for (const s of skills) assert.match(s.id, /^[a-z0-9_]{1,40}$/i, s.id);
});

test('photos : fichiers présents, licence libre, auteur et source', () => {
  for (const p of credits) {
    const url = new URL('../' + p.file, import.meta.url);
    assert.ok(existsSync(url), p.file);
    assert.ok(statSync(url).size < 450_000, `${p.file} trop lourde`);
    assert.match(p.license, /^(CC0|CC BY(-SA)?( [0-9.]+)?( [a-z]{2})?|Public domain)/i, p.file);
    assert.ok(p.author && p.sourceUrl.startsWith('https://commons.wikimedia.org/'), p.file);
  }
});

test('sw.js est à jour', () => {
  assert.equal(read('sw.js').replace(/\r\n/g, '\n'), build());
});
