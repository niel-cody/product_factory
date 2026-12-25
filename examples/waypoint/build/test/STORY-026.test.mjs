// STORY-026: connect a calendar so busy times close departures.
// Expected values come from tests/STORY-026-basis.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import { start, seed, departure, calendar, entry, row, words, count, EXAMPLE, EXAMPLE_2, CLIMBS } from '../checks-helper.mjs';

const PARIS = { zone: 'Europe/Paris' };
const LONDON = { zone: 'Europe/London' };
// "The departure": 09:00 to 13:00 in Chamonix on Saturday 12 June 2027.
const chamonix = departure('d1', '2027-06-12', '09:00', '13:00', { place: 'chamonix' });
const JUNE_1 = '2027-06-01T18:35+01:00';

// Connects one calendar holding these entries, which reads it at once, and says how the departure stands.
async function readWith(t, dep, ...entries) {
  const app = await start(t, seed({ now: JUNE_1, departures: [dep] }), { [EXAMPLE]: calendar(...entries) });
  assert.equal(await app.stateOf('d1'), 'Open', 'open before the read');
  await app.connect(EXAMPLE);
  const { calendars } = app.stored();
  assert.equal(calendars.length, 1, 'the calendar was read and kept');
  return { app, state: await app.stateOf('d1'), held: calendars[0].busy.length };
}

test('STORY-026 S01: a guide who is not invited gets no offer, and cannot connect another way', async (t) => {
  const app = await start(t, seed({ now: JUNE_1 }), { [EXAMPLE]: calendar() });
  assert.equal(count((await app.get('/guide', 'robin')).text, 'Connect a calendar'), 1, 'an invited guide has the offer');
  const page = await app.get('/guide', 'lena');
  assert.equal(page.status, 200);
  assert.equal(count(page.text, 'Connect a calendar'), 0);
  assert.equal(app.stored().calendars.length, 0);
  await app.connect(EXAMPLE, 'lena');
  assert.equal(app.stored().calendars.length, 0);
});

test('STORY-026 S02: above the button, the connect screen says what Waypoint keeps', async (t) => {
  const app = await start(t, seed({ now: JUNE_1 }));
  const { html } = await app.get('/calendars/connect');
  const above = words(html.slice(0, html.indexOf('<button class="btn"')));
  assert.ok(above.includes("We keep two things. Your calendar's link, when you are busy, which times are tentative and which you mark as Waypoint bookings: until each time ends, or you remove the calendar. How often and when your calendar closes a departure, and how often only for a tentative time: until 30 June 2027, even if you remove it."), above);
});

test('STORY-026 S03: a link to a web page is refused, and nothing is saved', async (t) => {
  const link = 'https://calendar.example.com/week';
  const app = await start(t, seed({ now: JUNE_1 }), { [link]: '<!doctype html><title>Week</title><p>My week</p>' });
  assert.equal(app.stored().calendars.length, 0);
  const page = await app.connect(link);
  assert.match(page.text, /We could not read this link\. It opens a web page, not a calendar\. Nothing was saved\./);
  assert.equal(app.stored().calendars.length, 0);
  assert.equal(count(app.allStored(), link), 0);
  assert.equal(count(app.allStored(), 'example.com/week'), 0);
});

test('STORY-026 S04: a link that opens nothing is refused in the agreed words', async (t) => {
  const app = await start(t, seed({ now: JUNE_1 }));
  const page = await app.connect('https://calendar.example.com/gone.ics');
  assert.ok(page.text.includes('We could not open that link. Check it and try again.'), page.text);
  assert.equal(app.stored().calendars.length, 0);
});

test('STORY-026 S05: two calendars on one site are numbered', async (t) => {
  const app = await start(t, seed({ now: JUNE_1 }), { [EXAMPLE]: calendar(), [EXAMPLE_2]: calendar(), [CLIMBS]: calendar() });
  await app.connect(EXAMPLE);
  assert.match((await app.get('/calendars')).html, /<h2>calendar\.example\.com<\/h2>/);
  await app.connect(EXAMPLE_2);
  const { html } = await app.get('/calendars');
  assert.match(html, /<h2>calendar\.example\.com 1<\/h2>[\s\S]*<h2>calendar\.example\.com 2<\/h2>/);
});

test('STORY-026 S06: a tentative time from 12:59 closes the departure at the next read, 30 minutes on', async (t) => {
  const app = await start(t, seed({ now: JUNE_1, departures: [chamonix] }), { [EXAMPLE]: calendar() });
  await app.connect(EXAMPLE);
  await app.clockTo('2027-06-01T18:40');
  app.setCalendar(EXAMPLE, calendar(entry('20270612T125900', '20270612T150000', { ...PARIS, extra: ['STATUS:TENTATIVE'] })));
  await app.clockTo('2027-06-01T19:04');
  assert.equal(await app.stateOf('d1'), 'Open');
  await app.clockTo('2027-06-01T19:05');
  assert.equal(await app.stateOf('d1'), 'Closed');
});

