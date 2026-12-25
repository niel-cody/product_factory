// STORY-028: tell the people a closed departure affects.
// Expected values come from tests/STORY-028-basis.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import { start, seed, departure, booking, hold, calendar, entry, row, words, count, EXAMPLE } from '../checks-helper.mjs';

const LONDON = { zone: 'Europe/London' };
const TELL = 'This date has closed to new bookings. Please check with your guide before you book travel.';
const busy = calendar(entry('20270520T100000', '20270520T120000', LONDON));
const clear = calendar();
const at = (time) => `2027-05-13T${time}`;

// Six seats, 09:00 to 13:00 on 20 May. The calendar is connected, clear, at 08:30, so its next read is at 09:00.
const may20 = departure('d1', '2027-05-20', '09:00', '13:00');
const HELD = hold('d1', '2027-05-13T07:00:00Z');
const PAYING = { id: 'c1', departureId: 'd1', traveller: 'tom', seats: 1, startedAt: '2027-05-13T07:20:00Z' };

async function atHalfEight(t, data) {
  const app = await start(t, seed({ now: `${at('08:30')}+01:00`, departures: [may20], ...data }), { [EXAMPLE]: clear });
  await app.connect(EXAMPLE);
  return app;
}
// The read at 09:00 closes it.
async function closedAtNine(t, data) {
  const app = await atHalfEight(t, data);
  assert.equal(await app.stateOf('d1'), 'Open');
  app.setCalendar(EXAMPLE, busy);
  await app.clockTo(at('09:00'));
  assert.equal(await app.stateOf('d1'), 'Closed');
  return app;
}
const booked = (app) => app.stored().bookings.filter((b) => b.departureId === 'd1').reduce((n, b) => n + b.seats, 0);
const payHold = (app, id = 'h-d1') => app.post(`/holds/${id}/pay`, {}, 'ada');
const payCheckout = (app) => app.post('/checkouts/c1/pay', {}, 'tom');
const mailText = (mail) => mail.body.map((p) => [p.text, ...(p.list ?? []), p.link].filter(Boolean).join(' ')).join(' ');
const listed = async (app) => [...(await app.get('/clashes')).html.matchAll(/<section class="clash"[\s\S]*?<\/section>/g)].map((m) => words(m[0]));
// Messages to the guide that list the departure.
const listing = (app) => app.mails('clash').filter((m) => mailText(m).includes('Thu 20 May, Ridge walk')).length;

test('STORY-028 S01: a read that closes a departure leaves its four bookings, and shows the clash', async (t) => {
  const app = await closedAtNine(t, { bookings: [booking('d1', 4)] });
  assert.equal(booked(app), 4);
  const clashes = await listed(app);
  assert.equal(clashes.length, 1);
  assert.match(clashes[0], /Thu 20 May, Ridge walk .*Calendar busy 10:00 to 12:00/);
});

test('STORY-028 S17: nothing is refunded, and the travellers are sent nothing', async (t) => {
  const bookings = [booking('d1', 4)];
  const app = await closedAtNine(t, { bookings });
  assert.deepEqual(app.stored().bookings, bookings);
  assert.equal(app.stored().mails.filter((m) => m.to !== 'robin').length, 0);
});

test('STORY-028 S18: once closed, a new traveller can neither start a checkout nor pay', async (t) => {
  const app = await closedAtNine(t, { bookings: [booking('d1', 4)] });
  await app.clockTo(at('09:05'));
  const page = await app.post('/checkouts', { departure: 'd1' }, 'tom');
  assert.equal(page.status, 409);
  assert.equal(app.stored().checkouts.length, 0);
  await payCheckout(app);
  assert.equal(booked(app), 4);
});

test('STORY-028 S03: a held seat and a checkout under way can both still be paid, and both are told', async (t) => {
  const app = await closedAtNine(t, { bookings: [booking('d1', 4)], holds: [HELD], checkouts: [PAYING] });
  const pages = [await payHold(app), await payCheckout(app)];
  assert.equal(booked(app), 6);
  assert.equal(pages.filter((p) => p.text.includes('Payment received') && p.text.includes(TELL)).length, 2);
});

