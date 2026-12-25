// STORY-029: find the closes a calendar should not have made.
// Expected values come from tests/STORY-029-basis.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import { start, seed, departure, booking, hold, calendar, entry, formWith, words, count, EXAMPLE, CLIMBS } from '../checks-helper.mjs';

const LONDON = { zone: 'Europe/London' };
const TENTATIVE = { ...LONDON, extra: ['STATUS:TENTATIVE'] };
const JUNE_1 = '2027-06-01T08:30+01:00';
const at = (time, day = '01') => `2027-06-${day}T${time}`;

// Departure D: 09:00 to 13:00 on 12 June 2027, one booking. X is the busy time over it.
const D = departure('d1', '2027-06-12', '09:00', '13:00');
const over = (from, to, how = LONDON, date = '20270612') => entry(`${date}T${from}00`, `${date}T${to}00`, how);
const X = over('0900', '1300');
const named = (uid, how = LONDON) => ({ ...how, extra: [...(how.extra ?? []), `UID:${uid}`] });

async function closedByX(t, { x = X, departures = [D], bookings = [booking('d1')], ...more } = {}) {
  const app = await start(t, seed({ now: JUNE_1, departures, bookings, ...more }), { [EXAMPLE]: calendar(x) });
  await app.connect(EXAMPLE);
  assert.equal(await app.stateOf('d1'), 'Closed');
  return app;
}
// X marked, and the 09:00 read has opened D.
async function markedAndOpen(t, x = X) {
  const app = await closedByX(t, { x });
  await app.mark('09:00 to 13:00');
  await app.clockTo(at('09:00'));
  assert.equal(await app.stateOf('d1'), 'Open');
  assert.deepEqual(await app.counts(), [0, 0]);
  return app;
}

test('STORY-029 S01: above the button, on a held seat too, the guide reads what marking does', async (t) => {
  const app = await closedByX(t, { bookings: [], holds: [hold('d1', '2027-06-01T07:00:00Z')] });
  const { html } = await app.get('/clashes');
  const above = words(html.slice(0, html.indexOf('This is my Waypoint booking')));
  assert.ok(html.includes('This is my Waypoint booking'));
  assert.ok(above.includes('Marking puts the departure back on sale.'), above);
});

test('STORY-029 S02: marked, then a try that fails: still closed', async (t) => {
  const app = await closedByX(t);
  await app.mark('09:00 to 13:00');
  assert.equal(await app.stateOf('d1'), 'Closed');
  app.breakCalendar(EXAMPLE);
  await app.clockTo(at('09:00'));
  assert.equal(app.stored().calendars[0].lastTry.worked, false);
  assert.equal(await app.stateOf('d1'), 'Closed');
});

test('STORY-029 S04: a mark frees one departure, and not the other the same time overlaps', async (t) => {
  const app = await closedByX(t, { x: over('0900', '1400'), departures: [D, departure('d2', '2027-06-12', '13:30', '17:30')], bookings: [booking('d1'), booking('d2')] });
  assert.equal(await app.stateOf('d2'), 'Closed');
  await app.mark('Sat 12 June, 09:00 to 14:00');
  assert.deepEqual(app.stored().calendars[0].busy[0].marks, ['d1'], 'marked for D only');
  await app.clockTo(at('09:00'));
  assert.deepEqual([await app.stateOf('d1'), await app.stateOf('d2')], ['Open', 'Closed']);
});

// Changed on 2027-05-09, as approved: the private client's entry comes after the mark, not with it.
test('STORY-029 S05: a private client added at a marked time\'s hours closes the departure', async (t) => {
  const app = await markedAndOpen(t);
  app.setCalendar(EXAMPLE, calendar(X, over('0900', '1300', named('private'))));
  await app.clockTo(at('09:30'));
  assert.equal(await app.stateOf('d1'), 'Closed');
});