test('STORY-026 S07: a busy time that ends as the departure starts leaves it open', async (t) => {
  const { state, held } = await readWith(t, chamonix, entry('20270612T070000', '20270612T090000', PARIS));
  assert.equal(held, 1);
  assert.equal(state, 'Open');
});

test('STORY-026 S08: 12:00 to 14:00 in London is 13:00 to 15:00 in Chamonix, so it stays open', async (t) => {
  const { state, held } = await readWith(t, chamonix, entry('20270612T120000', '20270612T140000', LONDON));
  assert.equal(held, 1);
  assert.equal(state, 'Open');
});

test('STORY-026 S09: connecting a calendar busy all day closes the departure at once', async (t) => {
  const { app, state } = await readWith(t, chamonix, entry('20270612', '20270613'));
  assert.ok((await app.rowOf('d1')).text.includes('Your calendar is busy all day'));
  assert.equal(state, 'Closed');
});

test('STORY-026 S10: a time with no zone is read as Chamonix time', async (t) => {
  const { state } = await readWith(t, chamonix, entry('20270612T120000', '20270612T140000'));
  assert.equal(state, 'Closed');
});

test('STORY-026 S11: a trip of three days runs to midnight on the last', async (t) => {
  const trip = departure('d1', '2027-06-12', '09:00', '13:00', { place: 'chamonix', days: 3 });
  const { state } = await readWith(t, trip, entry('20270614T190000', '20270614T210000', PARIS));
  assert.equal(state, 'Closed');
});

test('STORY-026 S12: nothing about the event is kept or shown, and support sees only that it is busy', async (t) => {
  const secret = ['SUMMARY:Dentist', 'DESCRIPTION:Root canal', 'LOCATION:Mill Lane surgery', 'ATTENDEE;CN=Doctor Quill:mailto:quill@example.com'];
  const { app, state } = await readWith(t, chamonix, entry('20270612T100000', '20270612T110000', { ...PARIS, extra: secret }));
  assert.equal(state, 'Closed');
  const support = await app.get('/support/guides/robin', 'support');
  const line = row(support.html, 'd1');
  assert.equal(line.html.match(/<span class="why">/g).length, 1);
  assert.ok(line.text.endsWith('Closed Busy (connected calendar)'), line.text);
  assert.ok(!support.text.includes('10:00'), 'support does not see the busy time');
  const everything = [app.allStored(), support.html];
  for (const url of ['/guide', '/calendars', '/departures/d1', '/outbox']) everything.push((await app.get(url)).html);
  for (const word of ['Dentist', 'Root canal', 'Mill Lane', 'Quill', 'quill']) assert.equal(count(everything.join('\n'), word), 0, word);
});

test('STORY-026 S14: the link is in no log and on no page', async (t) => {
  const { app } = await readWith(t, chamonix, entry('20270612T100000', '20270612T110000', PARIS));
  await app.clockTo('2027-06-01T19:05');
  assert.ok(app.logs().length > 0, 'there is a log to search');
  const seen = [app.logs()];
  for (const [who, urls] of Object.entries({
    robin: ['/', '/guide', '/calendars', '/calendars/connect', '/departures/d1', '/outbox', '/clock'],
    support: ['/support', '/support/guides/robin'],
    ada: ['/trips', '/trips/walk', '/my-seats'],
    sam: ['/counts'],
  })) {
    for (const url of urls) {
      const page = await app.get(url, who);
      assert.equal(page.status, 200, url);
      seen.push(page.html);
    }
  }
  assert.equal(count(seen.join('\n'), EXAMPLE), 0);
  assert.equal(count(seen.join('\n'), 'robin.ics'), 0);
});

test('STORY-026 S15: an entry marked free closes nothing', async (t) => {
  const { state, held } = await readWith(t, chamonix, entry('20270612T100000', '20270612T110000', { ...PARIS, extra: ['TRANSP:TRANSPARENT'] }));
  assert.equal(held, 0);
  assert.equal(state, 'Open');
});

test('STORY-026 S16: a weekly entry from 5 June closes 12 June', async (t) => {
  const { state } = await readWith(t, chamonix, entry('20270605T090000', '20270605T130000', { ...PARIS, extra: ['RRULE:FREQ=WEEKLY'] }));
  assert.equal(state, 'Closed');
});