test('STORY-028 S05: a seat held after the close can be paid, and the email says the date has closed', async (t) => {
  const app = await closedAtNine(t, {});
  await app.clockTo(at('10:00'));
  await app.post('/departures/d1/holds', { traveller: 'ada' });
  await app.clockTo(at('11:00'));
  await payHold(app, app.stored().holds[0].id);
  assert.equal(booked(app), 1);
  const [email] = app.mails('payment received');
  assert.equal(email.to, 'ada');
  assert.ok(mailText(email).includes(TELL), mailText(email));
});

test('STORY-028 S06: three clashes in one read make one message, with no busy times in it', async (t) => {
  const trip = (id, name, more = {}) => ({ id, guideId: 'robin', name, area: 'Eryri', price: 90, seats: 6, days: 1, minutes: 240, place: 'ogwen', ...more });
  const app = await start(t, seed({
    now: `${at('08:30')}+01:00`,
    trips: [trip('crib', 'Crib Goch ridge day'), trip('lead', 'Learn to lead'), trip('ice', 'Glacier walk')],
    departures: [
      departure('d1', '2027-05-15', '08:30', '16:30', { tripId: 'crib' }),
      departure('d2', '2027-05-22', '09:00', '17:00', { tripId: 'lead', days: 2 }),
      departure('d3', '2027-05-28', '09:00', '14:00', { tripId: 'ice', place: 'chamonix' }),
    ],
    bookings: [booking('d1', 2), booking('d3', 2)],
    holds: [hold('d2', '2027-05-13T07:00:00Z')],
  }), { [EXAMPLE]: clear });
  await app.connect(EXAMPLE);
  app.setCalendar(EXAMPLE, calendar(entry('20270515T120000', '20270515T140000', LONDON), entry('20270523T100000', '20270523T160000', LONDON), entry('20270528T080000', '20270528T130000', LONDON)));
  await app.clockTo(at('09:00'));
  const messages = app.mails('clash');
  assert.equal(messages.length, 1);
  assert.equal(messages[0].to, 'robin');
  assert.equal(mailText(messages[0]), 'Your calendar is busy during these departures, which have bookings or held seats: '
    + 'Sat 15 May, Crib Goch ridge day Sat 22 May, Learn to lead Fri 28 May, Glacier walk '
    + 'Held seats can still be paid for. Open Waypoint to decide.');
  assert.doesNotMatch(messages[0].subject + mailText(messages[0]), /\d\d:\d\d/);
});

test('STORY-028 S08: closing a departure with no bookings and no held seats sends nothing', async (t) => {
  const app = await closedAtNine(t, {});
  assert.equal(app.stored().mails.length, 0);
});

// A held seat, listed in the 09:00 message, is paid at 15:00, and the 15:30 read runs.
async function afterS09(t) {
  const app = await closedAtNine(t, { holds: [HELD] });
  assert.equal(listing(app), 1);
  await app.clockTo(at('15:00'));
  await payHold(app);
  assert.equal(booked(app), 1);
  await app.clockTo(at('15:30'));
  return app;
}
async function afterS19(t) {
  const app = await afterS09(t);
  app.setCalendar(EXAMPLE, clear);
  await app.clockTo(at('16:00'));
  return app;
}

test('STORY-028 S09: a held seat that is then paid is the same clash, so no second message', async (t) => {
  const app = await afterS09(t);
  assert.equal(listing(app), 1);
  assert.equal((await listed(app)).length, 1);
});

test('STORY-028 S19: the busy time goes, and the clash leaves the list', async (t) => {
  const app = await afterS19(t);
  assert.equal((await listed(app)).length, 0);
});

test('STORY-028 S11: the busy time comes back, which is a new clash and a second message', async (t) => {
  const app = await afterS19(t);
  app.setCalendar(EXAMPLE, busy);
  await app.clockTo(at('16:30'));
  assert.equal(listing(app), 2);
});

test('STORY-028 S10: a checkout paid just after the close is listed at the next read', async (t) => {
  const app = await closedAtNine(t, { checkouts: [PAYING] });
  assert.equal(listing(app), 0);
  await app.clockTo(at('09:02'));
  await payCheckout(app);
  assert.equal(booked(app), 1);
  await app.clockTo(at('09:30'));
  assert.equal(listing(app), 1);
});

