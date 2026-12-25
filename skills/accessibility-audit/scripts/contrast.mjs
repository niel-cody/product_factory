#!/usr/bin/env node
// Measures the contrast ratio between two colours, as WCAG 2.2 defines it. Plain Node, no dependencies.
// Usage: node contrast.mjs <text colour> <background>, as hex: 4c5852 or '#4c5852'.
// An 8-digit text colour (with alpha) is blended over the background first.
// Exits 1 when the pair is under 3:1, 2 when it cannot read a colour.
const parse = (s) => {
  let h = String(s ?? '').replace(/^#/, '');
  if (/^[0-9a-f]{3,4}$/i.test(h)) h = [...h].map((c) => c + c).join('');
  if (!/^([0-9a-f]{6}|[0-9a-f]{8})$/i.test(h)) return null;
  return h.match(/../g).map((x) => parseInt(x, 16));
};
const [text, back] = [parse(process.argv[2]), parse(process.argv[3])];
if (!text || !back) { console.error("Usage: node contrast.mjs <text colour> <background>, as hex: 4c5852 or '#4c5852'"); process.exit(2); }
if (back.length === 4 && back[3] !== 255) { console.error('The background is see-through: give the solid colour that shows behind the text'); process.exit(2); }

const alpha = text.length === 4 ? text[3] / 255 : 1;
const shown = [0, 1, 2].map((i) => text[i] * alpha + back[i] * (1 - alpha));
const light = (rgb) => {
  const [r, g, b] = rgb.map((v) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const [hi, lo] = [light(shown), light(back.slice(0, 3))].sort((a, b) => b - a);
const ratio = (hi + 0.05) / (lo + 0.05);
// Cut, never round up: 4.499 is under 4.5.
const say = (Math.floor(ratio * 100 + 1e-9) / 100).toFixed(2);
const ok = (min) => (ratio >= min ? 'meets it' : 'UNDER');
console.log(`ratio: ${say}:1`);
console.log(`text, 4.5:1: ${ok(4.5)}`);
console.log(`large text, control edges, icons and focus, 3:1: ${ok(3)}`);
process.exit(ratio >= 3 ? 0 : 1);