test('STORY-029 S06: undone, the busy time counts again at the next read', async (t) => {
  const app = await markedAndOpen(t);
  await app.undo();
  await app.clockTo(at('09:30'));
  assert.equal(await app.stateOf('d1'), 'Closed');
});

test('STORY-029 S07: a marked time that moves counts again, and is offered again', async (t) => {
  const app = await markedAndOpen(t, over('0900', '1300', named('x')));
  app.setCalendar(EXAMPLE, calendar(over('0930', '1330', named('x'))));
  await app.clockTo(at('09:30'));
  assert.equal(await app.stateOf('d1'), 'Closed');
  assert.deepEqual(await app.counts(), [1, 0]);
  assert.equal(count((await app.get('/clashes')).text, 'This is my Waypoint booking'), 1);
  const page = await app.get('/clashes/d1/changed');
  assert.ok(page.text.includes('Is this still your Waypoint booking?') && page.text.includes('This is my Waypoint booking'), page.text);
});

test('STORY-029 S09: only a close held by a tentative time alone was for nothing', async (t) => {
  const days = ['12', '13', '14'];
  const app = await start(t, seed({ now: JUNE_1, departures: days.map((d, i) => departure(`d${i + 1}`, `2027-06-${d}`, '09:00', '13:00')) }), {
    [EXAMPLE]: calendar(over('0900', '1000', TENTATIVE), over('1100', '1200'), over('0900', '1300', TENTATIVE, '20270613'), over('0900', '1300', TENTATIVE, '20270614')),
  });
  await app.connect(EXAMPLE);
  app.setCalendar(EXAMPLE, calendar(over('0900', '1000', TENTATIVE), over('1100', '1200'), over('0900', '1300', LONDON, '20270613'), over('0900', '1300', TENTATIVE, '20270614')));
  await app.clockTo(at('09:00'));
  assert.deepEqual(await app.counts(), [3, 0]);
  app.setCalendar(EXAMPLE, calendar());
  await app.clockTo(at('09:30'));
  assert.deepEqual(await app.counts(), [3, 1]);
});

test('STORY-029 S10: one of two busy times is marked, and the close still counts', async (t) => {
  const app = await start(t, seed({ now: JUNE_1, departures: [D], bookings: [booking('d1')] }), { [EXAMPLE]: calendar(over('0900', '1000'), over('1100', '1200')) });
  assert.deepEqual(await app.counts(), [0, 0]);
  await app.connect(EXAMPLE);
  const page = await app.mark('09:00 to 10:00');
  assert.ok(page.text.includes('Marked: Sat 12 June, 09:00 to 10:00. Your calendar is also busy 11:00 to 12:00, so this departure is still closed.'), page.text);
  assert.deepEqual(await app.counts(), [1, 0]);
});

test('STORY-029 S11: a mark undone and closed again is one close, for nothing once it ends', async (t) => {
  const app = await markedAndOpen(t, over('0900', '1300', TENTATIVE));
  await app.undo();
  await app.clockTo(at('09:30'));
  assert.equal(await app.stateOf('d1'), 'Closed');
  assert.deepEqual(await app.counts(), [1, 0]);
  await app.clockTo(at('13:00', '12'));
  assert.deepEqual(await app.counts(), [1, 1]);
});

// Departures of two hours, three a day from 2 June, each under a busy time of its own. "tentative" of them are only tentative.
function manyCloses(n, tentative) {
  const slots = Array.from({ length: n }, (_, i) => ({ id: `d${i}`, day: String(2 + Math.floor(i / 5)).padStart(2, '0'), hour: 8 + (i % 5) * 2 }));
  const hh = (h) => String(h).padStart(2, '0');
  return {
    departures: slots.map((s) => departure(s.id, `2027-06-${s.day}`, `${hh(s.hour)}:00`, `${hh(s.hour + 2)}:00`)),
    text: calendar(...slots.map((s, i) => over(`${hh(s.hour)}00`, `${hh(s.hour + 2)}00`, i < tentative ? TENTATIVE : LONDON, `202706${s.day}`))),
  };
}
const aboveLine = async (app) => (await app.get('/counts', 'sam')).text.match(/Above one in ten (Yes|No)/)?.[1];

