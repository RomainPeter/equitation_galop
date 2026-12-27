// Répétition espacée, séances et sauvegarde.
import test from 'node:test';
import assert from 'node:assert/strict';
import { record, upgradeStat, dailyPlan, examPlan, stars, DAY } from '../js/srs.js';
import { createStore, KEY, V1_KEY, sanitize } from '../js/store.js';
import { CARDS, chaptersOfGalop, cardsOfGalop } from '../js/content.js';

const T = Date.UTC(2027, 0, 10, 12);
const memory = (init = {}) => {
  const m = new Map(Object.entries(init));
  return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), map: m };
};

test('une seule promotion par jour, retour à zéro après une erreur', () => {
  let s = record(undefined, true, T);
  assert.equal(s.box, 1);
  s = record(s, true, T + 1000);
  assert.equal(s.box, 1);
  s = record(s, true, T + DAY);
  assert.equal(s.box, 2);
  s = record(s, true, T + 4 * DAY);
  assert.equal(s.box, 3);
  assert.equal(s.due, T + 4 * DAY + 7 * DAY);
  s = record(s, false, T + 5 * DAY);
  assert.equal(s.box, 0);
  assert.equal(s.streak, 0);
});

test('les statistiques de la v1 reçoivent une boîte', () => {
  const s = upgradeStat({ n: 3, ok: 3, streak: 3, last: T, lastOK: true, dates: ['2027-01-08', '2027-01-09', '2027-01-10'] });
  assert.equal(s.box, 3);
  assert.equal(upgradeStat({ n: 1, ok: 0, streak: 0, last: T, lastOK: false, dates: [] }).box, 0);
});

test('séance du jour : révisions échues et nouveautés, sans doublon', () => {
  const cards = cardsOfGalop(1);
  const stats = {};
  cards.slice(0, 20).forEach(c => { stats[c.id] = record(undefined, true, T - 3 * DAY); });
  const plan = dailyPlan(cards, stats, { now: T });
  assert.equal(plan.length, 10);
  assert.equal(new Set(plan.map(p => p.card.id)).size, 10);
  assert.equal(plan.filter(p => p.lesson).length, 4);
  assert.equal(dailyPlan(cards, {}, { now: T }).filter(p => p.lesson).length, 10);
});

test('examen blanc : 30 notions distinctes réparties sur les chapitres', () => {
  for (const g of [1, 2, 3]) {
    const chapters = chaptersOfGalop(g);
    const plan = examPlan(chapters, 30);
    assert.equal(plan.length, 30);
    assert.equal(new Set(plan.map(c => c.id)).size, 30);
    assert.ok(new Set(plan.map(c => c.ch)).size >= Math.min(chapters.length, 14), `Galop ${g}`);
  }
});

test('étoiles selon la part de notions consolidées', () => {
  const cards = CARDS.slice(0, 10);
  const stats = Object.fromEntries(cards.map(c => [c.id, { box: 3 }]));
  assert.equal(stars(cards, stats), 3);
  assert.equal(stars(cards, {}), 0);
});

test('reprise de la progression v1 sans toucher à l’ancienne sauvegarde', () => {
  const v1 = JSON.stringify({ auto: false, rate: 0.82, voice: 'X', stats: { corps_01: { n: 2, ok: 2, streak: 2, last: T, lastOK: true, dates: ['2027-01-09', '2027-01-10'] } }, seen: { corps_01: T }, skills: { skill_1: 'Montré au club' }, history: [{ date: T, score: 8, total: 10, chapters: ['corps'] }] });
  const mem = memory({ [V1_KEY]: v1 });
  const store = createStore(mem);
  store.save();
  assert.equal(store.data.stats.corps_01.ok, 2);
  assert.equal(store.data.stats.corps_01.box, 2);
  assert.equal(store.data.skills.skill_1, 'Montré au club');
  assert.equal(store.data.history[0].galop, 1);
  assert.equal(store.prefs.auto, false);
  assert.equal(mem.getItem(V1_KEY), v1);
  assert.ok(mem.getItem(KEY));
});

test('données abîmées ou malveillantes ignorées', () => {
  const d = sanitize({ stats: { corps_01: { n: -1, ok: 0 }, corps_02: { n: 1, ok: 2 }, '<img>': { n: 1, ok: 1 }, corps_03: null }, skills: { skill_1: 'x' }, history: [{ date: 'a' }], days: ['hier'], badges: { 'a b': 1 } });
  assert.deepEqual(d.stats, {});
  assert.deepEqual(d.skills, {});
  assert.deepEqual(d.history, []);
  assert.deepEqual(d.days, []);
  assert.deepEqual(d.badges, {});
  assert.doesNotThrow(() => createStore(memory({ [KEY]: '{oups', [V1_KEY]: 'null' })));
});

test('export puis import, y compris une sauvegarde v1', () => {
  const a = createStore(memory());
  a.data.stats.corps_01 = record(undefined, true, T);
  a.renameProfile('  Léa<> ');
  const b = createStore(memory());
  b.importJSON(a.exportJSON());
  assert.equal(b.profile.name, 'Léa');
  assert.equal(b.data.stats.corps_01.n, 1);
  b.importJSON(JSON.stringify({ format: 'equi-complete-1', prefs: { stats: { robes_01: { n: 1, ok: 1, last: T, lastOK: true } } } }));
  assert.ok(b.data.stats.robes_01);
  assert.throws(() => b.importJSON('{"format":"autre"}'));
});

test('profils séparés', () => {
  const s = createStore(memory());
  s.data.stats.corps_01 = record(undefined, true, T);
  s.addProfile('Noa');
  assert.deepEqual(s.data.stats, {});
  s.useProfile('p1');
  assert.ok(s.data.stats.corps_01);
  s.removeProfile('p2');
  assert.equal(s.profiles.length, 1);
  s.removeProfile('p1');
  assert.equal(s.profiles.length, 1);
});

test('le Galop préparé est propre à chaque enfant et voyage avec la sauvegarde', () => {
  const mem = memory();
  const a = createStore(mem);
  assert.equal(a.galop, 1);
  a.setGalop(2);
  a.addProfile('Noa');
  assert.equal(a.galop, 1);
  a.useProfile('p1');
  assert.equal(a.galop, 2);
  a.save();
  assert.equal(createStore(mem).galop, 2);
  const b = createStore(memory());
  b.importJSON(a.exportJSON());
  assert.equal(b.galop, 2);
  b.setGalop(9);
  assert.equal(b.galop, 1);
  // Ancien réglage global (version 2.0.0), modifié en visitant un Galop : on ne le reprend pas.
  const old = JSON.stringify({ v: 2, current: 'p1', profiles: { p1: { name: '', data: {} } }, prefs: { galop: 3 } });
  assert.equal(createStore(memory({ [KEY]: old })).galop, 1);
});

test('stockage refusé : l’application reste utilisable', () => {
  const s = createStore({ getItem: () => null, setItem: () => { throw new Error('quota'); } });
  assert.equal(s.save(), false);
  assert.equal(s.persisted, false);
});
