// STORY-027: reopen a departure when the calendar frees.
// Expected values come from tests/STORY-027-basis.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import { start, seed, departure, calendar, entry, count, EXAMPLE, EXAMPLE_2, CLIMBS } from '../checks-helper.mjs';

const LONDON = { zone: 'Europe/London' };
// "The departure": 08:30 to 16:30 on Tuesday 18 May 2027. A calendar that closes it is busy 10:00 to 12:00.
const may18 = departure('d1', '2027-05-18', '08:30', '16:30');
const busy = calendar(entry('20270518T100000', '20270518T120000', LONDON));
const clear = calendar();
const NOON = '2027-05-13T12:05+01:00';

async function closedBy(t, links, dep = may18, text = busy) {
  const app = await start(t, seed({ now: NOON, departures: [dep] }), Object.fromEntries(links.map((l) => [l, text])));
  for (const link of links) await app.connect(link);
  assert.match(await app.stateOf('d1'), /^Closed/);
  return app;
}
const nextRead = (app) => app.clockTo('2027-05-13T12:35');
const reopen = (app, who) => app.post('/departures/d1/reopen', {}, who);
const REFUSED = 'This time is busy in calendar.example.com. Change it there first.';
const OPENS = 'It then opens by itself.';

// A departure closed by a calendar and by hand: closed by hand first, as the page has no Close button once it is closed.
async function closedTwice(t) {
  const app = await start(t, seed({ now: NOON, departures: [may18] }), { [EXAMPLE]: busy });
  await app.post('/departures/d1/close');
  await app.connect(EXAMPLE);
  assert.equal(Object.keys(app.stored().departures[0].closedBy).length, 1, 'closed by the calendar as well');
  return app;
}

test('STORY-027 S01: the busy time goes, and the next read opens the departure', async (t) => {
  const app = await closedBy(t, [EXAMPLE]);
  app.setCalendar(EXAMPLE, clear);
  await nextRead(app);
  assert.equal(await app.stateOf('d1'), 'Open');
});

test('STORY-027 S02: one of two calendars clears, and the departure stays closed', async (t) => {
  const app = await closedBy(t, [EXAMPLE, CLIMBS]);
  app.setCalendar(EXAMPLE, clear);
  await nextRead(app);
  assert.equal(await app.stateOf('d1'), 'Closed');
});

async function afterS03(t) {
  const app = await closedTwice(t);
  app.setCalendar(EXAMPLE, clear);
  await nextRead(app);
  assert.equal(await app.stateOf('d1'), 'Closed by you');
  return app;
}

test('STORY-027 S03: the calendar clears, and the close by hand stays', async (t) => {
  await afterS03(t);
});

test('STORY-027 S04: with the calendar clear, the guide lifts their own close', async (t) => {
  const app = await afterS03(t);
  await reopen(app);
  assert.equal(await app.stateOf('d1'), 'Open');
});

test('STORY-027 S05: pressing Reopen while busy is refused, and names the calendar', async (t) => {
  const app = await closedBy(t, [EXAMPLE]);
  const page = await reopen(app);
  assert.ok(page.text.includes(`${REFUSED} ${OPENS}`), page.text);
  assert.equal(await app.stateOf('d1'), 'Closed');
});

test('STORY-027 S07: two calendars on one site are named by number', async (t) => {
  const app = await closedBy(t, [EXAMPLE, EXAMPLE_2]);
  const page = await reopen(app);
  assert.ok(page.text.includes('This time is busy in calendar.example.com 1 and calendar.example.com 2. Change it there first.'), page.text);
});

async function afterS08(t) {
  const app = await closedTwice(t);
  const page = await reopen(app);
  assert.ok(page.text.includes(REFUSED), page.text);
  assert.equal(count(page.text, OPENS), 0);
  assert.equal(await app.stateOf('d1'), 'Closed by you');
  return app;
}

test('STORY-027 S08: closed by hand too, the refusal does not promise to open', async (t) => {
  await afterS08(t);
});

test('STORY-027 S09: that refused press did not lift the close by hand', async (t) => {
  const app = await afterS08(t);
  app.setCalendar(EXAMPLE, clear);
  await nextRead(app);
  assert.equal(await app.stateOf('d1'), 'Closed by you');
});

