// Shared by every story's checks. Each check starts its own app, on a random port, with its own
// folders in the system's temp folder, and drives it over HTTP as a person's browser would.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export const EXAMPLE = 'https://calendar.example.com/robin.ics';
export const EXAMPLE_2 = 'https://calendar.example.com/second.ics';
export const CLIMBS = 'https://climbs.example.org/robin.ics';

// ---- Calendars -------------------------------------------------------------------------------

// entry('20270612T100000', '20270612T110000', { zone: 'Europe/Paris', extra: ['SUMMARY:Dentist'] })
// No zone and no Z means the entry has no time zone. Eight digits means all day.
export function entry(start, end, { zone, extra = [] } = {}) {
  const at = (name, v) => (v.length === 8 ? `${name};VALUE=DATE:${v}` : zone ? `${name};TZID=${zone}:${v}` : `${name}:${v}`);
  return ['BEGIN:VEVENT', `UID:${start}-${end}@test`, at('DTSTART', start), at('DTEND', end), ...extra, 'END:VEVENT'].join('\r\n');
}
export const calendar = (...entries) =>
  ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Test//EN', ...entries, 'END:VCALENDAR', ''].join('\r\n');

// ---- Starting data ---------------------------------------------------------------------------

const PLACES = {
  ogwen: { name: 'Ogwen', zone: 'Europe/London' },
  london: { name: 'London', zone: 'Europe/London' },
  chamonix: { name: 'Chamonix', zone: 'Europe/Paris' },
};

// A departure of one day, given as "09:00 to 13:00", or of several with days.
export function departure(id, date, from, to, more = {}) {
  const mins = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  return { id, guideId: 'robin', tripId: 'walk', date, start: from, minutes: mins(to) - mins(from), days: 1, place: 'ogwen', seats: 6, ...more };
}
export const booking = (departureId, seats = 1, more = {}) =>
  ({ id: `b-${departureId}-${seats}`, departureId, traveller: 'ada', seats, paid: 90 * seats, paidAt: '2027-05-01T09:00:00Z', ...more });
export const hold = (departureId, heldAt, more = {}) =>
  ({ id: `h-${departureId}`, departureId, traveller: 'ada', seats: 1, heldAt, ...more });

export function seed({ now, departures = [], bookings = [], holds = [], checkouts = [], trips = [] }) {
  return {
    now: new Date(now).toISOString(),
    people: [
      { id: 'robin', role: 'guide', name: 'Robin Ashdown', invited: true, zone: 'Europe/London' },
      { id: 'lena', role: 'guide', name: 'Lena Brook', invited: false, zone: 'Europe/London' },
      { id: 'support', role: 'support', name: 'Support agent' },
      { id: 'ada', role: 'traveller', name: 'Ada Finch' },
      { id: 'tom', role: 'traveller', name: 'Tom Reyes' },
      { id: 'sam', role: 'manager', name: 'Sam Rivera' },
    ],
    places: PLACES,
    trips: [{ id: 'walk', guideId: 'robin', name: 'Ridge walk', area: 'Eryri, North Wales', price: 90, seats: 6, days: 1, minutes: 240, place: 'ogwen' }, ...trips],
    departures, bookings, holds, checkouts,
  };
}

// ---- The app ---------------------------------------------------------------------------------

