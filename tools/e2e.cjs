// Parcours complet dans un vrai navigateur : écrans, chaque notion, séances, examens, jeux,
// espace adulte, reprise de la v1, mode hors ligne et accessibilité (si axe-core est disponible).
// Usage : node tools/e2e.cjs [--quick] [--shots dossier]
//         AXE_PATH=chemin/axe.min.js pour ajouter le contrôle d'accessibilité.
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');
const { serve } = require('./serve.cjs');

const root = path.resolve(__dirname, '..');
const load = f => import(pathToFileURL(path.join(root, f)).href);
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const shots = arg('--shots');
const quick = process.argv.includes('--quick');

const VIEWPORTS = {
  portrait: { width: 800, height: 1280 },
  paysage: { width: 1280, height: 800 },
  telephone: { width: 390, height: 844 },
};

const failures = [];
const counts = {};
const fail = m => { if (!failures.includes(m) && failures.length < 300) failures.push(m); };
const check = (cond, m) => { if (!cond) fail(m); };
const tally = (k, n = 1) => { counts[k] = (counts[k] || 0) + n; };

let axeSource = null;
try { axeSource = fs.readFileSync(process.env.AXE_PATH || require.resolve('axe-core/axe.min.js'), 'utf8'); } catch {}

async function launch() {
  for (const channel of ['msedge', 'chrome', undefined]) {
    try { return await chromium.launch(channel ? { channel } : {}); } catch {}
  }
  throw new Error('Aucun navigateur disponible');
}

const SEED = { 'equi.v2': JSON.stringify({ v: 2, current: 'p1', profiles: { p1: { name: 'Essai', data: {} } }, prefs: { auto: false, sound: false, galop: 1 } }) };

async function open(browser, base, name, { sw = false, storage = SEED, csp = false } = {}) {
  const context = await browser.newContext({ viewport: VIEWPORTS[name], serviceWorkers: sw ? 'allow' : 'block', bypassCSP: csp, hasTouch: name !== 'paysage', reducedMotion: 'reduce', acceptDownloads: true });
  await context.addInitScript(data => {
    if (sessionStorage.getItem('seeded')) return;
    sessionStorage.setItem('seeded', '1');
    for (const [k, v] of Object.entries(data)) localStorage.setItem(k, v);
  }, storage);
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  page.on('pageerror', e => fail(`${name} erreur JS : ${e.message}`));
  page.on('console', m => m.type() === 'error' && fail(`${name} console : ${m.text()}`));
  await page.goto(base);
  await page.waitForSelector('.page');
  return { page, context };
}

const go = (page, hash) => page.evaluate(h => new Promise(done => {
  addEventListener('hashchange', () => setTimeout(done, 0), { once: true });
  if (location.hash === h) dispatchEvent(new HashChangeEvent('hashchange'));
  else location.hash = h;
}), hash);

const button = (page, name) => page.getByRole('button', { name, exact: true });

// Débordements, images absentes, textes et étiquettes coupés.
async function layout(page, where) {
  const problems = await page.evaluate(async () => {
    const out = [];
    const d = document.documentElement;
    if (d.scrollWidth > d.clientWidth + 1) out.push(`débordement horizontal de ${d.scrollWidth - d.clientWidth}px`);
    await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
    const imgs = [...document.querySelectorAll('#app img')].filter(i => i.loading !== 'lazy');
    await Promise.all(imgs.map(i => i.decode().catch(() => {})));
    for (const i of imgs) if (!i.naturalWidth) out.push('image absente ' + i.getAttribute('src'));
    for (const e of document.querySelectorAll('.btn,.choice,.tile,.chapter,.game-tile,.flip,.bin,.foot,.galop,.tab,.status,.sort-item')) {
      if (e.offsetParent && (e.scrollWidth > e.clientWidth + 2 || e.scrollHeight > e.clientHeight + 2)) out.push(`texte coupé : ${e.classList[0]} « ${e.textContent.trim().slice(0, 40)} »`);
    }
    for (const b of document.querySelectorAll('.marker b')) {
      const r = b.getBoundingClientRect();
      const f = b.closest('.spot-frame').getBoundingClientRect();
      if (r.left < f.left - 1 || r.right > f.right + 1 || r.top < f.top - 1 || r.bottom > f.bottom + 1) out.push(`étiquette coupée : ${b.textContent}`);
    }
    return out;
  });
  for (const p of problems) fail(`${where} : ${p}`);
}