test('STORY-028 S12: closed by hand only, a guide with a calendar connected: the traveller is told', async (t) => {
  const app = await atHalfEight(t, { holds: [HELD] });
  await app.post('/departures/d1/close');
  assert.equal(await app.stateOf('d1'), 'Closed by you');
  assert.ok((await payHold(app)).text.includes(TELL));
});

test('STORY-028 S13: paid while still open, at 08:59, the traveller is told nothing more', async (t) => {
  const app = await atHalfEight(t, { checkouts: [PAYING] });
  app.setCalendar(EXAMPLE, busy);
  await app.clockTo(at('08:59'));
  const page = await payCheckout(app);
  assert.ok(page.text.includes('Payment received'));
  assert.equal(count(page.text, TELL), 0);
});

test('STORY-028 S14: closed by hand, no calendar connected: the traveller is told nothing more', async (t) => {
  const app = await start(t, seed({ now: `${at('08:30')}+01:00`, departures: [may20], holds: [HELD] }));
  await app.post('/departures/d1/close');
  assert.equal(await app.stateOf('d1'), 'Closed by you');
  const page = await payHold(app);
  assert.ok(page.text.includes('Payment received'));
  assert.equal(count(page.text, TELL), 0);
});

test('STORY-028 S15: on the trip page, a date a calendar closed looks exactly like one closed by hand', async (t) => {
  const app = await atHalfEight(t, { departures: [may20, departure('d2', '2027-05-21', '09:00', '13:00')], bookings: [booking('d1', 2), booking('d2', 2)] });
  await app.post('/departures/d2/close');
  app.setCalendar(EXAMPLE, busy);
  await app.clockTo(at('09:00'));
  const { html } = await app.get('/trips/walk', 'tom');
  const [byCalendar, byHand] = [row(html, 'd1'), row(html, 'd2')];
  assert.equal(byCalendar.state, 'Closed');
  assert.equal(byCalendar.text, 'Thu 20 May 09:00 to 13:00 Closed');
  assert.equal(byCalendar.html, byHand.html.replace('d2', 'd1').replace('Fri', 'Thu').replace('21', '20'));
});

test('STORY-028 S16: no traveller page or email calls availability synced, live or real time', async (t) => {
  const app = await closedAtNine(t, { bookings: [booking('d1', 2)], holds: [HELD] });
  const texts = [(await app.get('/trips', 'ada')).text, (await app.get('/trips/walk', 'ada')).text, (await payHold(app)).text];
  const [email] = app.mails('payment received');
  texts.push(`${email.subject} ${mailText(email)}`);
  assert.equal(texts.filter((x) => /\b(synced|live|real[- ]time)\b/i.test(x)).length, 0);
});

// ---- Row added for the bugs, 2027-05-09 ----------------------------------------------------------

test('STORY-028 S20: from the confirmation page, "Message your guide" opens a page for a message to them', async (t) => {
  const app = await closedAtNine(t, { holds: [HELD] });
  const paid = await payHold(app);
  assert.ok(paid.text.includes(TELL));
  const to = paid.html.match(/<a class="btn second" href="([^"]*)">Message your guide<\/a>/)?.[1];
  assert.ok(to, 'the button is there');
  const page = await app.get(to, 'ada');
  assert.equal(page.status, 200);
  assert.match(page.html, /<h1>Message Robin Ashdown<\/h1>/);
  assert.equal((await app.get(to, 'tom')).status, 404, 'and only for the traveller who paid');
});

// Sam Rivera, 2027-05-11: "The log has no need to say what a message was about."
test('STORY-028 the log says nothing of any message, whatever its kind', async (t) => {
  const app = await closedAtNine(t, { bookings: [booking('d1', 1)], holds: [HELD] });
  await payHold(app);
  app.breakCalendar(EXAMPLE);
  await app.clockTo('2027-05-14T10:00');
  const { mails } = app.stored();
  assert.deepEqual([...new Set(mails.map((m) => m.kind))].sort(), ['calendar not read', 'clash', 'new booking', 'payment received']);
  for (const words of ['mail', 'message', 'outbox', ...mails.flatMap((m) => [m.kind, m.subject, m.id])]) assert.equal(count(app.logs().toLowerCase(), words.toLowerCase()), 0, words);
});
