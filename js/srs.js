// Répétition espacée (boîtes de Leitner) et mesures de maîtrise.
export const DAY = 86400000;
export const INTERVALS = [0, 1, 3, 7, 14, 30];
export const dayKey = (t = Date.now()) => new Date(t).toLocaleDateString('sv-SE');

export const emptyStat = () => ({ n: 0, ok: 0, streak: 0, last: 0, lastOK: false, dates: [], box: 0, due: 0 });

export function record(stat, ok, now = Date.now()) {
  const s = { ...emptyStat(), ...stat };
  const today = dayKey(now);
  const alreadyToday = s.last && dayKey(s.last) === today;
  s.n += 1;
  s.ok += ok ? 1 : 0;
  if (ok) {
    s.streak += 1;
    // Une seule promotion par jour : répéter dix fois de suite ne prouve pas la mémorisation.
    if (!alreadyToday || s.box === 0) s.box = Math.min(s.box + 1, INTERVALS.length - 1);
    s.dates = [...new Set([...(s.dates || []), today])].slice(-20);
  } else {
    s.streak = 0;
    s.box = 0;
    s.dates = [];
  }
  s.lastOK = ok;
  s.last = now;
  s.due = now + INTERVALS[s.box] * DAY;
  return s;
}

// Pour les progressions de la v1, qui n'avaient pas de boîtes.
export function upgradeStat(old) {
  const s = { ...emptyStat(), ...old };
  if (!Number.isInteger(old.box)) {
    s.box = s.lastOK ? Math.max(1, Math.min(3, (s.dates || []).length || 1)) : 0;
    s.due = s.last + INTERVALS[s.box] * DAY;
  }
  return s;
}

export const isMastered = s => !!s && s.box >= 3;
export const isDue = (s, now = Date.now()) => !!s && s.n > 0 && s.due <= now;

export function stars(cards, stats) {
  if (!cards.length) return 0;
  const share = min => cards.filter(c => (stats[c.id]?.box || 0) >= min).length / cards.length;
  if (share(3) >= 0.9) return 3;
  if (share(2) >= 0.6) return 2;
  if (share(1) >= 0.3) return 1;
  return 0;
}

export function shuffle(list, rand = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Séance du jour : d'abord les révisions échues, puis quelques notions neuves, puis les plus fragiles.
export function dailyPlan(cards, stats, { size = 10, fresh = 4, now = Date.now(), rand = Math.random } = {}) {
  const due = cards.filter(c => isDue(stats[c.id], now)).sort((a, b) => stats[a.id].due - stats[b.id].due);
  const review = due.slice(0, size - fresh);
  const news = cards.filter(c => !stats[c.id]?.n).slice(0, Math.max(fresh, size - review.length));
  const chosen = [...review, ...news.slice(0, size - review.length)];
  if (chosen.length < size) {
    const rest = cards.filter(c => !chosen.includes(c))
      .sort((a, b) => (stats[a.id]?.box || 0) - (stats[b.id]?.box || 0) || (stats[a.id]?.last || 0) - (stats[b.id]?.last || 0));
    chosen.push(...rest.slice(0, size - chosen.length));
  }
  return shuffle(chosen, rand).map(card => ({ card, lesson: !stats[card.id]?.n }));
}

// Examen blanc : échantillon réparti sur tous les chapitres.
export function examPlan(chapters, size = 30, rand = Math.random) {
  const pools = chapters.map(ch => shuffle(ch.cards, rand));
  const picked = [];
  for (let round = 0; picked.length < size && pools.some(p => p.length > round); round++) {
    for (const pool of shuffle(pools, rand)) {
      if (pool[round] && picked.length < size) picked.push(pool[round]);
    }
  }
  return shuffle(picked, rand);
}
