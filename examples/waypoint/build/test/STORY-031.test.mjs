// STORY-031: remove a calendar after seeing what reopens.
// Expected values come from tests/STORY-031-basis.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import { start, seed, departure, booking, calendar, entry, formWith, enterOn, count, EXAMPLE, EXAMPLE_2, CLIMBS } from '../checks-helper.mjs';

const LONDON = { zone: 'Europe/London' };
const at = (time, day = '13') => `2027-05-${day}T${time}`;
const over = (day, from = '0900', to = '1300') => entry(`202705${day}T${from}00`, `202705${day}T${to}00`, LONDON);
const DAYS = ['15', '20', '22', '24', '25', '31'];
const A = ['15', '22', '25', '31'].map((day) => over(day));

// In May 2027: A alone closes 15, 22 and 25. A and B close 31. The guide closed 20 by hand. 24 is open.
async function theStart(t) {
  const app = await start(t, seed({ now: `${at('08:30')}+01:00`, departures: DAYS.map((day) => departure(`may-${day}`, `2027-05-${day}`, '09:00', '13:00')) }), {
    [EXAMPLE]: calendar(...A), [CLIMBS]: calendar(over('31')),
  });
  await app.post('/departures/may-20/close');
  await app.connect(EXAMPLE);
  await app.connect(CLIMBS);
  assert.deepEqual(await openDays(app), ['24']);
  return app;
}
async function openDays(app) {
  const { departures } = app.stored();
  const out = [];
  for (const d of departures) if (await app.stateOf(d.id) === 'Open') out.push(d.id.slice(-2));
  return out;
}
const connected = (app) => app.stored().calendars.map((c) => c.site);
const removePage = (app, i = 0) => `/calendars/${app.stored().calendars[i].id}/remove`;
// The dates in the list of what goes back on sale, and in the list of what stays closed.
const reopening = (page) => [...page.html.matchAll(/<li class="dep pick" id="may-(\d+)"/g)].map((m) => m[1]);
const staying = (page) => [...(page.html.split('<h2>These stay closed</h2>')[1]?.split('</ul>')[0] ?? '').matchAll(/<li>\w+ (\d+) May/g)].map((m) => m[1]);

// Presses a button on a page already on screen, with some dates ticked, as a browser would send it.
function pressOn(app, page, label, ticked = []) {
  const { action, fields } = formWith(page.html, label);
  const seen = [...page.html.matchAll(/name="seen" value="([^"]*)"/g)].map((m) => ['seen', m[1]]);
  return app.post(action, [...['do', 'another'].filter((n) => fields[n]).map((n) => [n, fields[n]]), ...seen, ...ticked.map((day) => ['close', `may-${day}`])]);
}
const remove = (app, page, ticked) => pressOn(app, page, 'Remove calendar', ticked);

test('STORY-031 S01: the list holds what only this calendar closed', async (t) => {
  const app = await theStart(t);
  assert.deepEqual(reopening(await app.get(removePage(app))), ['15', '22', '25']);
});

test('STORY-031 S02: a second list holds what stays closed', async (t) => {
  const app = await theStart(t);
  const page = await app.get(removePage(app));
  assert.deepEqual(staying(page), ['20', '31']);
  assert.ok(page.text.includes('Thu 20 May, Ridge walk: closed by you'), page.text);
  assert.ok(page.text.includes('Mon 31 May, Ridge walk: climbs.example.org is busy 09:00 to 13:00'), page.text);
});

test('STORY-031 S03: with one ticked to close by hand, the other two open at once', async (t) => {
  const app = await theStart(t);
  const page = await remove(app, await app.get(removePage(app)), ['15']);
  assert.deepEqual(await openDays(app), ['22', '24', '25']);
  assert.equal(await app.stateOf('may-15'), 'Closed by you');
  assert.ok(page.text.includes('calendar.example.com removed. 2 departures are back on sale. You closed Sat 15 May by hand.'), page.text);
});