export async function start(t, data, calendars = {}) {
  // Loaded here, not at the top, so that a missing app fails each check by name.
  const { startApp } = await import('./server.mjs');
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'waypoint-'));
  const dataDir = path.join(root, 'data');
  const outsideDir = path.join(root, 'outside');
  const fileFor = (link) => path.join(outsideDir, ...link.replace(/^https?:\/\//, '').split('/'));

  const setCalendar = (link, text) => {
    fs.mkdirSync(path.dirname(fileFor(link)), { recursive: true });
    fs.writeFileSync(fileFor(link), text);
  };
  const breakCalendar = (link) => fs.rmSync(fileFor(link));
  fs.mkdirSync(outsideDir, { recursive: true });
  for (const [link, text] of Object.entries(calendars)) setCalendar(link, text);

  const run = () => startApp({ port: 0, dataDir, outsideDir, seed: data });
  let running = await run();
  t.after(async () => { await running.stop(); fs.rmSync(root, { recursive: true, force: true }); });

  async function ask(method, url, who, form) {
    const res = await fetch(running.url + url, {
      method, redirect: 'manual',
      headers: { cookie: `who=${who}`, ...(form ? { 'content-type': 'application/x-www-form-urlencoded' } : {}) },
      body: form ? new URLSearchParams(form) : undefined,
    });
    return { status: res.status, to: res.headers.get('location'), html: await res.text() };
  }
  // Goes where the app sends you, as a browser does.
  async function follow(first, who) {
    let res = first;
    while (res.to) res = { ...(await ask('GET', res.to.split('#')[0], who)), path: res.to };
    return { ...res, text: words(res.html) };
  }
  const get = async (url, who = 'robin') => follow(await ask('GET', url, who), who);
  const post = async (url, form = {}, who = 'robin') => follow(await ask('POST', url, who, form), who);

  const read = (name) => fs.readFileSync(path.join(dataDir, name), 'utf8');
  const app = {
    get, post, setCalendar, breakCalendar,
    connect: (link, who) => post('/calendars', { link }, who),
    // The clock, in London time.
    clockTo: async (time) => { const r = await post('/clock', { time }); assert.equal(r.status, 200, r.text); },
    stored: () => JSON.parse(read('state.json')),
    // Every file Waypoint keeps, as one text. The outside calendars are not Waypoint's.
    files: () => ({ ...Object.fromEntries(fs.readdirSync(dataDir).map((name) => [name, read(name)])), 'removed.json': fs.readFileSync(`${dataDir}-removed.json`, 'utf8') }),
    allStored: () => Object.values(app.files()).join('\n'),
    // A copy of Waypoint's data folder, and putting it back as the README says: stop, copy, start.
    backUp: () => fs.cpSync(dataDir, path.join(root, 'backup'), { recursive: true }),
    restoreBackup: async () => {
      await running.stop();
      fs.rmSync(dataDir, { recursive: true });
      fs.cpSync(path.join(root, 'backup'), dataDir, { recursive: true });
      running = await run();
    },
    logs: () => read('app.log'),
    // What the guide's own calendar page says of one departure: "Open", "Closed" or "Closed by you".
    stateOf: async (id) => row((await get('/guide')).html, id).state,
    rowOf: async (id) => row((await get('/guide')).html, id),
    // Finds the button with these words on a page and presses it, with whatever its form holds.
    press: async (url, label, { who = 'robin', more = {} } = {}) => {
      const form = formWith((await get(url, who)).html, label);
      return post(form.action, { ...form.fields, ...more }, who);
    },
    // "This is my Waypoint booking", for one busy time, such as '09:00 to 13:00'.
    mark: (hours) => app.press('/clashes', new RegExp(`This is my Waypoint booking.*${hours}`)),
    undo: () => app.press('/guide', 'Undo'),
    // What Sam Rivera reads for one guide: [closes, closes for nothing].
    counts: async (name = 'Robin Ashdown') => countRow((await get('/counts', 'sam')).html, name),
    mails: (kind) => app.stored().mails.filter((m) => m.kind === kind),
  };
  return app;
}

// ---- Reading a page --------------------------------------------------------------------------

export function words(html) {
  return html.replace(/<(style|script|title)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')
    .replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ').replace(/ ([.,])/g, '$1').trim();
}
export function row(html, id) {
  const found = html.match(new RegExp(`<li class="dep[^"]*" id="${id}"[\\s\\S]*?</li>`));
  assert.ok(found, `departure ${id} is on the page`);
  return { html: found[0], text: words(found[0]), state: words(found[0].match(/<span class="state">([\s\S]*?)<\/span>/)[1]) };
}
// The first form whose words hold the label: where it goes, and what it sends.
export function formWith(html, label) {
  const has = (text) => (label instanceof RegExp ? label.test(text) : text.includes(label));
  const form = html.match(/<form[\s\S]*?<\/form>/g)?.find((f) => has(words(f)));
  assert.ok(form, `a button "${label}" is on the page`);
  const attribute = (tag, name) => tag.match(new RegExp(` ${name}="([^"]*)"`))?.[1];
  const sent = [...form.matchAll(/<(?:input|button)[^>]*>/g)].map(([tag]) => tag)
    .filter((tag) => attribute(tag, 'name') && (!tag.includes('type="checkbox"') || / checked/.test(tag)));
  return { action: attribute(form, 'action'), fields: Object.fromEntries(sent.map((tag) => [attribute(tag, 'name'), attribute(tag, 'value') ?? ''])) };
}
// What Enter on a tick box sends, with no JavaScript: a browser presses the form's first submit button. Gives back
// the form's address and that button's name and value. Seen in Chromium, which does not stop at a disabled button.
export function enterOn(html, label) {
  const form = html.match(/<form[\s\S]*?<\/form>/g)?.find((f) => /type="checkbox"/.test(f) && words(f).includes(label));
  assert.ok(form, `a tick box "${label}" is on the page`);
  const pressed = [...form.matchAll(/<button[^>]*>/g)].map(([tag]) => tag).find((tag) => !/type="(button|reset)"/.test(tag) && !/ disabled/.test(tag));
  const [, name, value] = pressed.match(/ name="([^"]*)" value="([^"]*)"/) ?? [];
  return { action: form.match(/ action="([^"]*)"/)[1], button: name ? [[name, value]] : [] };
}
export function countRow(html, name) {
  const found = html.match(new RegExp(`<tr>\\s*<th scope="row">${name}</th>([\\s\\S]*?)</tr>`));
  assert.ok(found, `${name} is in the counts`);
  return [...found[1].matchAll(/<td>(\d+)<\/td>/g)].map((m) => Number(m[1]));
}
export const count = (text, part) => text.split(part).length - 1;