test('STORY-026 S17: an all-day time ends at midnight in Chamonix, not in UTC', async (t) => {
  const early = departure('d1', '2027-06-12', '00:30', '08:30', { place: 'chamonix' });
  const { state, held } = await readWith(t, early, entry('20270611', '20270612'));
  assert.equal(held, 1);
  assert.equal(state, 'Open');
});

// The story asks for unit checks on overlap. These use the same rows, with no server.
test('STORY-026 unit: overlap, on the rows E4 to E9, E11, E13, E14 and S17', async () => {
  const { busyTimes } = await import('../lib/ics.mjs');
  const { overlaps, spanOf } = await import('../lib/departures.mjs');
  const from = Date.parse(JUNE_1);
  const closes = (dep, ...entries) => busyTimes(calendar(...entries), from).some((b) => overlaps(b, dep, 'Europe/Paris'));
  assert.equal(new Date(spanOf(chamonix, 'Europe/Paris').start).toISOString(), '2027-06-12T07:00:00.000Z');
  const rows = [
    ['E4', true, entry('20270612T125900', '20270612T150000', PARIS)],
    ['E5', false, entry('20270612T070000', '20270612T090000', PARIS)],
    ['E6', false, entry('20270612T130000', '20270612T150000', PARIS)],
    ['E7', false, entry('20270612T120000', '20270612T140000', LONDON)],
    ['E8', true, entry('20270612', '20270613')],
    ['E9', true, entry('20270612T120000', '20270612T140000')],
    ['E13', false, entry('20270612T100000', '20270612T110000', { ...PARIS, extra: ['TRANSP:TRANSPARENT'] })],
    ['E14', true, entry('20270605T090000', '20270605T130000', { ...PARIS, extra: ['RRULE:FREQ=WEEKLY'] })],
  ];
  for (const [id, expected, e] of rows) assert.equal(closes(chamonix, e), expected, id);
  assert.equal(closes({ ...chamonix, days: 3 }, entry('20270614T190000', '20270614T210000', PARIS)), true, 'E11');
  assert.equal(closes({ ...chamonix, start: '00:30', minutes: 480 }, entry('20270611', '20270612')), false, 'S17');
});

// ---- Rows added for the bugs, 2027-05-09 ---------------------------------------------------------

// A zone the calendar file defines for itself, always this far ahead of UTC.
const ownZone = (name, ahead) => ['BEGIN:VTIMEZONE', `TZID:${name}`, 'BEGIN:STANDARD', 'DTSTART:16010101T000000', `TZOFFSETFROM:${ahead}`, `TZOFFSETTO:${ahead}`, 'END:STANDARD', 'END:VTIMEZONE'].join('\r\n');
const CUSTOM = { zone: 'Customized Time Zone' };

test('STORY-026 S18: a zone the calendar file defines is converted', async (t) => {
  const { state } = await readWith(t, chamonix, ownZone(CUSTOM.zone, '+0300'), entry('20270612T133000', '20270612T143000', CUSTOM));
  assert.equal(state, 'Closed');
});

test('STORY-026 S19: an entry that repeats every hour from the day before closes the departure', async (t) => {
  const { state } = await readWith(t, chamonix, entry('20270611T100000', '20270611T103000', { ...PARIS, extra: ['RRULE:FREQ=HOURLY'] }));
  assert.equal(state, 'Closed');
});

// What is kept of one busy time, but for the number Waypoint gives it.
const keptOf = (app) => { const { id, ...kept } = app.stored().calendars[0].busy[0]; return kept; };
const TEN_TO_ELEVEN = { start: '2027-06-12T08:00:00Z', end: '2027-06-12T09:00:00Z' };

test('STORY-026 S20: of an entry, only its start, its end and that it is tentative are kept', async (t) => {
  const extra = ['SUMMARY:Dentist', 'UID:hidden-77', 'ATTENDEE:mailto:quill@example.com', 'STATUS:TENTATIVE'];
  const { app } = await readWith(t, chamonix, entry('20270612T100000', '20270612T110000', { ...PARIS, extra }));
  assert.deepEqual(keptOf(app), { ...TEN_TO_ELEVEN, tentative: true });
});

// Read on 12 May 2027. The entry is daily from 14 May 2027, with no end. Repeats are read two years ahead.
for (const [n, date, expected] of [['S21', '2029-05-11', 'Closed'], ['S22', '2029-05-18', 'Open']]) {
  test(`STORY-026 ${n}: a daily entry with no end, and a departure on ${date}: ${expected}`, async (t) => {
    const far = departure('d1', date, '10:00', '11:00', { place: 'chamonix' });
    const app = await start(t, seed({ now: '2027-05-12T18:35+01:00', departures: [far] }), { [EXAMPLE]: calendar(entry('20270514T100000', '20270514T103000', { ...PARIS, extra: ['RRULE:FREQ=DAILY'] })) });
    assert.equal(await app.stateOf('d1'), 'Open');
    await app.connect(EXAMPLE);
    assert.ok(app.stored().calendars[0].busy.length > 300);
    assert.equal(await app.stateOf('d1'), expected);
  });
}

