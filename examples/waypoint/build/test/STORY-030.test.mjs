// STORY-030: keep dates closed while a calendar cannot be read.
// Expected values come from tests/STORY-030-basis.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import { start, seed, departure, calendar, entry, words, count, EXAMPLE, CLIMBS } from '../checks-helper.mjs';

const LONDON = { zone: 'Europe/London' };
const at = (time, day = '13') => `2027-05-${day}T${time}`;
const over = (from, to, day = '20') => entry(`202705${day}T${from}00`, `202705${day}T${to}00`, LONDON);
const busy = calendar(over('0900', '1300'));
const D = departure('d1', '2027-05-20', '09:00', '13:00');
const SLOW = 'Some calendars take a few hours to show changes.';
const TOLD = 'We have not been able to read your calendar since Thu 13 May, 14:05. Departures it closed stay closed, and new busy times will not close anything. Check the link, or close dates by hand.';

// Calendar A is connected, and last read, at 14:05 on Thursday 13 May. Then its link opens nothing.
async function failing(t, { departures = [D], b } = {}) {
  const app = await start(t, seed({ now: `${at('14:05')}+01:00`, departures }), { [EXAMPLE]: busy, ...(b ? { [CLIMBS]: b } : {}) });
  await app.connect(EXAMPLE);
  if (b) await app.connect(CLIMBS);
  app.breakCalendar(EXAMPLE);
  return app;
}
const sections = async (app, url = '/calendars', who) => (await app.get(url, who)).html.match(/<section class="cal"[\s\S]*?<\/section>/g).map(words);
const messages = (app) => app.mails('calendar not read');
const mailText = (mail) => mail.body.map((p) => [p.text, p.link].filter(Boolean).join(' ')).join(' ');
const notices = async (app) => count((await app.get('/guide')).text, 'We could not read');

test('STORY-030 S01: three days of failed tries, and the departure stays closed', async (t) => {
  const app = await failing(t);
  app.setCalendar(EXAMPLE, '<!doctype html><title>Sign in</title><p>Sign in</p>');
  await app.clockTo(at('14:05', '16'));
  assert.equal(app.stored().calendars[0].lastTry.worked, false);
  assert.equal(await app.stateOf('d1'), 'Closed');
});

async function afterS02(t) {
  const app = await failing(t);
  await app.clockTo(at('15:00'));
  await app.post('/departures/d1/edit', { date: '2027-05-20', start: '14:00', days: '1', hours: '4', place: 'ogwen' });
  assert.equal(app.stored().departures[0].start, '14:00');
  await app.clockTo(at('15:05'));
  assert.equal(await app.stateOf('d1'), 'Closed');
  return app;
}
test('STORY-030 S02: moved clear while the calendar fails, and the failed try does not open it', async (t) => {
  await afterS02(t);
});

test('STORY-030 S03: read again, it opens', async (t) => {
  const app = await afterS02(t);
  app.setCalendar(EXAMPLE, busy);
  await app.clockTo(at('15:35'));
  assert.equal(await app.stateOf('d1'), 'Open');
});

test('STORY-030 S04: the other calendar clears, and the one that fails still keeps it closed', async (t) => {
  const app = await failing(t, { b: busy });
  assert.equal(Object.keys(app.stored().departures[0].closedBy).length, 2);
  app.setCalendar(CLIMBS, calendar());
  await app.clockTo(at('14:35'));
  assert.equal(Object.keys(app.stored().departures[0].closedBy).length, 1);
  assert.equal(await app.stateOf('d1'), 'Closed');
});

test('STORY-030 S05: the guide removes the calendar that fails, and the departure opens at once', async (t) => {
  const app = await failing(t);
  await app.clockTo(at('16:20'));
  await app.press(`/calendars/${app.stored().calendars[0].id}/remove`, 'Remove calendar');
  assert.equal(await app.stateOf('d1'), 'Open');
});

// At 16:20 A's 16:05 try has failed, and B was read at 16:05.
async function atTwentyPast(t) {
  const app = await failing(t, { b: calendar() });
  await app.clockTo(at('16:20'));
  return app;
}
test('STORY-030 S06: beside the calendar that fails: its last read, and the try that did not work', async (t) => {
  const [a] = await sections(await atTwentyPast(t));
  assert.ok(a.startsWith('calendar.example.com'), a);
  assert.ok(a.includes('Last read Thu 13 May, 14:05'), a);
  assert.ok(a.includes('Latest try Did not work, 16:05'), a);
});
test('STORY-030 S07: beside the other: read at 16:05, and it worked', async (t) => {
  const [, b] = await sections(await atTwentyPast(t));
  assert.ok(b.startsWith('climbs.example.org'), b);
  assert.ok(b.includes('Last read Thu 13 May, 16:05'), b);
  assert.ok(b.includes('Latest try Worked'), b);
  assert.equal(count(b, 'Did not work'), 0);
});
test('STORY-030 S08: beside each, that some calendars are slow', async (t) => {
  const both = await sections(await atTwentyPast(t));
  assert.deepEqual(both.map((s) => count(s, SLOW)), [1, 1]);
});

