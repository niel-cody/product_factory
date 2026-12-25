// What a traveller sees and does. A closed date gives no reason here, whoever or whatever closed it.
import { html } from '../lib/html.mjs';
import { calendarsOf, dateOf, hasStarted, holdEnds, hoursOf, isClosed, seatsLeft, tripOf } from '../lib/departures.mjs';
import { send } from '../lib/mail.mjs';
import { stamp } from '../lib/time.mjs';
import { back, brand, dateAndTrip, departureList, facts, upcoming } from './parts.mjs';

const travellerOnly = (handler) => (ctx) => (ctx.me?.role === 'traveller' ? handler(ctx) : ctx.refuse('Only a traveller can open this page.'));
const DATE_CLOSED = 'This date has closed to new bookings. Please check with your guide before you book travel.';
const pounds = (n) => `£${n}`;
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const lengthOf = (trip) => (trip.days > 1 ? plural(trip.days, 'day') : plural(trip.minutes / 60, 'hour'));

export const routes = {
  'GET /trips': travellerOnly(({ state, render }) => render('Trips', html`
    ${brand}
    <h1>Trips</h1>
    <ul class="plain">${state.trips.map((t) => html`<li><a href="/trips/${t.id}">${t.name}</a></li>`)}</ul>
    <p><a href="/my-seats">Your seats</a></p>`)),

  'GET /trips/:id': travellerOnly(tripPage),

  'POST /checkouts': travellerOnly((ctx) => {
    const { app, state, me, form, redirect } = ctx;
    const d = state.departures.find((x) => x.id === form.get('departure'));
    if (!d) return ctx.notFound();
    if (isClosed(d) || hasStarted(state, d)) return sorry(ctx, d, 'This date is closed.');
    if (seatsLeft(state, d) < 1) return sorry(ctx, d, 'This date is full.');
    const checkout = { id: app.store.newId('checkout'), departureId: d.id, traveller: me.id, seats: 1, startedAt: state.now };
    state.checkouts.push(checkout);
    app.store.log(`checkout started on ${d.id}`);
    return redirect(`/checkouts/${checkout.id}`);
  }),
  'GET /checkouts/:id': mine('checkouts', payPage),
  'POST /checkouts/:id/pay': mine('checkouts', pay),
  'POST /checkouts/:id/leave': mine('checkouts', ({ state, redirect }, checkout) => {
    state.checkouts = state.checkouts.filter((c) => c !== checkout);
    return redirect('/my-seats');
  }),
  'GET /holds/:id': mine('holds', payPage),
  'POST /holds/:id/pay': mine('holds', pay),

  'GET /bookings/:id': mine('bookings', paidPage),
  'GET /bookings/:id/message': mine('bookings', messagePage),
  'GET /my-seats': travellerOnly(mySeats),
};

// Hands the page one of the traveller's own bookings, holds or checkouts, and nobody else's.
function mine(list, handler) {
  return travellerOnly((ctx) => {
    const found = ctx.state[list].find((x) => x.id === ctx.params.id && x.traveller === ctx.me.id);
    return found ? handler(ctx, found) : ctx.notFound();
  });
}
const departureOf = (state, x) => state.departures.find((d) => d.id === x.departureId);

function tripPage({ state, params, render, notFound }) {
  const trip = state.trips.find((t) => t.id === params.id);
  if (!trip) return notFound();
  const guide = state.people.find((p) => p.id === trip.guideId);
  const departures = upcoming(state, state.departures.filter((d) => d.tripId === trip.id && !hasStarted(state, d)));
  return render(trip.name, html`
    ${brand}
    <h1>${trip.name}</h1>
    <p>With ${guide.name}. ${trip.area}.</p>
    ${facts([['Price', `${pounds(trip.price)} a seat`], ['Length', lengthOf(trip)], ['Group', `${trip.seats} at most`]])}
    ${departureList(departures, (d) => {
      const hours = html`<strong>${hoursOf(state, d)}</strong>`;
      if (isClosed(d)) return { open: false, what: hours, state: 'Closed' };
      const left = seatsLeft(state, d);
      return {
        open: true,
        what: html`${hours}<span>${plural(left, 'seat')} left</span>`,
        state: 'Open',
        action: left > 0 && html`<form method="post" action="/checkouts"><button class="close linkish" name="departure" value="${d.id}">Book<span class="vh"> ${dateAndTrip(state, d)}</span></button></form>`,
      };
    })}`);
}

const sorry = ({ state, render }, d, words) => render(words, html`
    ${brand}
    ${back(`/trips/${d.tripId}`, tripOf(state, d).name)}
    <h1>${words}</h1>
    <p>${dateOf(d)} takes no new bookings. Nothing was charged.</p>`, 409);

// ---- Paying ----------------------------------------------------------------------------------

