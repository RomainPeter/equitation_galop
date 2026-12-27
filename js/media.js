// Illustrations : photos, zones à toucher, manège, allures.
import { h, btn } from './ui.js';
import { SCENES } from './content.js';
import { arena, animate, FIGURES } from './arena.js';
import { playGait } from './audio.js';

let PHOTOS = [];
export function setPhotos(list) { PHOTOS = list; }
export const allPhotos = () => PHOTOS;

export function photoFor(subject, role = 'lesson') {
  const set = PHOTOS.filter(p => p.subject === subject);
  return set.find(p => p.role === role) || set.find(p => p.role === 'all') || set.find(p => p.role === 'lesson') || set[0];
}

const ALIAS = { 'obj:tapis': 'scene:saddle-horse', 'obj:longe': 'scene:halter' };

function credit(p) {
  return h('figcaption', {}, `${p.author.slice(0, 40)} · ${p.license}`);
}

export function photo(subject, { role = 'lesson', alt = 'Photo à observer', caption = true, cls = '' } = {}) {
  const p = photoFor(ALIAS[subject] || subject, role);
  if (!p) return null;
  const img = h('img', { src: p.file, width: p.width, height: p.height, alt, decoding: 'async', draggable: 'false' });
  const fig = h('figure', { class: 'photo ' + cls }, img, caption && credit(p));
  img.addEventListener('error', () => fig.replaceChildren(h('p', { class: 'muted' }, 'Photo indisponible. Recharge la page.')));
  return fig;
}

// Schéma dessiné pour l'eau (aucune photo adaptée et libre retenue).
function water() {
  return h('svg', { svg: true, class: 'drawing', viewBox: '0 0 300 200', role: 'img', 'aria-label': 'Un abreuvoir plein d’eau', markup:
    '<path d="M40 90h220l-22 80H62Z" fill="#8a9aa3"/><path d="M48 96h204l-6 20q-24 10-48 0t-48 0-48 0-46 0Z" fill="#6fb7e0"/><path d="M150 24c14 18 22 30 22 40a22 22 0 0 1-44 0c0-10 8-22 22-40Z" fill="#4aa3d8"/><path d="M30 172h240" stroke="#7a6a55" stroke-width="8" stroke-linecap="round"/>' });
}

// Diagramme des battues : une case par temps, allumée en rythme avec le son.
const BEAT_LABELS = { pas: ['1', '2', '3', '4'], trot: ['1', '2'], galop: ['1', '2', '3', '…'] };
export function gait(name, { labels = true } = {}) {
  if (!BEAT_LABELS[name]) {
    return h('div', { class: 'gait-all' }, ['pas', 'trot', 'galop'].map(g => h('div', {}, labels && h('strong', {}, g[0].toUpperCase() + g.slice(1)), gait(g, { labels }))));
  }
  const cells = BEAT_LABELS[name].map(l => h('span', { class: 'beat' + (l === '…' ? ' air' : '') }, labels ? l : '•'));
  let timers = [];
  const play = () => {
    timers.forEach(clearTimeout);
    timers = playGait(name).map(b => setTimeout(() => {
      cells.forEach((c, i) => c.classList.toggle('on', i === b.i));
      setTimeout(() => cells[b.i]?.classList.remove('on'), 140);
    }, b.ms));
  };
  return h('div', { class: 'gait' }, labels && h('div', { class: 'beats' }, cells), btn('Écouter le rythme', play, 'soft', 'play'));
}

export function figure(name, { mini = false, play = true, label } = {}) {
  const svg = arena(name, { mini, label });
  if (mini) {
    // Image fixe : le tracé complet, avec une flèche d'arrivée donnée par le poney.
    queueMicrotask(() => requestAnimationFrame(() => animate(svg, { duration: 1 })));
    return svg;
  }
  const run = () => animate(svg);
  if (play) requestAnimationFrame(run);
  return h('div', { class: 'arena-box' }, svg, btn('Revoir le tracé', run, 'soft', 'refresh'));
}

// Image associée à une clé de contenu.
export function media(key, { role = 'lesson', labels = true, mini = false } = {}) {
  if (!key) return null;
  const [kind, name] = key.split(':');
  if (kind === 'fig') return figure(name, { mini, label: labels ? FIGURES[name]?.name : 'Tracé dans le manège' });
  // Sans les noms, les trois rythmes à la suite n'aideraient pas à répondre.
  if (kind === 'gait') return name === 'all' && !labels ? null : gait(name, { labels });
  if (key === 'food:water') return water();
  return photo(key, { role, caption: !mini, cls: mini ? 'mini' : '' });
}

export const pointOf = (scene, id) => SCENES[scene]?.points[id];