test('STORY-029 S12: 4 for nothing of 40 is not above one in ten', async (t) => {
  const { departures, text } = manyCloses(40, 4);
  const app = await start(t, seed({ now: JUNE_1, departures }), { [EXAMPLE]: text });
  await app.connect(EXAMPLE);
  app.setCalendar(EXAMPLE, calendar());
  await app.clockTo(at('09:00'));
  assert.deepEqual(await app.counts(), [40, 4]);
  assert.equal(await aboveLine(app), 'No');
});

test('STORY-029 S13: 60 of 100 marked leaves 8 for nothing of 40, which is above, once every time has ended', async (t) => {
  const { departures, text } = manyCloses(100, 8);
  const app = await start(t, seed({ now: JUNE_1, departures, bookings: departures.slice(40).map((d) => booking(d.id)) }), { [EXAMPLE]: text });
  await app.connect(EXAMPLE);
  assert.deepEqual(await app.counts(), [100, 0]);
  const forms = (await app.get('/clashes')).html.match(/<form[\s\S]*?<\/form>/g);
  assert.equal(forms.length, 60);
  for (const form of forms) await app.post(form.match(/action="([^"]*)"/)[1], { busy: form.match(/name="busy" value="([^"]*)"/)[1] });
  await app.clockTo(at('18:00', '21'));
  assert.equal(app.stored().calendars[0].busy.length, 0, 'every busy time has ended');
  assert.deepEqual(await app.counts(), [40, 8]);
  assert.equal(await aboveLine(app), 'Yes');
});

test('STORY-029 S14: Sam Rivera sees both counts for each guide, and no date or time', async (t) => {
  const mine = manyCloses(25, 1);
  const hers = manyCloses(15, 3);
  const data = seed({ now: JUNE_1, departures: [...mine.departures, ...hers.departures.map((d) => ({ ...d, id: `l${d.id}`, guideId: 'lena' }))] });
  data.people.find((p) => p.id === 'lena').invited = true;
  const lenas = 'https://calendar.example.com/lena.ics';
  const app = await start(t, data, { [EXAMPLE]: mine.text, [lenas]: hers.text });
  await app.connect(EXAMPLE);
  await app.connect(lenas, 'lena');
  app.setCalendar(EXAMPLE, calendar());
  app.setCalendar(lenas, calendar());
  await app.clockTo(at('09:00'));
  assert.deepEqual([await app.counts('Robin Ashdown'), await app.counts('Lena Brook')], [[25, 1], [15, 3]]);
  // The practice bar, which is not Waypoint, tells the time.
  const page = words((await app.get('/counts', 'sam')).html.replace(/<nav class="practice"[\s\S]*?<\/nav>/, ''));
  assert.doesNotMatch(page, /\d\d:\d\d|\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\b|January|February|March|April|May|June|July|\b20\d\d\b/);
});

// A calendar closed three departures in May, and the guide removes it on 1 June.
async function removedInJune(t) {
  const days = ['14', '20', '27'];
  const app = await start(t, seed({ now: '2027-05-12T18:35+01:00', departures: days.map((day) => departure(`d${day}`, `2027-05-${day}`, '09:00', '13:00')), bookings: days.map((day) => booking(`d${day}`)) }), {
    [EXAMPLE]: calendar(...days.map((day) => over('0900', '1300', LONDON, `202705${day}`))),
  });
  await app.connect(EXAMPLE);
  await app.clockTo(at('10:00'));
  await app.press(`/calendars/${app.stored().calendars[0].id}/remove`, 'Remove calendar');
  assert.equal(app.stored().calendars.length, 0);
  return app;
}
const closingTimes = (app) => Object.values(app.stored().closingTimes).flat();