const orderFacts = (state, d, seats) => {
  const trip = tripOf(state, d);
  return [
    ['Trip', trip.name],
    ['Guide', state.people.find((p) => p.id === d.guideId).name],
    ['Date', `${dateOf(d)}, ${hoursOf(state, d)}`],
    ['Seats', String(seats)],
  ];
};

function payPage({ state, render, params }, x) {
  const d = departureOf(state, x);
  const held = Boolean(x.heldAt);
  if (held && holdEnds(x) <= Date.parse(state.now)) return holdOver(render);
  const path = held ? 'holds' : 'checkouts';
  return render('Pay for your seat', html`
    ${brand}
    <h1>Pay for your seat</h1>
    ${facts([...orderFacts(state, d, x.seats), ['To pay', pounds(tripOf(state, d).price * x.seats)]])}
    <p>This is a pretend payment. No card is asked for.</p>
    <form method="post" action="/${path}/${params.id}/pay"><button class="btn">Pay ${pounds(tripOf(state, d).price * x.seats)}</button></form>
    ${held ? '' : html`<form method="post" action="/${path}/${params.id}/leave"><button class="btn second">Leave without paying</button></form>`}`);
}

const holdOver = (render) => render('Your held seat has ended', html`
    ${brand}
    <h1>Your held seat has ended</h1>
    <p>A held seat is kept for 48 hours. Nothing was charged.</p>`, 409);

// A seat already in checkout, or held, can be paid for whether or not the date has closed since.
function pay({ app, state, me, redirect, render }, x) {
  const d = departureOf(state, x);
  if (x.heldAt && holdEnds(x) <= Date.parse(state.now)) return holdOver(render);
  const booking = { id: app.store.newId('booking'), departureId: d.id, traveller: me.id, seats: x.seats, paid: tripOf(state, d).price * x.seats, paidAt: state.now };
  // A guide with a calendar connected, and a date closed by it or by hand: the traveller is told.
  if (isClosed(d) && calendarsOf(state, d.guideId).length) booking.toldDateClosed = true;
  state.holds = state.holds.filter((h) => h !== x);
  state.checkouts = state.checkouts.filter((c) => c !== x);
  state.bookings.push(booking);
  app.store.log(`${booking.id} paid on ${d.id}`);

  const lines = [...orderFacts(state, d, booking.seats), ['Paid', pounds(booking.paid)]].map(([k, v]) => `${k}: ${v}`);
  send(app.store, { to: me.id, kind: 'payment received', subject: 'Payment received', body: [...(booking.toldDateClosed ? [{ text: DATE_CLOSED }] : []), { list: lines }] });
  send(app.store, { to: d.guideId, kind: 'new booking', subject: `New booking: ${dateAndTrip(state, d)}`, body: [{ text: `${me.name} has booked ${plural(booking.seats, 'seat')}.` }] });
  return redirect(`/bookings/${booking.id}`);
}

function paidPage({ state, render }, booking) {
  return render('Payment received', html`
    ${brand}
    <h1>Payment received</h1>
    ${booking.toldDateClosed ? html`<div class="error first" role="status">
      <p><strong>${DATE_CLOSED}</strong></p>
    </div>` : ''}
    ${facts([...orderFacts(state, departureOf(state, booking), booking.seats), ['Paid', pounds(booking.paid)]])}
    ${booking.toldDateClosed ? html`<p><a class="btn second" href="/bookings/${booking.id}/message">Message your guide</a></p>` : ''}
    <p>We have emailed this to you too.</p>`);
}

// Stands in for the messages Waypoint has today.
function messagePage({ state, render }, booking) {
  const d = departureOf(state, booking);
  const guide = state.people.find((p) => p.id === d.guideId);
  return render(`Message ${guide.name}`, html`
    ${brand}
    ${back(`/bookings/${booking.id}`, 'Payment received')}
    <h1>Message ${guide.name}</h1>
    <p>About ${dateAndTrip(state, d)}.</p>
    <p>This practice copy has no messages. In Waypoint, you write to your guide here.</p>`);
}

function mySeats({ state, me, render }) {
  const own = (list) => state[list].filter((x) => x.traveller === me.id);
  const line = (x, words, to) => html`<li>${dateAndTrip(state, departureOf(state, x))}: ${words} <a href="${to}">${to.startsWith('/bookings') ? 'See it' : 'Pay for it'}</a></li>`;
  const holds = own('holds').filter((h) => holdEnds(h) > Date.parse(state.now));
  const lines = [
    ...holds.map((h) => line(h, `held for you until ${stamp(holdEnds(h), 'Europe/London')}.`, `/holds/${h.id}`)),
    ...own('checkouts').map((c) => line(c, 'not paid for yet.', `/checkouts/${c.id}`)),
    ...own('bookings').map((b) => line(b, 'booked.', `/bookings/${b.id}`)),
  ];
  return render('Your seats', html`
    ${brand}
    ${back('/trips', 'Trips')}
    <h1>Your seats</h1>
    ${lines.length ? html`<ul class="plain">${lines}</ul>` : html`<p>None yet.</p>`}`);
}