test('STORY-027 S10: an earlier start runs into a busy time, so the next read closes it', async (t) => {
  const app = await start(t, seed({ now: NOON, departures: [departure('d1', '2027-05-18', '09:00', '16:00')] }),
    { [EXAMPLE]: calendar(entry('20270518T073000', '20270518T090000', LONDON)) });
  await app.connect(EXAMPLE);
  assert.equal(await app.stateOf('d1'), 'Open');
  await app.post('/departures/d1/edit', { date: '2027-05-18', start: '08:30', days: '1', hours: '7', place: 'ogwen' });
  assert.equal(app.stored().departures[0].start, '08:30');
  assert.equal(await app.stateOf('d1'), 'Open');
  await nextRead(app);
  assert.equal(await app.stateOf('d1'), 'Closed');
});

// Closed only by a calendar busy 09:00 to 13:00, last read at 12:05, then moved to start at 13:00.
async function movedClear(t) {
  const app = await closedBy(t, [EXAMPLE], departure('d1', '2027-05-18', '09:00', '13:00'), calendar(entry('20270518T090000', '20270518T130000', LONDON)));
  await app.post('/departures/d1/edit', { date: '2027-05-18', start: '13:00', days: '1', hours: '4', place: 'ogwen' });
  assert.equal(app.stored().departures[0].start, '13:00');
  return app;
}

test('STORY-027 S11: a start moved clear of the busy time opens at the next read', async (t) => {
  const app = await movedClear(t);
  assert.equal(await app.stateOf('d1'), 'Closed');
  await nextRead(app);
  assert.equal(await app.stateOf('d1'), 'Open');
});

test('STORY-027 S12: before that read, pressing Reopen says when it is checked', async (t) => {
  const app = await movedClear(t);
  await app.clockTo('2027-05-13T12:20');
  const page = await reopen(app);
  assert.ok(page.text.includes('We check it by 12:35.'), page.text);
  assert.equal(count(page.text, 'This time is busy'), 0);
  assert.equal(await app.stateOf('d1'), 'Closed');
});

test('STORY-027 S17: a new meeting point moves the hours to its own time zone', async (t) => {
  const app = await closedBy(t, [EXAMPLE], departure('d1', '2027-06-12', '09:00', '13:00', { place: 'london' }),
    calendar(entry('20270612T120000', '20270612T140000', LONDON)));
  await app.post('/departures/d1/edit', { date: '2027-06-12', start: '09:00', days: '1', hours: '4', place: 'chamonix' });
  assert.equal(app.stored().departures[0].place, 'chamonix');
  await nextRead(app);
  assert.equal(await app.stateOf('d1'), 'Open');
});

test('STORY-027 S13: a departure listed while the calendar cannot be read closes on what Waypoint holds', async (t) => {
  const app = await start(t, seed({ now: NOON }), { [EXAMPLE]: calendar(entry('20270518T090000', '20270518T130000', LONDON)) });
  await app.connect(EXAMPLE);
  app.breakCalendar(EXAMPLE);
  await app.post('/departures', { trip: 'walk', date: '2027-05-18', start: '09:00', days: '1', hours: '4', place: 'ogwen' });
  const [listed] = app.stored().departures;
  assert.equal(await app.stateOf(listed.id), 'Open');
  await nextRead(app);
  assert.equal(app.stored().calendars[0].lastTry.worked, false);
  assert.equal(await app.stateOf(listed.id), 'Closed');
});

test('STORY-027 S14: a support agent who sends the request another way reads the same refusal', async (t) => {
  const app = await closedBy(t, [EXAMPLE]);
  const page = await reopen(app, 'support');
  assert.ok(page.text.includes(`${REFUSED} ${OPENS}`), page.text);
  assert.equal(await app.stateOf('d1'), 'Closed');
});

test('STORY-027 S16: with a calendar connected, the guide calendar says what to do about a phone booking', async (t) => {
  const app = await start(t, seed({ now: NOON, departures: [may18] }), { [EXAMPLE]: clear });
  const line = 'Taken a booking by phone? Close the date here now, and put it in your own calendar too.';
  await app.connect(EXAMPLE);
  assert.ok((await app.get('/guide')).text.includes(line));
});