async function axe(page, where) {
  if (!axeSource) return;
  if (!(await page.evaluate(() => !!window.axe))) await page.addScriptTag({ content: axeSource });
  const found = await page.evaluate(async () => (await window.axe.run(document, { resultTypes: ['violations'] })).violations
    .map(v => `${v.impact} ${v.id} (${v.nodes.length}) ${v.nodes[0]?.target}`));
  tally('écrans passés à axe-core');
  for (const v of found) fail(`accessibilité ${where} : ${v}`);
}

async function shot(page, name, viewport) {
  if (!shots) return;
  fs.mkdirSync(shots, { recursive: true });
  await page.screenshot({ path: path.join(shots, `${viewport}_${name}.png`) });
}

async function tapSpot(page, SCENES, [sceneId, pointId]) {
  const q = SCENES[sceneId].points[pointId];
  const [x1, y1, x2, y2] = q[3] || [0, 0, 100, 100];
  const frame = page.locator('.spot-frame');
  const box = await frame.boundingBox();
  await frame.click({ position: { x: ((q[0] - x1) / (x2 - x1)) * box.width, y: ((q[1] - y1) / (y2 - y1)) * box.height } });
}

// Répond juste à la question affichée.
async function answer(page, SCENES, card) {
  if (await page.locator('.spot-frame.tappable').count()) await tapSpot(page, SCENES, card.spot);
  else {
    const k = await page.evaluate(a => [...document.querySelectorAll('.option')].findIndex(o => o.dataset.answer === a), card.answer);
    if (k < 0) return fail(`${card.id} : bonne réponse absente des propositions`);
    await page.locator('.option').nth(k).locator('.choice').click();
  }
  await button(page, 'Valider mon choix').click();
}

async function screens(page, name, content) {
  const { CHAPTERS } = content;
  const routes = ['#/', '#/galop/1', '#/galop/2', '#/galop/3', '#/poney', '#/jeux', '#/trophees', '#/chercher', '#/examen/1', '#/examen/2', '#/examen/3', ...CHAPTERS.map(c => `#/chapitre/${c.id}`)];
  for (const r of routes) {
    await go(page, r);
    check(await page.locator('.page h1').count(), `${name} ${r} : écran vide`);
    await layout(page, `${name} ${r}`);
    tally(`écrans ${name}`);
  }
  for (const [r, file] of [['#/', 'accueil'], ['#/galop/2', 'galop2'], ['#/chapitre/' + CHAPTERS[0].id, 'chapitre'], ['#/poney', 'poney'], ['#/jeux', 'jeux']]) {
    await go(page, r);
    await axe(page, `${name} ${r}`);
    await shot(page, file, name);
  }
}

