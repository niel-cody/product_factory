// Waypoint's own data, in plain files, so that anyone can search them:
//   state.json  people, trips, departures, bookings, calendars and their busy times, messages, the pilot's counts
//   links.json  the calendars' links, kept apart because each one is a secret
//   app.log     what the app did. It never holds a link.
// Beside the folder, and so outside any backup of it, a second file lists the calendars that have been removed, by id
// alone. If an old backup is put back, whatever it holds of a removed calendar is deleted again before it is used.
import fs from 'node:fs';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { removeCalendars } from './removal.mjs';

const REMOVED = 'removed';

export function openStore(dir, seed) {
  fs.mkdirSync(dir, { recursive: true });
  const file = (name) => (name === REMOVED ? `${dir}-removed.json` : path.join(dir, name));
  const load = (name, otherwise) => (fs.existsSync(file(name)) ? JSON.parse(fs.readFileSync(file(name), 'utf8')) : otherwise);
  // Written beside the old file, then swapped in, so a crash never leaves half a file.
  const write = (name, value, mode = 0o644) => {
    fs.writeFileSync(file(`${name}.new`), JSON.stringify(value, null, 1), { mode });
    fs.renameSync(file(`${name}.new`), file(name));
  };

  const store = {
    state: null,
    links: null,
    removed: null,
    load() {
      store.state = load('state.json', null) ?? fresh(seed);
      store.links = load('links.json', {});
      store.removed = load(REMOVED, []);
      for (const id of store.removed) delete store.links[id];
      for (const c of store.state.calendars.filter((x) => store.removed.includes(x.id))) {
        removeCalendars(store.state, store.links, c.guideId, [c.id]);
        store.log(`${c.id} was in a backup, and is removed again`);
      }
    },
    save() {
      write(REMOVED, store.removed);
      write('state.json', store.state);
      write('links.json', store.links, 0o600);
    },
    // No order, and no count kept: a number that goes up says what came before what, long after its time is deleted.
    newId: (kind) => `${kind}-${randomBytes(6).toString('hex')}`,
    log(line) {
      fs.appendFileSync(file('app.log'), `${store.state.now} ${line}\n`);
    },
    // Every line starts with its time, oldest first.
    forgetLogBefore(time) {
      if (!fs.existsSync(file('app.log'))) return;
      const lines = fs.readFileSync(file('app.log'), 'utf8').split('\n').filter(Boolean);
      const kept = lines.filter((line) => Date.parse(line.slice(0, line.indexOf(' '))) >= time);
      if (kept.length < lines.length) fs.writeFileSync(file('app.log'), kept.map((line) => `${line}\n`).join(''));
    },
  };
  store.load();
  store.save();
  return store;
}

// The starting data, with the lists every page expects.
function fresh(seed) {
  const state = structuredClone(seed);
  for (const list of ['trips', 'departures', 'bookings', 'holds', 'checkouts', 'calendars', 'mails']) state[list] ??= [];
  for (const d of state.departures) {
    d.closedByHand ??= false;
    d.closedBy ??= {};
  }
  state.counts ??= {};
  state.closingTimes ??= {};
  return state;
}