// ---- Rows added for the bugs, 2027-05-09 ---------------------------------------------------------

const MAY_12 = '2027-05-12T18:30+01:00';
const titleOf = (page) => page.html.match(/<title>([^<]*)<\/title>/)[1];
// The field a refused form marks as wrong: its label, and the words that say why.
function wrongField(page) {
  const marked = [...page.html.matchAll(/<(?:input|select)[^>]*aria-invalid="true"[^>]*>/g)].map(([tag]) => tag);
  assert.equal(marked.length, 1, 'one field is marked');
  const [, id] = marked[0].match(/ id="([^"]*)"/);
  const [, by] = marked[0].match(/ aria-describedby="([^"]*)"/);
  assert.match(marked[0], / autofocus/);
  return { label: page.html.match(new RegExp(`<label for="${id}">([^<]*)`))[1], error: page.html.match(new RegExp(`id="${by}"[^>]*>([^<]*)`))[1] };
}

test('STORY-027 S18: a date that has passed is refused, and the Date field says so', async (t) => {
  const app = await start(t, seed({ now: MAY_12, departures: [may18] }));
  const form = { trip: 'walk', date: '2027-05-01', start: '09:00', days: '1', hours: '4', place: 'ogwen' };
  // The same form changes a departure, so both are tried.
  for (const url of ['/departures', '/departures/d1/edit']) {
    const page = await app.post(url, form);
    const { label, error } = wrongField(page);
    assert.equal(label, 'Date');
    assert.match(error, /date/);
    assert.equal(app.stored().departures.length, 1);
    assert.equal(app.stored().departures[0].date, '2027-05-18');
  }
});

test('STORY-027 each other field that is refused is named too', async (t) => {
  const app = await start(t, seed({ now: MAY_12 }));
  const good = { trip: 'walk', date: '2027-05-20', start: '09:00', days: '1', hours: '4', place: 'ogwen' };
  for (const [change, label] of [
    [{ trip: 'none' }, 'Trip'], [{ date: '' }, 'Date'], [{ start: '' }, 'Start time, at the meeting point'], [{ date: '2027-05-12', start: '18:30' }, 'Start time, at the meeting point'],
    [{ days: '0' }, 'Days'], [{ hours: '30' }, 'Hours each day'], [{ place: 'moon' }, 'Meeting point'],
  ]) assert.equal(wrongField(await app.post('/departures', { ...good, ...change })).label, label, JSON.stringify(change));
  assert.equal(app.stored().departures.length, 0);
});

test('STORY-027 S19: the pages of two departures of one trip have titles that tell them apart', async (t) => {
  const app = await start(t, seed({ now: MAY_12, departures: [departure('d0', '2027-05-15', '08:30', '16:30'), may18] }));
  for (const [id, date] of [['d0', 'Sat 15 May'], ['d1', 'Tue 18 May']]) {
    const page = await app.get(`/departures/${id}`);
    assert.ok(titleOf(page).includes(date), titleOf(page));
    assert.ok(page.html.match(/<h1>([^<]*)/)[1].includes(date), 'the heading has it too');
  }
});

test('STORY-027 T07: an open departure whose new date or length meets a busy time closes at the next read', async (t) => {
  // The calendar is busy 10:00 to 12:00 on 18 May.
  for (const [dep, change] of [
    [departure('d1', '2027-05-19', '09:00', '13:00'), { date: '2027-05-18', start: '09:00', hours: '4' }],
    [departure('d1', '2027-05-18', '08:00', '10:00'), { date: '2027-05-18', start: '08:00', hours: '3' }],
  ]) {
    const app = await start(t, seed({ now: NOON, departures: [dep] }), { [EXAMPLE]: busy });
    await app.connect(EXAMPLE);
    await app.post('/departures/d1/edit', { days: '1', place: 'ogwen', ...change });
    assert.equal(await app.stateOf('d1'), 'Open');
    await nextRead(app);
    assert.equal(await app.stateOf('d1'), 'Closed');
  }
});