// ---- Tests the coverage review asked for: tests/STORY-026-coverage.md -----------------------------

test('STORY-026 T01: neither the organiser nor the entry\'s id is stored, and only rule 5\'s fields are kept', async (t) => {
  const extra = ['SUMMARY:Dentist', 'UID:hidden-77', 'ORGANIZER;CN=Doctor Quill:mailto:quill@example.com'];
  const { app } = await readWith(t, chamonix, entry('20270612T100000', '20270612T110000', { ...PARIS, extra }));
  for (const word of ['Dentist', 'hidden-77', 'Quill', 'quill']) assert.equal(count(app.allStored(), word), 0, word);
  assert.deepEqual(keptOf(app), { ...TEN_TO_ELEVEN, tentative: false });
});

test('STORY-026 T02: after a day of failed reads, the link is in no log, message or page', async (t) => {
  const { app } = await readWith(t, chamonix, entry('20270612T100000', '20270612T110000', PARIS));
  app.breakCalendar(EXAMPLE);
  await app.clockTo('2027-06-02T19:05');
  assert.equal(app.mails('calendar not read').length, 1);
  const removal = `/calendars/${app.stored().calendars[0].id}/remove`;
  const seen = [app.logs(), JSON.stringify(app.stored())];
  for (const url of ['/guide', '/calendars', '/outbox', '/departures/d1', removal]) seen.push((await app.get(url)).html);
  seen.push((await app.get('/support/guides/robin', 'support')).html);
  seen.push((await app.press(removal, 'Remove calendar')).html, app.logs());
  assert.equal(count(seen.join('\n'), 'robin.ics'), 0);
});

test('STORY-026 T03: a link that opens nothing is not in the log', async (t) => {
  const app = await start(t, seed({ now: JUNE_1 }));
  await app.connect(EXAMPLE);
  assert.ok(app.logs().includes('calendar refused'));
  assert.equal(count(app.allStored(), 'robin.ics'), 0);
});

test('STORY-026 T05: a guide\'s calendar closes no other guide\'s departure', async (t) => {
  const lenas = departure('d2', '2027-06-12', '09:00', '13:00', { guideId: 'lena', place: 'chamonix' });
  const app = await start(t, seed({ now: JUNE_1, departures: [chamonix, lenas] }), { [EXAMPLE]: calendar(entry('20270612T100000', '20270612T110000', PARIS)) });
  await app.connect(EXAMPLE);
  assert.equal(await app.stateOf('d1'), 'Closed');
  assert.equal(row((await app.get('/guide', 'lena')).html, 'd2').state, 'Open');
});

test('STORY-026 T08: of a tentative time, support reads only that the calendar is busy', async (t) => {
  const { app } = await readWith(t, chamonix, entry('20270612T100000', '20270612T110000', { ...PARIS, extra: ['STATUS:TENTATIVE'] }));
  const page = await app.get('/support/guides/robin', 'support');
  assert.ok(row(page.html, 'd1').text.endsWith('Closed Busy (connected calendar)'));
  assert.ok(!/tentative/i.test(page.html));
});

// ---- A calendar that cannot be read in full: Sam Rivera, 2027-05-09 --------------------------------

test('STORY-026 a calendar with one entry that cannot be read is refused, with the reason, and nothing is saved', async (t) => {
  const good = entry('20270612T100000', '20270612T110000', PARIS);
  for (const [bad, why] of [
    [entry('2027-06-12 12:00', '2027-06-12 14:00', PARIS), 'a date or time'],
    [entry('20270612T100000', '20270612T110000', { zone: 'Nowhere Standard Time' }), 'time zone'],
    [entry('20270612T100000', '20270612T110000', { ...PARIS, extra: ['RRULE:FREQ=MINUTELY'] }), 'repeat'],
  ]) {
    const app = await start(t, seed({ now: JUNE_1, departures: [chamonix] }), { [EXAMPLE]: calendar(good, bad) });
    const page = await app.connect(EXAMPLE);
    assert.equal(page.status, 422);
    assert.ok(page.text.includes('We could not read all of this calendar.') && page.text.includes(why), page.text);
    assert.ok(page.text.includes('Nothing was saved.'));
    assert.equal(app.stored().calendars.length, 0);
    assert.equal(count(app.allStored(), 'robin.ics'), 0);
  }
});
