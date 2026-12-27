// Voix (synthèse du navigateur) et sons (Web Audio).
let prefs = { auto: true, rate: 0.9, voice: '', sound: true };
export const setAudioPrefs = p => { prefs = p; };
const synth = () => globalThis.speechSynthesis;
let last = '';
let token = 0;
let timer;

export function frenchVoices() {
  const list = synth()?.getVoices().filter(v => v.lang.toLowerCase().startsWith('fr')) || [];
  const score = v => (/natural|neural|premium|enhanced/i.test(v.name) ? 4 : 0) + (v.lang === 'fr-FR' ? 2 : 0) + (v.localService ? 1 : 0);
  return list.sort((a, b) => score(b) - score(a));
}

export function stopSpeech() {
  token++;
  clearTimeout(timer);
  synth()?.cancel();
}

export function say(text) {
  if (!synth()) return;
  stopSpeech();
  const mine = token;
  const voices = frenchVoices();
  const voice = voices.find(v => v.name === prefs.voice) || voices[0];
  // Phrase par phrase : certaines voix s'interrompent sur les longs textes.
  const parts = String(text).replace(/«|»/g, '').match(/[^.!?…]+[.!?…]*/g) || [];
  timer = setTimeout(() => {
    for (const part of parts) {
      if (mine !== token) return;
      const u = new SpeechSynthesisUtterance(part.trim());
      u.lang = 'fr-FR';
      u.rate = prefs.rate;
      if (voice) u.voice = voice;
      synth().speak(u);
    }
  }, 60);
}

// Annonce d'un écran : parlée seulement si la lecture automatique est activée.
export function guide(text) {
  last = text;
  if (prefs.auto) say(text);
  else stopSpeech();
}
export const replay = () => say(last);

let ctx;
function audio() {
  const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
  if (!AC) return null;
  ctx ||= new AC();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, gain = 0.12, type = 'sine') {
  const a = audio();
  if (!a) return;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, a.currentTime + at);
  g.gain.setValueAtTime(0.0001, a.currentTime + at);
  g.gain.exponentialRampToValueAtTime(gain, a.currentTime + at + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + at + dur);
  o.connect(g).connect(a.destination);
  o.start(a.currentTime + at);
  o.stop(a.currentTime + at + dur + 0.02);
}

export function chime(ok) {
  if (!prefs.sound) return;
  if (ok) { tone(660, 0, 0.18); tone(880, 0.11, 0.25); }
  else { tone(330, 0, 0.22); tone(294, 0.14, 0.28); }
}
export function fanfare() {
  if (!prefs.sound) return;
  [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.3));
}

// Battues : pas 4 temps réguliers, trot 2, galop 3 puis un temps de suspension.
export const GAIT_BEATS = {
  pas: { times: [0, 0.28, 0.56, 0.84], cycle: 1.12 },
  trot: { times: [0, 0.34], cycle: 0.68 },
  galop: { times: [0, 0.19, 0.38], cycle: 0.82 },
};

function clop(at) {
  const a = audio();
  if (!a) return;
  const len = Math.floor(a.sampleRate * 0.07);
  const buf = a.createBuffer(1, len, a.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  const src = a.createBufferSource();
  src.buffer = buf;
  const f = a.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.value = 700;
  f.Q.value = 1.6;
  const g = a.createGain();
  g.gain.value = 0.9;
  src.connect(f).connect(g).connect(a.destination);
  src.start(a.currentTime + at);
}

// Joue l'allure demandée et renvoie la liste des instants (en ms) pour animer.
export function playGait(gait, cycles = 4) {
  stopSpeech();
  const g = GAIT_BEATS[gait];
  const beats = [];
  if (!g) return beats;
  for (let c = 0; c < cycles; c++) g.times.forEach((t, i) => { const at = c * g.cycle + t; clop(at + 0.05); beats.push({ ms: (at + 0.05) * 1000, i }); });
  return beats;
}
