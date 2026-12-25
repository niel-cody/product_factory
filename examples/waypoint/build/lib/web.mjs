// Small parts both servers use.
import fs from 'node:fs';

const TYPES = { '/style.css': 'text/css; charset=utf-8', '/wait.js': 'text/javascript; charset=utf-8' };
export const publicFile = (name) => TYPES[name] && { type: TYPES[name], text: fs.readFileSync(new URL(`../public${name}`, import.meta.url)) };

const MOST = 2_000_000;
export async function readForm(req) {
  const parts = [];
  let size = 0;
  for await (const part of req) {
    size += part.length;
    if (size > MOST) throw new Error('form too large');
    parts.push(part);
  }
  return new URLSearchParams(Buffer.concat(parts).toString('utf8'));
}