async function everyCard(page, name, { CARDS, SCENES }) {
  const cards = quick ? CARDS.filter((_, i) => i % 9 === 0) : CARDS;
  let axed = new Set();
  for (const card of cards) {
    const where = `${name} ${card.id}`;
    try {
      await go(page, `#/notion/${card.id}`);
      await layout(page, `${where} leçon`);
      const family = card.spot ? 'zone' : (card.img || '').split(':')[0] || 'texte';
      const firstOfKind = !axed.has(family) && !!axed.add(family);
      if (firstOfKind) { await axe(page, `${where} leçon`); await shot(page, `lecon_${family}`, name); }
      await button(page, 'À moi de trouver').click();
      await layout(page, `${where} question`);
      if (name !== 'telephone') {
        // Sur tablette, on doit pouvoir valider sans faire défiler.
        const below = await button(page, 'Valider mon choix').evaluate(e => Math.round(e.getBoundingClientRect().bottom - innerHeight));
        check(below <= 0, `${where} question : « Valider » sous l’écran (${below}px)`);
      }
      if (firstOfKind) { await axe(page, `${where} question`); await shot(page, `question_${family}`, name); }
      await answer(page, SCENES, card);
      check(await page.locator('.feedback.ok').count(), `${where} : bonne réponse refusée`);
      await layout(page, `${where} correction`);
      if (firstOfKind) { await axe(page, `${where} correction`); await shot(page, `correction_${family}`, name); }
      await button(page, 'Voir mon bilan').click();
      check(await page.locator('.result').count(), `${where} : pas de bilan`);
      tally(`notions ${name}`);
    } catch (e) {
      fail(`${where} : ${e.message.split('\n')[0]}`);
      await page.reload();
      await page.waitForSelector('.page, .session');
    }
  }
}

async function dailySession(page, name) {
  await go(page, '#/');
  await go(page, '#/seance');
  for (let n = 0; n < 60 && !(await page.locator('.result').count()); n++) {
    const next = page.getByRole('button', { name: /^(Continuer|Voir mon bilan|À moi de trouver)$/ });
    if (await next.count()) await next.first().click();
    else {
      await page.waitForTimeout(450);
      await button(page, 'Je ne sais pas encore').click();
    }
    await layout(page, `${name} séance du jour`);
    if (await page.locator('.feedback.ko').count() && await page.locator('.choices').count()) {
      check((await page.locator('.option.right').count()) === 1, `${name} : bonne réponse non montrée après une erreur`);
    }
  }
  check(await page.locator('.result').count(), `${name} : la séance du jour ne se termine pas`);
  await layout(page, `${name} bilan`);
  await shot(page, 'bilan', name);
  await axe(page, `${name} bilan`);
  await button(page, 'Revoir ces notions').click();
  check(await page.locator('.session .question').count(), `${name} : la reprise des erreurs ne démarre pas`);
  await page.waitForTimeout(450);
  await button(page, 'Je ne sais pas encore').click();
  await button(page, 'Quitter').click();
  check(await page.locator('.modal').count(), `${name} : quitter une séance entamée doit demander confirmation`);
  await page.locator('.modal').getByRole('button', { name: 'Continuer' }).click();
  check(await page.locator('.session').count(), `${name} : « Continuer » doit garder la séance`);
  await button(page, 'Quitter').click();
  await page.locator('.modal').getByRole('button', { name: 'Quitter' }).click();
  await page.waitForSelector('.page');
  tally('séances du jour');
}

// « Comment s'appelle la partie entourée ? » n'apparaît qu'à l'entraînement, au hasard.
async function namedPart(page, name) {
  for (let n = 0; n < 40; n++) {
    await go(page, '#/');
    await go(page, '#/entrainer/membres');
    if (await page.locator('.marker.ask').count()) break;
  }
  check(await page.locator('.marker.ask').count(), `${name} : question « partie entourée » jamais proposée`);
  await layout(page, `${name} partie entourée`);
  const options = await page.$$eval('.option', els => els.map(e => e.dataset.answer));
  check(new Set(options).size === options.length && options.length >= 3, `${name} partie entourée : ${options}`);
  await page.locator('.option .choice').first().click();
  await button(page, 'Valider mon choix').click();
  check((await page.locator('.option.right').count()) === 1, `${name} partie entourée : bonne réponse non montrée`);
  if (await page.locator('.feedback.ko').count()) check((await page.locator('.option.wrong').count()) === 1, `${name} partie entourée : erreur non montrée`);
  await layout(page, `${name} partie entourée, correction`);
  await button(page, 'Quitter').click();
  await page.locator('.modal').getByRole('button', { name: 'Quitter' }).click();
  await page.waitForSelector('.page');
  tally('questions « partie entourée »');
}