test('STORY-029 S15: on 29 June, a removed calendar\'s closing times and counts are still held', async (t) => {
  const app = await removedInJune(t);
  await app.clockTo(at('12:00', '29'));
  assert.deepEqual(closingTimes(app), Array(3).fill('2027-05-12T17:35:00.000Z'));
  assert.deepEqual(await app.counts(), [3, 0]);
});

test('STORY-029 S16: on 1 July, none are', async (t) => {
  const app = await removedInJune(t);
  await app.clockTo('2027-07-01T00:00');
  const { counts, departures } = app.stored();
  assert.deepEqual([closingTimes(app).length, Object.keys(counts).length], [0, 0]);
  assert.equal(departures.filter((d) => d.closedAt || d.tally).length, 0);
  assert.equal(count((await app.get('/counts', 'sam')).html, '<td>'), 0);
});

test('STORY-029 S17: three clashes, and one with one busy time is marked: 2 clashes left', async (t) => {
  const may = (id, day) => departure(id, `2027-05-${day}`, '09:00', '14:00');
  const app = await start(t, seed({ now: '2027-05-12T18:35+01:00', departures: [may('d1', '15'), may('d2', '22'), may('d3', '28')], bookings: ['d1', 'd2', 'd3'].map((d) => booking(d)) }), {
    [EXAMPLE]: calendar(...['15', '22', '28'].map((day) => over('0900', '1400', LONDON, `202705${day}`))),
  });
  await app.connect(EXAMPLE);
  assert.match((await app.get('/clashes')).html, /<h1>3 clashes<\/h1>/);
  const page = await app.mark('Fri 28 May, 09:00 to 14:00');
  assert.match(page.html, /<h1>2 clashes left<\/h1>/);
  assert.ok(page.text.includes('Marked: Fri 28 May, 09:00 to 14:00. It goes back on sale by 19:05, when we next read your calendar, if nothing else closes it.'), page.text);
});

test('STORY-029 S18: a marked tentative time that becomes firm at the same hours stays marked', async (t) => {
  const app = await markedAndOpen(t, over('0900', '1300', TENTATIVE));
  app.setCalendar(EXAMPLE, calendar(X));
  await app.clockTo(at('09:30'));
  assert.equal(app.stored().calendars[0].busy[0].tentative, false);
  assert.equal(await app.stateOf('d1'), 'Open');
});

// ---- Beyond the scenarios: which entry a mark belongs to, and who may mark ----------------------

// Changed on 2027-05-09: Waypoint no longer tells one entry from another, so whichever goes, the mark goes too.
test('STORY-029 two entries at the same hours, one marked: if either goes, neither is taken as marked', async (t) => {
  for (const goes of ['private', 'copy']) {
    const copy = over('0900', '1300', named('copy'));
    const other = over('0900', '1300', named('private'));
    const app = await closedByX(t, { x: `${copy}\r\n${other}` });
    await app.mark('09:00 to 13:00');
    app.setCalendar(EXAMPLE, calendar(goes === 'private' ? copy : other));
    await app.clockTo(at('09:00'));
    assert.equal(await app.stateOf('d1'), 'Closed', `${goes} goes`);
    assert.equal(count((await app.get('/clashes')).text, 'You marked'), 0, 'nor is the guide told it was');
  }
});

test('STORY-029 entries with no id of their own: if one of two goes, neither is taken as marked', async (t) => {
  const bare = X.replace(/UID:.*\r\n/, '');
  const app = await closedByX(t, { x: `${bare}\r\n${bare}` });
  await app.mark('09:00 to 13:00');
  app.setCalendar(EXAMPLE, calendar(bare));
  await app.clockTo(at('09:00'));
  assert.equal(await app.stateOf('d1'), 'Closed');
});

