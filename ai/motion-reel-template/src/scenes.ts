// Each scene is a function of time: give it a second, it draws that moment.
import { config } from './config';
import { Ctx, easeInOut, easeOut, fill, H, mix, overshoot, prog, TAU, W, word } from './kit';

const { ink, paper, main, second, third } = config.colors;

/** 1. Three words punch in, letter by letter. */
const words = (c: Ctx, t: number) => {
  fill(c, main);
  const [a, b, d] = config.words;
  const push = easeOut(prog(t, 0.5, 0.75)); // the first word makes room for the second
  word(c, a, 90, 120, mix(1740, 1180, push), 380, ink, (i) => easeOut(prog(t, 0.05 + i * 0.05, 0.4 + i * 0.05)));
  word(c, b, mix(1980, 1330, push), 120, 500, 380, paper);
  word(c, d, 90, 570, 1740, 390, ink, (i) => easeOut(prog(t, 0.85 + i * 0.05, 1.2 + i * 0.05)));
  const wipe = easeInOut(prog(t, 1.65, 2));
  c.fillStyle = second;
  c.beginPath();
  c.arc(W / 2, H / 2, wipe * 1110, 0, TAU);
  c.fill();
};

/** 2. A shape is one radius for every angle, so any shape can melt into any other. */
const polygon = (sides: number) => (angle: number) => {
  const step = TAU / sides;
  return Math.cos(step / 2) / Math.cos((((angle % step) + step) % step) - step / 2);
};
const flower = (angle: number) => 0.72 + 0.28 * Math.cos(5 * angle);
const shapes = [() => 0.85, polygon(4), flower, polygon(3), polygon(6)];
const MORPH = 0.45;
const tiles = (c: Ctx, t: number) => {
  fill(c, second);
  for (let col = 0; col < 6; col++) for (let row = 0; row < 3; row++) {
    const x = 160 + col * 320;
    const y = 180 + row * 360;
    const late = Math.hypot(col - 2.5, row - 1) * 0.07; // the change travels out from the middle
    const local = Math.max(0, t - 0.1 - late);
    const n = Math.floor(local / MORPH);
    const k = easeInOut(prog(local - n * MORPH, 0, 0.28));
    const from = shapes[(n + col + row) % shapes.length];
    const to = shapes[(n + 1 + col + row) % shapes.length];
    const size = 140 * overshoot(prog(t, late, late + 0.35));
    const turn = (n + k) * (TAU / 8);
    c.fillStyle = [paper, main, third][(col + row * 2) % 3];
    c.beginPath();
    for (let i = 0; i < 180; i++) {
      const angle = (i / 180) * TAU;
      const r = mix(from(angle), to(angle), k) * size;
      c.lineTo(x + Math.cos(angle + turn) * r, y + Math.sin(angle + turn) * r);
    }
    c.fill();
  }
};

/** 3. Bars jump like a sound meter. The word changes colour wherever a bar covers it. */
const bars = (c: Ctx, t: number) => {
  fill(c, paper);
  const count = 12;
  const w = W / count;
  word(c, config.shout, 90, 300, 1740, 480, third);
  const full = easeInOut(prog(t, 1.45, 1.8)); // at the end every bar fills the screen
  c.beginPath();
  for (let i = 0; i < count; i++) {
    const jump = 0.45 + 0.28 * Math.sin(t * 9 + i * 1.3) + 0.14 * Math.sin(t * 15 + i * 2.1);
    const h = H * mix(jump * easeOut(prog(t, i * 0.02, 0.3 + i * 0.02)), 1, full);
    c.rect(i * w, H - h, w + 1, h);
  }
  c.clip();
  fill(c, ink);
  word(c, config.shout, 90, 300, 1740, 480, main);
};

/** 4. Closing card. */
const card = (c: Ctx, t: number) => {
  fill(c, ink);
  const [a, b] = config.title;
  word(c, a, 90, 120, 1740, 330, paper, (i) => easeOut(prog(t, 0.1 + i * 0.05, 0.5 + i * 0.05)));
  word(c, b, 90, 500, 1740, 330, main, (i) => easeOut(prog(t, 0.3 + i * 0.05, 0.7 + i * 0.05)));
  c.fillStyle = third;
  c.fillRect(90, 890, 1740 * easeInOut(prog(t, 0.6, 1.1)), 8);
  c.fillStyle = paper;
  c.font = '400 52px "Archivo Black"';
  c.fillText(config.handle.slice(0, Math.round(prog(t, 0.9, 1.4) * config.handle.length)), 90, 985);
};

export const scenes = [
  { seconds: 2, draw: words },
  { seconds: 2, draw: tiles },
  { seconds: 1.8, draw: bars },
  { seconds: 2.2, draw: card },
];