async function exam(page, name, g) {
  await go(page, `#/examen/${g}`);
  await page.locator(`a[href="#/examen/${g}/go"]`).click();
  await page.waitForSelector('.session');
  for (let n = 0; n < 30; n++) {
    if (await page.locator('.spot-frame.tappable').count()) await page.locator('.spot-frame').click();
    else await page.locator('.option .choice').first().click();
    check(!(await page.locator('.feedback').count()), `${name} examen ${g} : pas de correction attendue`);
    if (n === 0) await layout(page, `${name} examen ${g}`);
    await button(page, 'Valider mon choix').click();
  }
  const score = await page.locator('.result .score').textContent().catch(() => '');
  check(/\/ 30 /.test(score), `${name} examen ${g} : bilan « ${score} »`);
  await layout(page, `${name} bilan examen ${g}`);
  if (g === 1) await shot(page, 'bilan_examen', name);
  await button(page, 'Terminer').click();
  await page.waitForSelector('.page');
  tally('examens blancs');
}

async function games(page, name, content, activities) {
  const { SCENES } = content;
  const won = async label => {
    await page.waitForSelector('.game .result');
    await layout(page, `${name} victoire ${label}`);
    tally(`parties gagnées ${name}`);
  };
  const pick = async (id, title) => {
    await go(page, `#/jeu/${id}`);
    await layout(page, `${name} liste ${id}`);
    await page.locator('.tile').filter({ has: page.getByText(title, { exact: true }) }).click();
    await layout(page, `${name} ${title}`);
  };

  await go(page, '#/jeu/explorer');
  const tabs = await page.locator('.tab').allTextContents();
  check(tabs.length >= 6, `${name} explorer : ${tabs.length} photos seulement`);
  for (const label of tabs) {
    await page.locator('.tab').filter({ hasText: label }).first().click();
    const [sceneId, scene] = Object.entries(SCENES).find(([, s]) => s.label === label);
    const known = content.CARDS.find(c => c.spot?.[0] === sceneId);
    const q = scene.points[known.spot[1]];
    const frame = page.locator('.spot-frame');
    const box = await frame.boundingBox();
    await frame.click({ position: { x: (q[0] / 100) * box.width, y: (q[1] / 100) * box.height } });
    check(await page.locator('.explore-info h2').count(), `${name} explorer ${label} : rien au toucher`);
    await layout(page, `${name} explorer ${label}`);
  }
  await shot(page, 'explorer', name);
  await axe(page, `${name} explorer`);

  for (const [n, game] of activities.sorts.entries()) {
    await pick('tri', game.title);
    if (n === 0) {
      await shot(page, 'tri', name);
      await axe(page, `${name} tri`);
      const first = await page.locator('.sort-item').textContent();
      await page.locator('.bin').nth(game.items.find(i => i[0] === first)[1]).dblclick();
      await page.waitForTimeout(600);
      check((await page.locator('.count').textContent()).startsWith('2 /'), `${name} tri : un double appui saute une étiquette`);
    }
    while (!(await page.locator('.game .result').count())) {
      const label = await page.locator('.sort-item').textContent();
      await page.locator('.bin').nth(game.items.find(i => i[0] === label)[1]).click();
      await page.waitForTimeout(500);
    }
    await won(game.title);
  }

  for (const [n, game] of activities.orders.entries()) {
    await pick('ordre', game.title);
    if (n === 0) { await shot(page, 'ordre', name); await axe(page, `${name} ordre`); }
    for (const step of game.steps) await page.locator('.pool .choice').filter({ hasText: step }).first().click();
    await won(game.title);
  }

  for (const [n, game] of activities.pairs.entries()) {
    await pick('paires', game.title);
    const names = await page.$$eval('.flip[data-kind="name"]', els => els.map(e => e.dataset.pair));
    for (const [k, pair] of names.entries()) {
      await page.locator(`.flip[data-pair="${pair}"][data-kind="img"]`).click();
      await page.locator(`.flip[data-pair="${pair}"][data-kind="name"]`).click();
      if (k === 2) { await layout(page, `${name} paires ${game.title}`); if (n === 0) { await shot(page, 'paires', name); await axe(page, `${name} paires`); } }
    }
    await won(game.title);
  }

  await go(page, '#/jeu/rythme');
  await axe(page, `${name} rythme`);
  for (let n = 0; n < 12 && !(await page.locator('.game .result').count()); n++) {
    for (let b = 0; b < 3; b++) {
      await page.locator('.bin').nth(b).click();
      if (await page.locator('.bin.right').count()) break;
    }
    await page.waitForTimeout(850);
  }
  await won('rythme');

  await go(page, '#/jeu/pieds');
  await shot(page, 'pieds', name);
  await axe(page, `${name} pieds`);
  for (const [title, steps] of [['Le pas', [['PD'], ['AD'], ['PG'], ['AG']]], ['Le trot', [['AG', 'PD'], ['AD', 'PG']]], ['Le galop à droite', [['PG'], ['AG', 'PD'], ['AD']]]]) {
    await page.locator('.game h2', { hasText: title }).waitFor();
    await layout(page, `${name} pieds ${title}`);
    for (const ids of steps) {
      for (const id of ids) await page.locator(`.foot.${id}`).click();
    }
    // Un appui de trop pendant l'enchaînement ne doit rien casser.
    await page.locator('.foot.AG').click();
    await page.waitForTimeout(1100);
  }
  await won('pieds');

  await go(page, '#/jeu/piste');
  await shot(page, 'piste', name);
  await axe(page, `${name} piste`);
  const findFigure = async () => {
    for (let b = 0; b < 3; b++) {
      await page.locator('.bin').nth(b).click();
      if (await page.locator('.bin.right').count()) return;
    }
  };
  for (let n = 0; n < 12 && !(await page.locator('.game .result').count()); n++) {
    await findFigure();
    await page.waitForTimeout(1250);
  }
  await won('piste');

  // Retour au menu pendant l'enchaînement : le jeu ne doit pas revenir par-dessus.
  await go(page, '#/jeu/piste');
  await findFigure();
  await page.locator('.game a[href="#/jeux"]').click();
  await page.waitForTimeout(1500);
  check(await page.locator('.games').count(), `${name} : un jeu quitté réapparaît`);

  await go(page, '#/jeu/croisement');
  await axe(page, `${name} croisement`);
  for (let n = 0; n < 20 && !(await page.locator('.game .result').count()); n++) {
    await layout(page, `${name} croisement`);
    const bins = await page.locator('.bin').count();
    for (let b = 0; b < bins; b++) {
      await page.locator('.bin').nth(b).click();
      if (await button(page, 'Continuer').count()) break;
    }
    if (n === 0) await shot(page, 'croisement', name);
    await button(page, 'Continuer').click();
  }
  await won('croisement');
}