test('STORY-031 S04: the guide keeps the calendar, and nothing changes', async (t) => {
  const app = await theStart(t);
  const page = await app.get(removePage(app));
  await app.get(page.html.match(/href="([^"]*)">Keep calendar</)[1]);
  assert.deepEqual(await openDays(app), ['24']);
  assert.equal(connected(app).length, 2);
});

// A holds 5 busy times, one marked. B holds 4.
async function fiveAndFour(t) {
  const app = await start(t, seed({ now: `${at('08:30')}+01:00`, departures: [departure('may-15', '2027-05-15', '09:00', '13:00')], bookings: [booking('may-15')] }), {
    [EXAMPLE]: calendar(...A, over('28')), [CLIMBS]: calendar(...['17', '18', '19', '21'].map((day) => over(day))),
  });
  await app.connect(EXAMPLE);
  await app.connect(CLIMBS);
  await app.mark('09:00 to 13:00');
  assert.equal(held(app), 9);
  assert.ok(app.allStored().includes(EXAMPLE), 'the link is there to be found');
  assert.ok(app.allStored().includes('"marks"'), 'and so is the mark');
  return app;
}
const held = (app) => app.stored().calendars.reduce((n, c) => n + c.busy.length, 0);

test('STORY-031 S05: 5 of the 9 busy times go with the calendar', async (t) => {
  const app = await fiveAndFour(t);
  await remove(app, await app.get(removePage(app)));
  assert.equal(held(app), 4);
});

test('STORY-031 S06: no link and no mark is left, in the data or the logs', async (t) => {
  const app = await fiveAndFour(t);
  await remove(app, await app.get(removePage(app)));
  assert.equal(count(app.allStored(), 'robin.ics'), 1, "B's own link, climbs.example.org/robin.ics");
  assert.equal(count(app.allStored(), EXAMPLE), 0);
  assert.equal(count(app.allStored(), '"marks"'), 0);
  assert.equal(count(app.logs(), 'robin.ics'), 0);
});

test('STORY-031 S07: a read closes another date while the list is open, so the guide is shown it first', async (t) => {
  const app = await theStart(t);
  const page = await app.get(removePage(app));
  app.setCalendar(EXAMPLE, calendar(...A, over('24')));
  await app.clockTo(at('09:00'));
  const again = await remove(app, page, ['15']);
  assert.equal(await app.stateOf('may-24'), 'Closed');
  assert.equal(connected(app).length, 2);
  assert.deepEqual(reopening(again), ['15', '22', '24', '25']);
  assert.match(again.html, /value="may-15" checked/, 'what the guide ticked is still ticked');
  await remove(app, again, ['15', '24']);
  assert.deepEqual(await openDays(app), ['22', '25']);
});

const WARNING = 'If you add a second guide, calendar sync stops and these departures go back on sale:';
test('STORY-031 S08: before adding a second guide, the warning lists every date', async (t) => {
  const app = await theStart(t);
  const page = await app.get('/second-guide');
  assert.ok(page.text.includes(WARNING), page.text);
  assert.ok(page.text.indexOf('Close any you cannot run, or go back.') > page.text.indexOf('Mon 31'), page.text);
  assert.deepEqual(reopening(page), ['15', '22', '25', '31']);
});

const guides = (app) => app.stored().people.filter((p) => p.id === 'robin' || p.account === 'robin').length;
async function afterS09(t) {
  const app = await theStart(t);
  await pressOn(app, await app.get('/second-guide'), 'Stop sync and add the guide');
  assert.equal(connected(app).length, 0);
  assert.equal(guides(app), 1, 'the calendars go first');
  await app.post('/second-guide', { name: 'Jo Marsh' });
  assert.equal(guides(app), 2);
  assert.equal(connected(app).length, 0);
  assert.deepEqual(await openDays(app), ['15', '22', '24', '25', '31']);
  assert.equal(await app.stateOf('may-20'), 'Closed by you');
  return app;
}
test('STORY-031 S09: the calendars go, then the guide is added, and what they closed is open', async (t) => {
  await afterS09(t);
});