test('STORY-029 only the guide, and only on a clash, can mark', async (t) => {
  const app = await closedByX(t, { bookings: [] });
  const busy = app.stored().calendars[0].busy[0].id;
  for (const who of ['robin', 'lena', 'support', 'ada', 'sam']) await app.post('/clashes/d1/own', { busy }, who);
  assert.equal(app.stored().calendars[0].busy[0].marks, undefined);
  await app.clockTo(at('09:00'));
  assert.equal(await app.stateOf('d1'), 'Closed');
});

// ---- Rows added for the bugs, 2027-05-09 ---------------------------------------------------------

test('STORY-029 S19: a mark pressed on a page that shows the old hours marks nothing', async (t) => {
  const app = await closedByX(t, { x: over('0900', '1300', named('x')) });
  const { fields, action } = formWith((await app.get('/clashes')).html, 'This is my Waypoint booking');
  app.setCalendar(EXAMPLE, calendar(over('1000', '1100', named('x'))));
  await app.clockTo(at('09:00'));
  const page = await app.post(action, fields);
  assert.ok(page.text.includes('Nothing was marked.'), page.text);
  await app.clockTo(at('09:30'));
  assert.equal(await app.stateOf('d1'), 'Closed');
});

// Three booked departures in May, and one calendar, which closes them as it is connected or at the read after.
// With closes: false it is busy on other days, so nothing closes. Then the clock moves to 1 July.
async function mayToJuly(t, { atOnce, closes }) {
  const days = ['14', '20', '27'];
  const busy = calendar(...(closes ? days : ['15', '21', '28']).map((day) => over('0900', '1300', LONDON, `202705${day}`)));
  // One entry on a day with no departure, so that both ways the guide lands on the same page.
  const before = calendar(over('0900', '1300', LONDON, '20270529'));
  const app = await start(t, seed({ now: '2027-05-12T18:35+01:00', departures: days.map((day) => departure(`d${day}`, `2027-05-${day}`, '09:00', '13:00')), bookings: days.map((day) => booking(`d${day}`)) }), { [EXAMPLE]: atOnce ? busy : before });
  await app.connect(EXAMPLE);
  app.setCalendar(EXAMPLE, busy);
  await app.clockTo('2027-05-12T19:05');
  const moment = atOnce ? '2027-05-12T17:35' : '2027-05-12T18:05';
  // A departure is found if any one thing stored holds both the moment it closed and its id, or its date. A thing is
  // one calendar, message, departure or record in state.json, and one line of any other file.
  const found = () => {
    const { 'state.json': _, ...others } = app.files();
    assert.ok(others['app.log'], 'the log is among the files');
    const { calendars, mails, departures, closingTimes } = app.stored();
    const things = [...[...calendars, ...mails, ...departures, ...Object.entries(closingTimes)].map((x) => JSON.stringify(x)), ...Object.values(others).flatMap((text) => text.split('\n'))];
    return days.filter((day) => things.some((x) => x.includes(moment) && (x.includes(`"d${day}"`) || x.includes(`d${day} `) || x.includes(` ${day} May`)))).length;
  };
  const inMay = found();
  await app.clockTo('2027-07-01T00:00');
  return { app, inMay, inJuly: found(), log: app.logs().replace(/cal-[0-9a-f]+/g, 'cal').split('\n') };
}

test('STORY-029 S20: on 1 July, nothing stored says when a calendar still connected closed a departure', async (t) => {
  for (const atOnce of [true, false]) {
    const closed = await mayToJuly(t, { atOnce, closes: true });
    assert.deepEqual([closed.inMay, closed.inJuly], [3, 0]);
    assert.equal(closed.app.stored().calendars.length, 1);
    // An address kept from the day it was connected still opens.
    assert.equal((await closed.app.get(`/guide?connected=${closed.app.stored().calendars[0].id}`)).status, 200);
    // A log can tell without naming a departure: a line that is there only when one closes gives its time away.
    const quiet = await mayToJuly(t, { atOnce, closes: false });
    assert.equal(quiet.inMay, 0);
    assert.deepEqual(closed.log, quiet.log, 'the log reads the same whether or not anything closed');
  }
});