async function parentSpace(page, name) {
  const eyebrow = () => page.locator('.eyebrow').first().textContent();
  await go(page, '#/');
  const before = await eyebrow();
  await go(page, '#/galop/3');
  check(!(await page.locator('a[href="#/seance"]').count()), `${name} : séance du jour proposée sur un Galop non préparé`);
  await go(page, '#/');
  check((await eyebrow()) === before, `${name} : visiter un Galop change le Galop préparé`);
  await go(page, '#/parent');
  await page.locator('.hold').click();
  await page.waitForTimeout(200);
  check(!(await page.locator('.tabs').count()), `${name} : un appui bref ouvre l'espace adulte`);
  const openGate = async () => {
    await page.locator('.hold').hover();
    await page.mouse.down();
    await page.waitForTimeout(2100);
    await page.mouse.up();
    await page.waitForSelector('.tabs');
  };
  await openGate();
  for (const tab of ['Suivi', 'Réglages', 'Au club', 'Sauvegarde', 'À propos']) {
    await page.locator('a.tab', { hasText: tab }).click();
    await page.waitForSelector(`a.tab.on:has-text("${tab}")`);
    await layout(page, `${name} adulte ${tab}`);
    await shot(page, 'adulte_' + tab.replace(/\W+/g, ''), name);
    await axe(page, `${name} adulte ${tab}`);
  }

  await go(page, '#/parent/reglages');
  await page.getByLabel('Galop préparé').selectOption('2');
  await go(page, '#/');
  check((await eyebrow()).startsWith('Galop 2'), `${name} : choix du Galop préparé sans effet`);
  await go(page, '#/parent/reglages');
  await openGate();
  await page.getByLabel('Galop préparé').selectOption('1');
  await page.getByLabel('Texte plus grand').check();
  check(await page.evaluate(() => document.documentElement.classList.contains('large')), `${name} : grand texte sans effet`);
  for (const r of ['#/', '#/galop/3', '#/jeux', '#/jeu/pieds', '#/jeu/paires']) {
    await go(page, r);
    await layout(page, `${name} grand texte ${r}`);
  }
  await go(page, '#/parent/reglages');
  await openGate();
  await page.getByLabel('Texte plus grand').uncheck();
  await button(page, 'Ajouter un profil').click();
  check((await page.locator('.profiles li').count()) === 2, `${name} : ajout de profil`);
  await page.getByLabel('Prénom du profil actif').fill('Noa');
  await page.getByLabel('Prénom du profil actif').press('Tab');
  check(await button(page, 'Noa').count(), `${name} : renommage`);
  await page.locator('.profiles').getByRole('button', { name: 'Essai', exact: true }).click();
  await page.locator('.profiles li').filter({ hasText: 'Noa' }).getByRole('button', { name: 'Supprimer' }).click();
  await page.locator('.modal').getByRole('button', { name: 'Supprimer' }).click();
  await page.waitForFunction(() => document.querySelectorAll('.profiles li').length === 1);

  // Un savoir-faire coché doit survivre au rechargement.
  await page.locator('a.tab', { hasText: 'Au club' }).click();
  await page.locator('details.card').nth(1).locator('summary').click();
  const select = () => page.locator('details.card').nth(1).locator('select').first();
  await select().selectOption({ index: 3 });
  await page.reload();
  await page.waitForSelector('.page');
  await openGate();
  await page.locator('details.card').nth(1).locator('summary').click();
  check((await select().inputValue()) === 'Réalisé et vérifié au club', `${name} : savoir-faire perdu au rechargement`);

  await page.locator('a.tab', { hasText: 'Sauvegarde' }).click();
  const [download] = await Promise.all([page.waitForEvent('download'), button(page, 'Exporter').click()]);
  const saved = JSON.parse(fs.readFileSync(await download.path(), 'utf8'));
  check(saved.format === 'equi-v2' && Object.keys(saved.data.stats).length > 0, `${name} : export vide`);
  const stats = () => page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('equi.v2')).profiles.p1.data.stats));
  await button(page, 'Effacer la progression de ce profil').click();
  await page.locator('.modal').getByRole('button', { name: 'Effacer' }).click();
  await page.waitForTimeout(100);
  check((await stats()).length === 0, `${name} : effacement`);
  const upload = async (body, label) => page.getByLabel('Fichier de sauvegarde').setInputFiles({ name: label, mimeType: 'application/json', buffer: Buffer.from(body) });
  await upload(JSON.stringify(saved), 'retour.json');
  await page.locator('.modal').getByRole('button', { name: 'Remplacer' }).click();
  await page.waitForTimeout(100);
  check((await stats()).length === Object.keys(saved.data.stats).length, `${name} : restauration`);
  await upload('{"format":"autre"}', 'faux.json');
  await page.locator('.modal').getByRole('button', { name: 'Remplacer' }).click();
  await page.waitForSelector('.notice:has-text("non reconnu")');
  tally('espaces adultes');
}