test('STORY-031 S10: the guide goes back, and both calendars stay', async (t) => {
  const app = await theStart(t);
  const page = await app.get('/second-guide');
  await app.get(page.html.match(/href="([^"]*)">Go back and keep sync</)[1]);
  assert.equal(connected(app).length, 2);
  assert.equal(guides(app), 1);
  // Nor can the guide be added another way while a calendar is connected.
  await app.post('/second-guide', { name: 'Jo Marsh' });
  assert.equal(guides(app), 1);
  assert.equal(connected(app).length, 2);
});

test('STORY-031 S11: with two guides on the account, neither can connect a calendar', async (t) => {
  const app = await afterS09(t);
  const second = app.stored().people.find((p) => p.account === 'robin').id;
  for (const who of ['robin', second]) {
    const page = await app.get('/guide', who);
    assert.equal(page.status, 200);
    assert.equal(count(page.text, 'Connect a calendar'), 0);
    await app.connect(EXAMPLE, who);
    assert.equal(connected(app).length, 0);
  }
});

test('STORY-031 S13: busy times go when they end, though the calendar cannot be read', async (t) => {
  const app = await start(t, seed({ now: `${at('08:30')}+01:00` }), { [EXAMPLE]: calendar(over('14'), over('15'), ...['22', '25', '28'].map((day) => over(day))) });
  await app.connect(EXAMPLE);
  assert.equal(held(app), 5);
  app.breakCalendar(EXAMPLE);
  await app.clockTo(at('08:30', '16'));
  assert.equal(app.stored().calendars[0].lastTry.worked, false);
  assert.equal(held(app), 3);
});

test('STORY-031 S14: a marked busy time goes as it ends, with its mark', async (t) => {
  const app = await start(t, seed({ now: `${at('08:35')}+01:00`, departures: [departure('may-15', '2027-05-15', '09:00', '18:00')], bookings: [booking('may-15')] }), { [EXAMPLE]: calendar(over('15', '0900', '1400')) });
  await app.connect(EXAMPLE);
  await app.mark('09:00 to 14:00');
  const marks = () => app.stored().calendars[0].busy.flatMap((b) => b.marks ?? []).length;
  await app.clockTo(at('13:59', '15'));
  assert.deepEqual([held(app), marks()], [1, 1]);
  await app.clockTo(at('14:00', '15'));
  assert.deepEqual([held(app), marks()], [0, 0]);
  assert.equal(count(app.allStored(), '"marks"'), 0);
});

test('STORY-031 S15: support can neither remove a calendar nor connect one', async (t) => {
  const app = await start(t, seed({ now: `${at('08:30')}+01:00` }), { [EXAMPLE]: calendar(over('15')), [EXAMPLE_2]: calendar() });
  await app.connect(EXAMPLE);
  const refused = 'Only the guide can connect or remove this calendar.';
  const only = app.stored().calendars[0].id;
  // The other guide, a traveller and the product manager are refused in the same words.
  for (const who of ['support', 'lena', 'ada', 'sam']) {
    for (const page of [await app.get(`/calendars/${only}/remove`, who), await app.post(`/calendars/${only}/remove`, { seen: '' }, who)]) {
      assert.ok(page.text.includes(refused), `${who}: ${page.text}`);
      assert.deepEqual(app.stored().calendars.map((c) => c.id), [only]);
    }
  }
  assert.ok((await app.connect(EXAMPLE_2, 'support')).text.includes(refused));
  assert.deepEqual(app.stored().calendars.map((c) => c.id), [only]);
});

test('STORY-031 S16: a backup from before the removal is restored, and the link does not come back', async (t) => {
  const app = await fiveAndFour(t);
  app.backUp();
  await remove(app, await app.get(removePage(app)));
  await app.restoreBackup();
  assert.equal(count(app.allStored(), EXAMPLE), 0);
  assert.equal(count(app.allStored(), '"marks"'), 0);
  assert.deepEqual(connected(app), ['climbs.example.org']);
  assert.equal(await app.stateOf('may-15'), 'Open');
});

// ---- Beyond the scenarios ----------------------------------------------------------------------

