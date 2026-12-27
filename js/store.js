// Sauvegarde locale : profils, réglages, progression, import et export.
import { upgradeStat, dayKey } from './srs.js';

export const KEY = 'equi.v2';
export const V1_KEY = 'equiCompleteV1';
export const SKILL_STATES = ['À découvrir', 'Montré au club', 'Pratiqué avec aide', 'Réalisé et vérifié au club'];
const DEFAULT_PREFS = { auto: true, rate: 0.9, voice: '', sound: true, large: false };

const emptyData = () => ({ stats: {}, seen: {}, skills: {}, history: [], badges: {}, days: [] });
const int = (v, d = 0) => (Number.isInteger(v) && v >= 0 ? v : d);
const num = (v, d = 0) => (Number.isFinite(v) && v >= 0 ? v : d);

// Ne garde que des données bien formées (import d'un fichier ou stockage abîmé).
export function sanitize(raw = {}) {
  const out = emptyData();
  for (const [id, s] of Object.entries(raw.stats || {})) {
    if (!/^[a-z0-9_]{1,40}$/i.test(id) || !s || int(s.n, -1) < 0 || int(s.ok, -1) < 0 || s.ok > s.n) continue;
    out.stats[id] = upgradeStat({
      n: s.n, ok: s.ok, streak: int(s.streak), last: num(s.last), lastOK: s.lastOK === true,
      dates: Array.isArray(s.dates) ? s.dates.filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d)).slice(-20) : [],
      ...(Number.isInteger(s.box) ? { box: Math.min(5, int(s.box)), due: num(s.due) } : {}),
    });
  }
  for (const [id, t] of Object.entries(raw.seen || {})) if (/^[a-z0-9_]{1,40}$/i.test(id) && t) out.seen[id] = num(t, 1) || 1;
  for (const [id, v] of Object.entries(raw.skills || {})) if (/^[a-z0-9_]{1,40}$/i.test(id) && SKILL_STATES.includes(v)) out.skills[id] = v;
  out.history = (Array.isArray(raw.history) ? raw.history : [])
    .filter(h => h && Number.isFinite(h.date) && int(h.score, -1) >= 0 && int(h.total, -1) >= h.score)
    .map(h => ({ date: h.date, score: h.score, total: h.total, galop: int(h.galop, 1) || 1 })).slice(0, 50);
  for (const [k, v] of Object.entries(raw.badges || {})) if (/^[a-z0-9_]{1,30}$/.test(k)) out.badges[k] = num(v, 1) || 1;
  out.days = (Array.isArray(raw.days) ? raw.days : []).filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d)).slice(-400);
  return out;
}

// Galop préparé : choisi par l'adulte, pour chaque enfant.
const cleanGalop = g => ([1, 2, 3].includes(g) ? g : 1);
const cleanName = n => String(n || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 20);

export function createStore(storage = globalThis.localStorage) {
  let persisted = true;
  let state = load();

  function read(key) {
    try { return JSON.parse(storage.getItem(key) || 'null'); } catch { return null; }
  }

  function load() {
    const saved = read(KEY);
    if (saved?.v === 2 && saved.profiles && Object.keys(saved.profiles).length) {
      const profiles = {};
      for (const [id, p] of Object.entries(saved.profiles)) profiles[id] = { name: cleanName(p.name), galop: cleanGalop(p.galop), data: sanitize(p.data) };
      const current = profiles[saved.current] ? saved.current : Object.keys(profiles)[0];
      return { v: 2, current, profiles, prefs: { ...DEFAULT_PREFS, ...saved.prefs } };
    }
    // Première ouverture de la v2 : reprise de la progression v1, laissée intacte.
    const old = read(V1_KEY);
    const prefs = { ...DEFAULT_PREFS };
    let data = emptyData();
    if (old) {
      data = sanitize(old);
      if (typeof old.auto === 'boolean') prefs.auto = old.auto;
      if (Number.isFinite(old.rate)) prefs.rate = old.rate;
      if (typeof old.voice === 'string') prefs.voice = old.voice;
    }
    return { v: 2, current: 'p1', profiles: { p1: { name: '', galop: 1, data } }, prefs };
  }

  function save() {
    try { storage.setItem(KEY, JSON.stringify(state)); persisted = true; } catch { persisted = false; }
    return persisted;
  }

  return {
    get prefs() { return state.prefs; },
    get data() { return state.profiles[state.current].data; },
    get profile() { return state.profiles[state.current]; },
    get profileId() { return state.current; },
    get galop() { return this.profile.galop; },
    setGalop(n) { this.profile.galop = cleanGalop(n); save(); },
    get profiles() { return Object.entries(state.profiles).map(([id, p]) => ({ id, name: p.name })); },
    get persisted() { return persisted; },
    save,
    setPref(k, v) { state.prefs[k] = v; save(); },
    touchDay() {
      const d = dayKey();
      if (!this.data.days.includes(d)) this.data.days.push(d);
    },
    addProfile(name) {
      let i = 1;
      while (state.profiles['p' + i]) i++;
      state.profiles['p' + i] = { name: cleanName(name), galop: 1, data: emptyData() };
      state.current = 'p' + i;
      save();
    },
    renameProfile(name) { this.profile.name = cleanName(name); save(); },
    useProfile(id) { if (state.profiles[id]) { state.current = id; save(); } },
    removeProfile(id) {
      if (!state.profiles[id] || Object.keys(state.profiles).length < 2) return;
      delete state.profiles[id];
      if (state.current === id) state.current = Object.keys(state.profiles)[0];
      save();
    },
    reset() { this.profile.data = emptyData(); save(); },
    exportJSON() {
      return JSON.stringify({ format: 'equi-v2', exported: new Date().toISOString(), name: this.profile.name, galop: this.galop, data: this.data }, null, 1);
    },
    importJSON(text) {
      const d = JSON.parse(text);
      const raw = d.format === 'equi-v2' ? d.data : d.format === 'equi-complete-1' ? d.prefs : null;
      if (!raw || typeof raw.stats !== 'object') throw new Error('Fichier non reconnu');
      this.profile.data = sanitize(raw);
      if (d.name) this.profile.name = cleanName(d.name);
      if (d.galop) this.profile.galop = cleanGalop(d.galop);
      save();
    },
  };
}
