// Le manège vu de dessus (20 × 40 m), ses lettres et les figures.
import { h } from './ui.js';

export const FIGURES = {
  cercle: { name: 'Le cercle', d: 'M295 25 A75 75 0 0 1 295 175 A75 75 0 0 1 295 25' },
  volte: { name: 'La volte', d: 'M90 175 L200 175 A28 28 0 0 0 200 119 A28 28 0 0 0 200 175 L310 175' },
  diagonale: { name: 'La diagonale', d: 'M40 25 L80 25 L320 175 L360 175' },
  doubler: { name: 'Le doubler', d: 'M90 25 L190 25 Q200 25 200 40 L200 160 Q200 175 210 175 L310 175' },
  demivolte: { name: 'La demi-volte', d: 'M60 175 L230 175 A35 35 0 0 0 230 105 L125 175 L60 175' },
  demivolter: { name: 'La demi-volte renversée', d: 'M60 175 L125 175 L230 105 A35 35 0 0 1 230 175 L60 175' },
  serpentine: { name: 'La serpentine', d: 'M40 100 C40 0 150 0 150 100 S260 200 260 100 S370 0 370 100' },
};

const LETTERS = [['A', 14, 104], ['K', 80, 16], ['E', 200, 16], ['H', 320, 16], ['C', 386, 104], ['M', 320, 194], ['B', 200, 194], ['F', 80, 194]];

export function arena(figure, { mini = false, label = null } = {}) {
  const fig = FIGURES[figure];
  const svg = h('svg', { svg: true, class: 'arena' + (mini ? ' mini' : ''), viewBox: '0 0 400 200', role: 'img', 'aria-label': label || 'Tracé dans le manège' });
  svg.innerHTML = `<rect x="28" y="23" width="344" height="154" rx="6" class="sand"/>
    <line x1="200" y1="23" x2="200" y2="177" class="axis"/>
    ${mini ? '' : LETTERS.map(([l, x, y]) => `<text x="${x}" y="${y}" class="letter">${l}</text>`).join('')}
    ${fig ? `<path class="ghost" d="${fig.d}"/><path class="trail" d="${fig.d}"/>` : ''}
    <circle class="pony" r="${mini ? 10 : 8}" cx="-20" cy="-20"/>`;
  return svg;
}

// Fait parcourir la figure au petit poney. Renvoie une fonction d'arrêt.
export function animate(svg, { duration = 3600, onEnd } = {}) {
  const trail = svg.querySelector('.trail');
  const pony = svg.querySelector('.pony');
  if (!trail?.getTotalLength) return () => {};
  const len = trail.getTotalLength();
  trail.style.strokeDasharray = String(len);
  let raf;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start = performance.now();
  const frame = now => {
    const t = still ? 1 : Math.min(1, (now - start) / duration);
    const p = trail.getPointAtLength(len * t);
    pony.setAttribute('cx', p.x);
    pony.setAttribute('cy', p.y);
    trail.style.strokeDashoffset = String(len * (1 - t));
    if (t < 1) raf = requestAnimationFrame(frame);
    else onEnd?.();
  };
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}