async function migration(browser, base) {
  const v1 = JSON.stringify({ auto: false, rate: 0.82, voice: '', stats: { corps_01: { n: 2, ok: 2, streak: 2, last: Date.now() - 86400000, lastOK: true, dates: ['2026-12-25', '2026-12-26'] } }, seen: { corps_01: 1 }, skills: { skill_1: 'Montré au club' }, history: [{ date: Date.now(), score: 8, total: 10 }] });
  const { page, context } = await open(browser, base, 'portrait', { storage: { equiCompleteV1: v1 } });
  const after = await page.evaluate(() => ({ v2: JSON.parse(localStorage.getItem('equi.v2')), v1: localStorage.getItem('equiCompleteV1') }));
  const data = after.v2.profiles.p1.data;
  check(data.stats.corps_01?.ok === 2 && data.skills.skill_1 === 'Montré au club' && data.history.length === 1, 'reprise v1 incomplète');
  check(after.v1 === v1, 'la sauvegarde v1 a été modifiée');
  tally('reprise v1');
  await context.close();
}

async function offline(browser, content) {
  const server = await serve(8774);
  const base = 'http://127.0.0.1:8774/';
  const { page, context } = await open(browser, base, 'portrait', { sw: true });
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  server.closeAllConnections();
  await new Promise(done => server.close(done));
  await context.setOffline(true);
  await page.reload();
  await page.waitForSelector('.page');
  const files = JSON.parse(fs.readFileSync(path.join(root, 'assets/photos/credits.json'), 'utf8')).map(p => p.file);
  const missing = await page.evaluate(async list => {
    const out = [];
    for (const f of list) if (!(await fetch('./' + f).then(r => r.ok).catch(() => false))) out.push(f);
    return out;
  }, files);
  check(!missing.length, `hors ligne : photos absentes ${missing.slice(0, 3)}`);
  const sample = content.CARDS.filter((_, i) => i % 25 === 0);
  for (const card of sample) {
    await go(page, `#/notion/${card.id}`);
    await layout(page, `hors ligne ${card.id}`);
    check(await page.locator('.session h1').count(), `hors ligne ${card.id}`);
  }
  await go(page, '#/parent');
  await page.locator('.hold').press('Enter');
  await page.locator('a.tab', { hasText: 'À propos' }).click();
  await page.waitForSelector('p[role=status]:has-text("Prête hors ligne")').catch(() => fail('hors ligne : état « prête » non affiché'));
  tally('hors ligne (serveur coupé)');
  await context.close();
}