// Garde chaque étiquette dans la photo : à droite, sinon à gauche, sinon dessous ou dessus.
function fitLabels(frame) {
  const width = frame.clientWidth;
  const height = frame.clientHeight;
  for (const label of frame.querySelectorAll('.marker b')) {
    const dot = label.parentElement;
    const cx = (parseFloat(dot.style.left) / 100) * width;
    const cy = (parseFloat(dot.style.top) / 100) * height;
    const w = label.offsetWidth;
    const hgt = label.offsetHeight;
    const gap = dot.offsetWidth / 2 + 6;
    const right = cx + gap + w <= width - 2;
    const left = cx - gap - w >= 2;
    let x;
    let y = cy - hgt / 2;
    if (right && (!dot.classList.contains('to-left') || !left)) x = cx + gap;
    else if (left) x = cx - gap - w;
    else {
      x = Math.min(Math.max(2, cx - w / 2), width - w - 2);
      y = cy + gap + hgt <= height - 2 ? cy + gap : cy - gap - hgt;
    }
    y = Math.min(Math.max(2, y), height - hgt - 2);
    Object.assign(label.style, {
      left: `${x - (cx - dot.offsetWidth / 2) - dot.clientLeft}px`,
      top: `${y - (cy - dot.offsetHeight / 2) - dot.clientTop}px`,
      right: 'auto',
      transform: 'none',
    });
  }
}

/* Photo avec zones à toucher.
   target : zone visée ; show : zones marquées [{id, cls, label}] ; onTap(id|null, x, y). */
export function spotScene(sceneId, { target, show = [], onTap, zoom = true } = {}) {
  const scene = SCENES[sceneId];
  const p = photoFor(scene.img);
  if (!p) return h('p', {}, 'Photo indisponible.');
  const view = (zoom && target && scene.points[target]?.[3]) || [0, 0, 100, 100];
  const [x1, y1, x2, y2] = view;
  const vw = x2 - x1;
  const vh = y2 - y1;
  const ratio = (vw * p.width) / (vh * p.height);
  const toView = (x, y) => [((x - x1) / vw) * 100, ((y - y1) / vh) * 100];

  const img = h('img', { src: p.file, alt: scene.label, draggable: 'false',
    style: `width:${(100 / vw) * 100}%;left:${-(x1 / vw) * 100}%;top:${-(y1 / vh) * 100}%` });
  const layer = h('div', { class: 'spot-layer' });
  const frame = h('div', { class: 'spot-frame', style: `aspect-ratio:${ratio};--ratio:${ratio}` }, img, layer);

  const mark = (x, y, cls, label) => {
    const [vx, vy] = toView(x, y);
    const m = h('span', { class: 'marker ' + cls, style: `left:${vx}%;top:${vy}%` }, label && h('b', {}, label));
    if (vx > 66) m.classList.add('to-left');
    layer.append(m);
    return m;
  };
  for (const s of show) {
    const pt = scene.points[s.id];
    if (pt) mark(pt[0], pt[1], s.cls || 'hint', s.label);
  }

  if (onTap) {
    frame.classList.add('tappable');
    const choose = (x, y) => {
      layer.querySelectorAll('.picked').forEach(e => e.remove());
      mark(x, y, 'picked');
      onTap(hit(sceneId, x, y, target), x, y);
    };
    frame.addEventListener('click', e => {
      if (e.target.closest('button')) return;
      const r = frame.getBoundingClientRect();
      choose(x1 + ((e.clientX - r.left) / r.width) * vw, y1 + ((e.clientY - r.top) / r.height) * vh);
    });
    // Accès clavier : une zone invisible par partie visible, sans son nom.
    Object.entries(scene.points).filter(([, q]) => q[0] >= x1 && q[0] <= x2 && q[1] >= y1 && q[1] <= y2)
      .sort((a, b) => a[1][0] - b[1][0]).forEach(([, q], i) => {
        const [vx, vy] = toView(q[0], q[1]);
        layer.append(h('button', { type: 'button', class: 'kbd-zone', style: `left:${vx}%;top:${vy}%`, 'aria-label': `Zone ${i + 1}`,
          onClick: e => { e.stopPropagation(); choose(q[0], q[1]); } }));
      });
  }
  // La taille n'est connue qu'une fois la photo affichée, et change quand on tourne la tablette.
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => fitLabels(frame)).observe(frame);
  return h('figure', { class: 'photo spot' }, frame, h('figcaption', {}, `${p.author.slice(0, 40)} · ${p.license}`));
}

// Quelle partie a été touchée ? La cible gagne si le doigt est dans son rayon.
export function hit(sceneId, x, y, target) {
  const scene = SCENES[sceneId];
  const p = photoFor(scene.img);
  const k = p ? p.height / p.width : 0.75;
  const dist = q => Math.hypot(q[0] - x, (q[1] - y) * k);
  const ranked = Object.entries(scene.points).map(([id, q]) => ({ id, d: dist(q), r: q[2] })).sort((a, b) => a.d / a.r - b.d / b.r);
  if (target && scene.also?.[target]?.some(q => dist(q) <= q[2])) return target;
  const t = target && scene.points[target];
  if (t && dist(t) <= t[2] && (ranked[0].id === target || dist(t) <= t[2] * 0.75)) return target;
  if (t && ranked[0].id === target && ranked[0].d <= t[2] * 1.5) return target;
  if (ranked[0].d <= ranked[0].r * 1.5) return ranked[0].id;
  return Object.entries(scene.also || {}).find(([, list]) => list.some(q => dist(q) <= q[2]))?.[0] ?? null;
}