test('STORY-031 a date the other calendar is busy on, but has not closed yet, stays closed', async (t) => {
  // May 24 is closed by A, then moved to where B is busy. B has not looked at it since.
  const app = await start(t, seed({ now: `${at('08:30')}+01:00`, departures: [departure('may-24', '2027-05-24', '09:00', '13:00')] }), {
    [EXAMPLE]: calendar(over('24')), [CLIMBS]: calendar(over('24', '1500', '1600')),
  });
  await app.connect(EXAMPLE);
  await app.connect(CLIMBS);
  await app.post('/departures/may-24/edit', { date: '2027-05-24', start: '12:00', days: '1', hours: '4', place: 'ogwen' });
  const page = await app.get(removePage(app));
  assert.deepEqual([reopening(page), staying(page)], [[], ['24']]);
  await remove(app, page);
  assert.equal(await app.stateOf('may-24'), 'Closed');
});

test('STORY-031 a calendar with nothing in it is removed on the way to pasting another link', async (t) => {
  const app = await start(t, seed({ now: `${at('08:30')}+01:00`, departures: [departure('may-24', '2027-05-24', '09:00', '13:00')] }), { [EXAMPLE]: calendar() });
  const empty = await app.connect(EXAMPLE);
  const page = await pressOn(app, empty, 'Remove it and paste another link');
  assert.equal(connected(app).length, 0);
  assert.equal(page.path, '/calendars/connect');

  // If it has closed something since, the guide sees the list first, and is not told that it changed.
  const again = await app.connect(EXAMPLE);
  app.setCalendar(EXAMPLE, calendar(over('24')));
  await app.clockTo(at('09:00'));
  const list = await pressOn(app, again, 'Remove it and paste another link');
  assert.equal(connected(app).length, 1);
  assert.deepEqual(reopening(list), ['24']);
  assert.ok(!list.text.includes('This list has changed'), list.text);
});

// ---- Rows added for the bugs, 2027-05-09 ---------------------------------------------------------

test('STORY-031 S17: a departure on the open list is moved, so the guide is shown the list again', async (t) => {
  const app = await theStart(t);
  const page = await app.get(removePage(app));
  await app.post('/departures/may-15/edit', { date: '2027-06-05', start: '09:00', days: '1', hours: '4', place: 'ogwen' });
  const again = await remove(app, page);
  assert.equal(connected(app).length, 2);
  assert.ok(again.text.includes('Close Sat 5 June by hand'), again.text);
  assert.equal(count(again.text, 'Sat 15 May'), 0);
  await remove(app, again);
  assert.equal(connected(app).length, 1);
});

for (const [n, what, pageOf] of [['S18', 'the removal list', removePage], ['S19', 'the second guide warning', () => '/second-guide']]) {
  test(`STORY-031 ${n}: Enter on a tick box in ${what} removes nothing`, async (t) => {
    const app = await theStart(t);
    const { html } = await app.get(pageOf(app));
    const { action, button } = enterOn(html, 'Close Sat 15 May by hand');
    const sent = [...html.matchAll(/name="(seen|list)" value="([^"]*)"/g)].map((m) => [m[1], m[2]]);
    const page = await app.post(action, [...button, ...sent, ['close', 'may-15']]);
    assert.equal(connected(app).length, 2);
    assert.match(page.html, /value="may-15" checked/, 'the list is shown again, ticks and all');
    assert.ok(!page.text.includes('This list has changed'));
  });
}

// ---- A test the coverage review asked for: tests/STORY-026-coverage.md -----------------------------

test('STORY-031 T04: a time with no zone goes when it ends, and one already over is never kept', async (t) => {
  const app = await start(t, seed({ now: `${at('08:30', '15')}+01:00` }), { [EXAMPLE]: calendar(entry('20270515T090000', '20270515T100000'), entry('20270515T070000', '20270515T080000')) });
  await app.connect(EXAMPLE);
  assert.deepEqual(app.stored().calendars[0].busy.map((b) => b.start), ['2027-05-15T09:00:00']);
  app.breakCalendar(EXAMPLE);
  await app.clockTo(at('09:59', '15'));
  assert.equal(held(app), 1);
  await app.clockTo(at('10:00', '15'));
  assert.equal(held(app), 0);
});