test('STORY-030 S09: one minute after the first failed try, the guide calendar says so', async (t) => {
  const app = await failing(t);
  await app.clockTo(at('14:34'));
  assert.equal(await notices(app), 0);
  await app.clockTo(at('14:36'));
  const { text } = await app.get('/guide');
  assert.ok(text.includes('We could not read calendar.example.com. Last read Thu 13 May, 14:05.'), text);
});

test('STORY-030 S10: a try works, and the notice goes', async (t) => {
  const app = await failing(t);
  await app.clockTo(at('16:05'));
  assert.equal(await notices(app), 1);
  app.setCalendar(EXAMPLE, busy);
  await app.clockTo(at('16:35'));
  assert.equal(await notices(app), 0);
});

test('STORY-030 S11: after 23 hours 30 minutes, no message', async (t) => {
  const app = await failing(t);
  await app.clockTo(at('13:35', '14'));
  assert.equal(messages(app).length, 0);
});

async function afterS12(t) {
  const app = await failing(t);
  await app.clockTo(at('14:05', '14'));
  assert.equal(messages(app).length, 1);
  return app;
}
test('STORY-030 S12: after 24 hours, one message, in the agreed words, that names the site and shows no link', async (t) => {
  const app = await afterS12(t);
  const [message] = messages(app);
  assert.equal(message.to, 'robin');
  const text = mailText(message);
  assert.ok(text.includes(TOLD), text);
  assert.ok(message.subject.includes('calendar.example.com'), message.subject);
  assert.equal(count(`${message.subject} ${text}`, 'robin.ics') + count(text, '://'), 0);
  assert.equal(count((await app.get('/outbox')).html, 'robin.ics'), 0);
});

async function afterS13(t) {
  const app = await afterS12(t);
  await app.clockTo(at('14:05', '15'));
  assert.equal(messages(app).length, 1);
  return app;
}
test('STORY-030 S13: a day later, still failing, no other', async (t) => {
  await afterS13(t);
});

test('STORY-030 S14: read once, then failing for 24 hours again: a second message', async (t) => {
  const app = await afterS13(t);
  await app.clockTo(at('09:35', '16'));
  app.setCalendar(EXAMPLE, busy);
  await app.clockTo(at('10:05', '16'));
  app.breakCalendar(EXAMPLE);
  await app.clockTo(at('09:35', '17'));
  assert.equal(messages(app).length, 1);
  await app.clockTo(at('10:05', '17'));
  assert.equal(messages(app).length, 2);
  assert.ok(mailText(messages(app)[1]).includes('since Sun 16 May, 10:05.'));
});

test('STORY-030 S15: support sees the site and its last read, and no failed try', async (t) => {
  const app = await atTwentyPast(t);
  const page = await app.get('/support/guides/robin', 'support');
  const [a] = await sections(app, '/support/guides/robin', 'support');
  assert.equal(a, 'calendar.example.com Last read Thu 13 May, 14:05 Only the guide can connect or remove this calendar.');
  assert.doesNotMatch(page.text, /could not|did not work|latest try|16:05 .*try/i);
});

// ---- Row added for the bugs, 2027-05-09 ----------------------------------------------------------

test('STORY-030 S16: the one entry that closed a departure can no longer be read, and it stays closed', async (t) => {
  const good = over('1200', '1400', '15');
  const bad = entry('2027-05-15 12:00', '2027-05-15 14:00', LONDON);
  const app = await start(t, seed({ now: `${at('14:05')}+01:00`, departures: [departure('d1', '2027-05-15', '08:30', '16:30')] }), { [EXAMPLE]: calendar(good) });
  await app.connect(EXAMPLE);
  assert.equal(await app.stateOf('d1'), 'Closed');
  app.setCalendar(EXAMPLE, calendar(bad));
  await app.clockTo(at('14:35'));
  assert.equal(await app.stateOf('d1'), 'Closed');
  assert.equal(await notices(app), 1);
  // The same when another entry in the file is good (Sam Rivera, 2027-05-09).
  app.setCalendar(EXAMPLE, calendar(bad, over('0900', '1000', '16')));
  await app.clockTo(at('15:05'));
  assert.equal(await app.stateOf('d1'), 'Closed');
  assert.ok((await sections(app))[0].includes('Did not work, 15:05'));
});