// F31. Two seats paid for either side of the 09:05 read that closes the date. If the two bookings differ in anything but
// who paid and when, that difference and the log's list of reads give the closing time. The traveller's email is theirs.
test('STORY-029 S23: on 1 July, no booking shows that its date had closed, and none paid later keeps it past a read', async (t) => {
  const paying = (id, traveller, departureId = 'd1') => ({ id, departureId, traveller, seats: 1, startedAt: '2027-05-13T07:30:00Z' });
  const may16 = over('0900', '1300', LONDON, '20270516');
  const july9 = over('0900', '1300', LONDON, '20270709');
  const app = await start(t, seed({
    now: '2027-05-13T08:35+01:00',
    departures: [departure('d1', '2027-05-16', '09:00', '13:00'), departure('d2', '2027-07-09', '09:00', '13:00')],
    checkouts: [paying('c1', 'ada'), paying('c2', 'tom'), paying('c3', 'tom', 'd2')],
  }), { [EXAMPLE]: calendar() });
  const line = 'This date has closed to new bookings.';
  await app.connect(EXAMPLE);
  app.setCalendar(EXAMPLE, calendar(may16, july9));
  await app.clockTo('2027-05-13T09:04');
  assert.ok(!(await app.post('/checkouts/c1/pay', {}, 'ada')).text.includes(line));
  await app.clockTo('2027-05-13T09:06');
  const paid = await app.post('/checkouts/c2/pay', {}, 'tom');
  assert.ok(paid.text.includes(line));
  // The time each was paid, whose it is and its own number are the booking's. Nothing else may tell the two apart.
  const differ = () => {
    const [a, b] = app.stored().bookings.map(({ id, traveller, paidAt, ...rest }) => JSON.stringify(rest));
    return a !== b;
  };
  await app.clockTo('2027-06-30T23:35');
  assert.ok(differ(), 'the mark is kept until the end of 30 June');
  assert.ok((await app.get(paid.path, 'tom')).text.includes(line));
  await app.clockTo('2027-07-01T00:05');
  assert.ok(!differ(), 'and no longer');
  // F32. A number that counts up puts the busy time that closed the date between the two payments. So an id has no order.
  const { bookings, calendars, lastId } = app.stored();
  for (const { id } of [...bookings, ...calendars[0].busy]) assert.match(id, /^(booking|busy)-[0-9a-f]{12}$/);
  assert.equal(lastId, undefined, 'and nothing says how many ids were given');
  // F34. What travellers did on either side of the read gives the time away too, so the pilot's log lines go.
  for (const at of app.logs().match(/^\S+/gm)) assert.ok(Date.parse(at) >= Date.parse('2027-07-01T00:00+01:00'), `the log keeps ${at}`);
  // Paid after the pilot, on a date the calendar has closed: told at once, and the mark goes at the next read.
  const late = await app.post('/checkouts/c3/pay', {}, 'tom');
  assert.ok(late.text.includes(line));
  await app.clockTo('2027-07-01T00:35');
  assert.ok(!app.stored().bookings.some((b) => 'toldDateClosed' in b));
  assert.equal(app.mails('payment received').filter((m) => JSON.stringify(m).includes(line)).length, 2);
});

