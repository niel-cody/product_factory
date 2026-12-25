// Dates, clock times and time zones.
// A "wall" time is what a clock on the wall shows: "2027-06-12T09:00:00". It needs a zone to be a real moment.
// A "moment" is a number of milliseconds, the same everywhere on Earth.

const MINUTE = 60_000;
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const clocks = new Map();
function clockFor(zone) {
  if (!clocks.has(zone)) {
    clocks.set(zone, new Intl.DateTimeFormat('en-GB', {
      timeZone: zone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit',
    }));
  }
  return clocks.get(zone);
}

export function isZone(name) {
  try { clockFor(name); return true; } catch { return false; }
}

// What the wall clock in a zone shows at a moment.
export function toWall(moment, zone) {
  const p = Object.fromEntries(clockFor(zone).formatToParts(moment).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}`;
}

const asUtc = (wall) => Date.parse(`${wall}Z`);
const ahead = (moment, zone) => asUtc(toWall(moment, zone)) - Math.floor(moment / 1000) * 1000;

// The moment a wall clock in a zone shows this time. When the clocks go back, the first of the two.
// When they go forward, a time that is skipped is moved on by the hour that was lost.
// The answer never changes, and each read asks for the same few many times, so answers are kept.
const moments = new Map();
export function toMoment(wall, zone) {
  const key = `${wall} ${zone}`;
  if (!moments.has(key)) moments.set(key, workOutMoment(wall, zone));
  return moments.get(key);
}
function workOutMoment(wall, zone) {
  const guess = asUtc(wall);
  const before = ahead(guess - 24 * 60 * MINUTE, zone);
  const after = ahead(guess + 24 * 60 * MINUTE, zone);
  for (const offset of [before, after]) {
    if (ahead(guess - offset, zone) === offset) return guess - offset;
  }
  return guess - before;
}

export const addMinutes = (wall, n) => new Date(asUtc(wall) + n * MINUTE).toISOString().slice(0, 19);
export const addDays = (date, n) => new Date(Date.parse(`${date}T00:00:00Z`) + n * 24 * 60 * MINUTE).toISOString().slice(0, 10);
export const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(`${s}T00:00:00Z`)) && addDays(s, 0) === s;
export const isTime = (s) => /^([01]\d|2[0-3]):[0-5]\d$/.test(s);

// ---- Words -----------------------------------------------------------------------------------

export const dayName = (date) => DAYS[new Date(`${date}T00:00:00Z`).getUTCDay()];
export const dayNumber = (date) => Number(date.slice(8, 10));
export const monthName = (date) => MONTHS[Number(date.slice(5, 7)) - 1];
// "Sat 15 May"
export const dayLabel = (date) => `${dayName(date)} ${dayNumber(date)} ${monthName(date)}`;
// "Wed 12 May, 18:35"
export function stamp(moment, zone) {
  const wall = toWall(new Date(moment).getTime(), zone);
  return `${dayLabel(wall.slice(0, 10))}, ${wall.slice(11, 16)}`;
}
export const timeOnly = (moment, zone) => toWall(new Date(moment).getTime(), zone).slice(11, 16);