(async () => {
  const content = await load('js/content.js');
  const activities = await load('content/activities.js');
  const server = await serve(8773);
  const base = 'http://127.0.0.1:8773/';
  const browser = await launch();
  const started = Date.now();
  try {
    await Promise.all(Object.keys(VIEWPORTS).map(async (name, k) => {
      const { page, context } = await open(browser, base, name, { csp: !!axeSource });
      const step = async (label, fn) => {
        try { await fn(); console.log(`fait : ${name} ${label}`); } catch (e) {
          fail(`${name} ${label} : ${e.message.split('\n').slice(0, 4).join(' | ')}`);
          await shot(page, 'echec_' + label.replace(/\W+/g, '_'), name);
          await page.goto(base + '#/').catch(() => {});
          await page.reload();
        }
      };
      await step('écrans', () => screens(page, name, content));
      await step('jeux', () => games(page, name, content, activities));
      await step('notions', () => everyCard(page, name, content));
      await step('séance du jour', () => dailySession(page, name));
      await step('partie entourée', () => namedPart(page, name));
      await step('examen', () => exam(page, name, k + 1));
      await step('espace adulte', () => parentSpace(page, name));
      await context.close();
    }));
    await migration(browser, base);
    await offline(browser, content);
  } finally {
    await browser.close();
    server.close();
  }
  console.log('\n' + Object.entries(counts).map(([k, v]) => `${k} : ${v}`).join('\n'));
  if (!axeSource) console.log('axe-core absent : accessibilité non contrôlée');
  console.log(`durée : ${Math.round((Date.now() - started) / 1000)} s`);
  if (failures.length) {
    console.log(`\n${failures.length} problème(s) :\n- ` + failures.join('\n- '));
    process.exitCode = 1;
  } else console.log('\nAucun problème.');
})();