// F33. The time a date reopened is kept only when a calendar had closed it.
test('STORY-029 S24: on 1 July, no date shows that a calendar had closed it and when it reopened, and later ones do', async (t) => {
  const app = await start(t, seed({
    now: '2027-05-13T08:35+01:00',
    departures: [departure('d1', '2027-07-09', '09:00', '13:00'), departure('d2', '2027-07-10', '09:00', '13:00')],
  }), { [EXAMPLE]: calendar(over('0900', '1300', LONDON, '20270709'), over('0900', '1300', LONDON, '20270710')) });
  await app.connect(EXAMPLE);
  const opened = () => app.stored().departures.filter((d) => d.openedAt).map((d) => d.id);
  app.setCalendar(EXAMPLE, calendar(over('0900', '1300', LONDON, '20270710')));
  await app.clockTo('2027-06-30T23:35');
  assert.deepEqual(opened(), ['d1'], 'kept until the end of 30 June');
  await app.clockTo('2027-07-01T00:05');
  assert.deepEqual(opened(), [], 'and no longer');
  app.setCalendar(EXAMPLE, calendar());
  await app.clockTo('2027-07-01T01:05');
  assert.deepEqual(opened(), ['d2'], 'a date that reopens after the pilot still says so');
});

test('STORY-029 S21: of two marked entries at the same hours, one goes, and the departure closes', async (t) => {
  const Y = over('0900', '1300', named('y'));
  const app = await closedByX(t, { x: `${X}\r\n${Y}` });
  await app.mark('09:00 to 13:00');
  await app.post('/clashes/d1/own', { busy: app.stored().calendars[0].busy.find((b) => !b.marks).id });
  await app.clockTo(at('09:00'));
  assert.equal(await app.stateOf('d1'), 'Open');
  app.setCalendar(EXAMPLE, calendar(X));
  await app.clockTo(at('09:30'));
  assert.equal(await app.stateOf('d1'), 'Closed');
});

test('STORY-029 S22: one calendar clears as another turns busy, and it is one close', async (t) => {
  const app = await start(t, seed({ now: JUNE_1, departures: [D] }), { [EXAMPLE]: calendar(X), [CLIMBS]: calendar() });
  await app.connect(EXAMPLE);
  await app.connect(CLIMBS);
  assert.deepEqual(await app.counts(), [1, 0]);
  app.setCalendar(EXAMPLE, calendar());
  app.setCalendar(CLIMBS, calendar(X));
  await app.clockTo(at('09:00'));
  assert.equal(await app.stateOf('d1'), 'Closed');
  assert.deepEqual(await app.counts(), [1, 0]);
  assert.equal(closingTimes(app).length, 1);
});

// ---- Tests the coverage review asked for: tests/STORY-026-coverage.md -----------------------------

test('STORY-029 T06: only the end of a marked time moves, or only its start, and the departure closes', async (t) => {
  for (const moved of [over('0900', '1330'), over('0830', '1300')]) {
    const app = await markedAndOpen(t);
    app.setCalendar(EXAMPLE, calendar(moved));
    await app.clockTo(at('09:30'));
    assert.equal(await app.stateOf('d1'), 'Closed');
  }
});

test('STORY-029 T09: closed by hand, then by a calendar: its closing time is kept, and closes stay 0', async (t) => {
  const app = await start(t, seed({ now: JUNE_1, departures: [D] }), { [EXAMPLE]: calendar() });
  await app.connect(EXAMPLE);
  await app.post('/departures/d1/close');
  app.setCalendar(EXAMPLE, calendar(X));
  await app.clockTo(at('09:00'));
  assert.equal(Object.keys(app.stored().departures[0].closedBy).length, 1);
  assert.deepEqual(closingTimes(app), ['2027-06-01T07:30:00.000Z']);
  assert.deepEqual(await app.counts(), [0, 0]);
});

test('STORY-029 an entry moves before the guide marks it, and the close still leaves the counts', async (t) => {
  const app = await closedByX(t);
  app.setCalendar(EXAMPLE, calendar(over('0930', '1330')));
  await app.clockTo(at('09:00'));
  assert.deepEqual(await app.counts(), [1, 0]);
  await app.mark('09:30 to 13:30');
  assert.deepEqual(await app.counts(), [0, 0]);
});
