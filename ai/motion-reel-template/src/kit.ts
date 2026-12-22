// Small helpers. Time is always in seconds, the canvas is 1920 x 1080.
export type Ctx = CanvasRenderingContext2D;
export const W = 1920;
export const H = 1080;
export const TAU = Math.PI * 2;

/** 0 before `from`, 1 after `to`, a straight line between. */
export const prog = (t: number, from: number, to: number) => Math.min(1, Math.max(0, (t - from) / (to - from)));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;

// Easing: how a move speeds up and slows down.
export const easeOut = (k: number) => 1 - (1 - k) ** 4;
export const easeInOut = (k: number) => (k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2);
/** Goes a little too far, then settles. */
export const overshoot = (k: number) => 1 + 2.5 * (k - 1) ** 3 + 1.5 * (k - 1) ** 2;

export const fill = (c: Ctx, color: string) => {
  c.fillStyle = color;
  c.fillRect(0, 0, W, H);
};

export const FONT = 'Archivo Black';

/** Stretch a word to fill a box exactly. `rise` (0 to 1) says how far up each letter has come. */
export const word = (c: Ctx, text: string, x: number, y: number, w: number, h: number, color: string, rise: (letter: number) => number = () => 1) => {
  c.save();
  c.beginPath();
  c.rect(x - 20, y - 6, w + 40, h + 12);
  c.clip();
  c.font = `400 400px "${FONT}"`;
  c.fontKerning = 'none'; // letters are placed one by one
  c.fillStyle = color;
  const cap = c.measureText('E').actualBoundingBoxAscent;
  const scaleX = w / c.measureText(text).width;
  [...text].forEach((letter, i) => {
    c.save();
    c.translate(x + c.measureText(text.slice(0, i)).width * scaleX, y + h + (1 - rise(i)) * h * 1.2);
    c.scale(scaleX, h / cap);
    c.fillText(letter, 0, 0);
    c.restore();
  });
  c.restore();
};
