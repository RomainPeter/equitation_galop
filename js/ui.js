// Petit utilitaire DOM et icônes au trait.
export function h(tag, props = {}, ...children) {
  const el = tag === 'svg' || props.svg ? document.createElementNS('http://www.w3.org/2000/svg', tag) : document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === null || v === undefined || v === false || k === 'svg') continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'class') el.setAttribute('class', v);
    else if (k === 'markup') el.innerHTML = v; // uniquement pour du SVG écrit dans le code
    else if (k === 'value') el.value = v;
    else if (k === 'checked') el.checked = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat(3)) {
    if (c === null || c === undefined || c === false) continue;
    el.append(c.nodeType ? c : document.createTextNode(String(c)));
  }
  return el;
}

const P = {
  home: 'M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10',
  back: 'M15 4 7 12l8 8',
  next: 'm9 4 8 8-8 8',
  sound: 'M11 5 6 9H3v6h3l5 4zM15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12',
  parent: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M17 11a2.5 2.5 0 1 0 0-5M16 14c3 0 5 2.2 5 5',
  star: 'm12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z',
  check: 'm4 12 5 5L20 6',
  cross: 'M6 6l12 12M18 6 6 18',
  play: 'M7 4v16l13-8z',
  search: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM16 16l5 5',
  book: 'M12 6C9 3.5 5 3.5 2 5v14c3-1.5 7-1.5 10 1 3-2.5 7-2.5 10-1V5c-3-1.5-7-1.5-10 1Zm0 0v14',
  game: 'M7 8h10a5 5 0 0 1 4.8 6.4l-.6 2.1a2.6 2.6 0 0 1-4.5 1L15 15H9l-1.7 2.5a2.6 2.6 0 0 1-4.5-1l-.6-2.1A5 5 0 0 1 7 8Zm0 3v3m-1.5-1.5h3M16 11.5h.01M18 13.5h.01',
  medal: 'M12 21a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM8.5 10 5 3h5l2 4 2-4h5l-3.5 7',
  flag: 'M5 21V4h11l-1.5 4L16 12H5',
  sun: 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
  horse: 'M5 21c0-6 2-9 6-11l1-6 3 3 5 5-2 3-4-1c-1 2-1 5 0 7',
  coat: 'M12 3c4 5 7 8 7 12a7 7 0 0 1-14 0c0-4 3-7 7-12Z',
  steps: 'M4 20h4v-4h4v-4h4V8h4',
  heart: 'M12 20C5 15 3 11 3 8a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 3-2 7-9 12Z',
  halter: 'M7 4c-2 6 0 12 5 16 5-4 7-10 5-16M7 9h10M8 14h8',
  saddle: 'M3 9c3 1 5 1 7-1 3 2 7 1 11-2 0 4-2 7-5 8l-1 6h-4v-5c-4 0-7-2-8-6Z',
  bridle: 'M8 3v14m8-14v14M8 8h8M5 17h14M12 17v4',
  hands: 'M7 13V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v7l2-3a1.6 1.6 0 0 1 2.6 1.9L17 18c-1.3 2-3 3-5.5 3S7 19 7 17z',
  shield: 'M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z',
  helmet: 'M4 15a8 8 0 0 1 16 0v1H4zm0 1 1 4h4M12 7v5',
  brush: 'M4 14h16v3H4zm2 3v3m3-3v3m3-3v3m3-3v3m3-3v3M7 14c0-6 10-6 10 0',
  house: 'M4 21V9l8-6 8 6v12M9 21v-7h6v7',
  mouth: 'M3 12c3-4 6-5 9-3 3-2 6-1 9 3-4 6-14 6-18 0Zm0 0h18',
  drop: 'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11Z',
  food: 'M5 21c0-7 2-12 7-16M9 21c0-6 3-10 9-12M12 21c1-4 3-6 7-7',
  herd: 'M3 19v-5l3-4 2 3h3l2 6M13 19v-6l3-5 2 3h3v3',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  arena: 'M4 3h16v18H4zM4 12h16M12 3v18',
  legs: 'M8 3v7l-2 5 2 6M16 3v7l2 5-2 6',
  turn: 'M5 20v-7a7 7 0 0 1 14 0v3m-4-3 4 4 4-4',
  gallop: 'M3 17c3-6 6-9 10-9l3-4 5 5-3 2-3-1c-1 2 0 5 2 8M9 13l-2 7',
  rider: 'M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM10 9l4 1-1 5 3 2-1 5M4 15c4-2 11-2 16 0',
  jump: 'M3 20h18M7 20v-6h10v6M3 12c4-9 13-9 18-2',
  straw: 'M3 20c4-10 8-13 18-16M6 20c3-7 8-10 15-10M10 20c2-4 6-6 11-5',
  hoof: 'M7 3h10l3 14c0 3-4 4-8 4s-8-1-8-4z',
  shoe: 'M6 4c-4 9-1 17 6 17s10-8 6-17M9 6v2m6-2v2m-8 5h1m8 0h1',
  soap: 'M4 10h16v10H4zm5-4a2 2 0 1 0 0-.1M15 6a3 3 0 1 0 0-.1',
  settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0-13 1 3 3 1 3-1 2 3-2 3v2l2 3-2 3-3-1-3 1-1 3h-4l-1-3-3-1-3 1-2-3 2-3v-2L1 9l2-3 3 1 3-1 1-3z',
  refresh: 'M20 11a8 8 0 1 0-2 6m2 3v-4h-4',
  dot: 'M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
};

export function icon(name, cls = '') {
  return h('svg', { svg: true, class: 'icon ' + cls, viewBox: '0 0 24 24', 'aria-hidden': 'true', markup: `<path d="${P[name] || P.dot}"/>` });
}

export function starsRow(n, max = 3) {
  return h('span', { class: 'stars', role: 'img', 'aria-label': `${n} étoile${n > 1 ? 's' : ''} sur ${max}` },
    Array.from({ length: max }, (_, i) => icon('star', i < n ? 'on' : 'off')));
}

export function btn(label, onClick, cls = '', ic = null) {
  return h('button', { type: 'button', class: 'btn ' + cls, onClick }, ic && icon(ic), h('span', {}, label));
}

// Boîte de dialogue intégrée (les confirm() natifs sont pénibles sur tablette).
export function ask(message, yes = 'Oui', no = 'Non') {
  return new Promise(resolve => {
    const done = v => { dlg.remove(); resolve(v); };
    const dlg = h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': message },
      h('div', { class: 'modal-box' }, h('p', {}, message),
        h('div', { class: 'row' }, btn(no, () => done(false)), btn(yes, () => done(true), 'primary'))));
    document.body.append(dlg);
    dlg.querySelector('button').focus();
  });
}
