// What the guide sees and does.
import { isSolo, mayConnect } from '../lib/accounts.mjs';
import { html } from '../lib/html.mjs';
import { clashesOf } from '../lib/clashes.mjs';
import { bookingsOn, busyCalendars, calendarsOf, closedByCalendar, dateOf, departuresOf, hasStarted, holdEnds, hoursOf, isClosed, listBusy, liveHolds, placeOf, seatsLeft, seatWords, tripOf } from '../lib/departures.mjs';
import { checkAtNextTry, checkedBy, closeByHand, connect, failingOver, nameOf, refusalWords, reopenByHand, reopenRefusal } from '../lib/sync.mjs';
import { isDate, isTime, stamp, toWall } from '../lib/time.mjs';
import { countClashes, undoneAlert } from './clashes.mjs';
import { back, brand, dateAndTrip, departureList, facts, SLOW, upcoming } from './parts.mjs';
import { removedAlert } from './removal.mjs';
import { guideRow } from './rows.mjs';
import { guideOnly, invitedOnly, ownDeparture } from './who.mjs';

export const routes = {
  'GET /guide': guideOnly(guideCalendar),

  'GET /calendars': invitedOnly(connectedCalendars),
  'GET /calendars/connect': invitedOnly((ctx) => connectForm(ctx)),
  'POST /calendars': invitedOnly(async (ctx) => {
    const link = (ctx.form.get('link') ?? '').trim();
    const { calendar, problem, why } = await connect(ctx.app, ctx.me, link);
    if (problem) return connectForm(ctx, { link, problem, why });
    return ctx.redirect(calendar.busy.length ? `/guide?connected=${calendar.id}` : `/calendars/${calendar.id}/empty`);
  }),
  'GET /calendars/:id/empty': invitedOnly(connectedEmpty),

  'GET /departures/new': guideOnly((ctx) => departureForm(ctx, null)),
  'POST /departures': guideOnly((ctx) => saveDeparture(ctx, null)),
  'GET /departures/:id/edit': ownDeparture((ctx, d) => departureForm(ctx, d)),
  'POST /departures/:id/edit': ownDeparture((ctx, d) => saveDeparture(ctx, d)),

  'GET /departures/:id': ownDeparture((ctx, d) => departurePage(ctx, d)),
  'POST /departures/:id/close': ownDeparture(({ redirect, state }, d) => {
    closeByHand(state, d);
    return redirect(`/guide#${d.id}`);
  }),
  // Anyone can send this request, so it answers everyone. Only the guide has a button for it.
  'POST /departures/:id/reopen': (ctx) => {
    const { app, state, me, params, redirect } = ctx;
    const d = state.departures.find((x) => x.id === params.id);
    if (!d) return ctx.notFound();
    const isTheirs = me?.id === d.guideId;
    const refusal = isTheirs ? (isClosed(d) ? reopenByHand(state, d) : null) : reopenRefusal(state, d);
    app.store.log(`${d.id} ${refusal || !isTheirs ? 'reopen refused' : 'reopened by hand'}`);
    if (isTheirs) return refusal ? departurePage(ctx, d, { refusal, status: 409 }) : redirect(`/guide#${d.id}`);
    return ctx.refuse(refusal ? refusalWords(state, refusal) : 'Only the guide can reopen this departure.');
  },
  'POST /departures/:id/holds': ownDeparture(holdSeat),
};

// ---- The guide calendar ----------------------------------------------------------------------

function guideCalendar({ state, me, query, render }) {
  const calendars = calendarsOf(state, me.id);
  const justConnected = calendars.find((c) => c.id === query.get('connected'));
  return render('Guide calendar', html`
    ${brand}
    <h1>Guide calendar</h1>
    ${justConnected?.firstRead ? connectedAlert(state, justConnected) : ''}
    ${savedAlert(state, me, query)}
    ${undoneAlert(state, me, query)}
    ${removedAlert(state, me, query)}
    ${addedAlert(state, me, query)}
    ${calendars.filter((c) => !c.lastTry.worked).map((c) => failedNotice(state, me, c))}
    ${calendars.length ? readLines(state, me, calendars) : mayConnect(state, me) ? offer : ''}
    ${departureList(upcoming(state, departuresOf(state, me.id)), (d) => guideRow(state, d))}
    ${state.trips.some((t) => t.guideId === me.id) ? html`<p><a class="btn second" href="/departures/new">List a departure</a></p>` : html`<p>You have no trips yet, so no departures to list.</p>`}
    ${isSolo(state, me) ? html`<p class="act"><a href="/second-guide">Add a second guide</a></p>` : ''}`);
}

function addedAlert(state, me, query) {
  const added = state.people.find((p) => p.id === query.get('added') && p.account === me.id);
  return added && html`<div class="alert" role="status"><p><strong>${added.name} is now a guide on your account.</strong></p></div>`;
}

const offer = html`<div class="offer">
      <p>Keep your real calendar somewhere else? Connect it, and Waypoint closes the departures it overlaps. This is optional.</p>
      <a class="btn" href="/calendars/connect">Connect a calendar</a>
    </div>`;

function connectedAlert(state, calendar) {
  const { closed } = calendar.firstRead;
  const clashes = clashesOf(state, calendar.guideId);
  const among = clashes.filter((d) => closed.includes(d.id)).length;
  return html`<div class="alert" role="status">
      <p><strong>Calendar connected. ${closed.length || 'No'} ${closed.length === 1 ? 'departure' : 'departures'} closed.</strong>${among ? ` ${among} of them ${among === 1 ? 'has' : 'have'} bookings or a held seat.` : ''}</p>
      ${clashes.length ? html`<a class="btn" href="/clashes">See ${countClashes(clashes.length)}</a>` : ''}
    </div>`;
}

// From the first try that fails until one works.
const failedNotice = (state, me, c) => html`<div class="error" role="status">
      <p><strong>We could not read ${nameOf(state, c)}.</strong> Last read ${stamp(c.lastRead, me.zone)}. Anything you have added since will not close a departure. We keep trying. Until it works, close dates here by hand.</p>
      <p class="act"><a href="/calendars">See connected calendars</a></p>
    </div>`;

function readLines(state, me, calendars) {
  const one = calendars.length === 1;
  const read = calendars.filter((c) => c.lastTry.worked);
  const all = read.length === calendars.length;
  return html`<div class="read">
      ${read.length ? html`<p>${read.map((c) => html`<strong>${one ? 'Your calendar' : nameOf(state, c)} last read ${stamp(c.lastRead, me.zone)}.</strong> ${all ? 'The latest try worked. ' : ''}`)}${SLOW}${all ? html` <a href="/calendars">Connected calendars</a>` : ''}</p>` : ''}
      <p>Taken a booking by phone? Close the date here now, and put it in your own calendar too. <a href="#departures">Go to the dates</a></p>
      <p>A date you close by hand stays closed until you reopen it.</p>
    </div>`;
}

// After a departure is listed or changed: what happens next, and by when.
function savedAlert(state, me, query) {
  const d = departuresOf(state, me.id).find((x) => x.id === (query.get('saved') ?? query.get('listed')));
  if (!d) return '';
  const date = dateOf(d);
  const what = query.has('listed') ? `Listed. ${dateAndTrip(state, d)}.`
    : d.startWas ? `Saved. ${date} now starts at ${d.start}.` : `Saved. ${date} now runs ${hoursOf(state, d)}, from ${placeOf(state, d).name}.`;
  const by = d.toCheck?.length && checkedBy(state, d);
  const next = d.closedByHand ? 'It stays closed until you reopen it.'
    : !by ? ''
    : failingOver(state, d).length ? `It stays closed until we can read ${failingOver(state, d).map((c) => nameOf(state, c)).join(' and ')} again. If your calendar is clear at the new time, it opens then.`
    : closedByCalendar(d) ? `It stays closed for now. If your calendar is clear at the new time, it opens by ${by}, when we next read it.`
    : `It can ${query.has('listed') ? 'now' : 'still'} be booked. If your calendar is busy at the new time, it closes by ${by}, when we next read it.`;
  return html`<div class="alert" role="status">
      <p><strong>${what}</strong> ${next}</p>
    </div>`;
}

// ---- Connecting ------------------------------------------------------------------------------

function connectForm({ render }, refused) {
  const nothing = refused?.problem === 'nothing';
  const partly = refused?.problem === 'not all of it';
  return render('Connect your calendar', html`
    ${brand}
    ${back('/guide', 'Guide calendar')}
    <h1>Connect your calendar</h1>
    <form method="post" action="/calendars">
    <div class="field">
      <label for="link">Your calendar's link</label>
      <input id="link" name="link" type="text" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" value="${refused?.link ?? ''}"${refused ? html` aria-invalid="true" autofocus` : ''} aria-describedby="${refused ? 'link-error ' : ''}link-help">
      ${refused ? html`<p class="error" id="link-error" role="alert">${nothing
        ? html`<strong>We could not open that link.</strong> Check it and try again.`
        : partly ? html`<strong>We could not read all of this calendar.</strong> It has ${refused.why}. Nothing was saved.`
        : html`<strong>We could not read this link.</strong> It opens ${refused.problem === 'web page' ? 'a web page, not a calendar' : 'something that is not a calendar'}. Nothing was saved.`}</p>` : ''}
      ${partly ? html`<div class="help" id="link-help">
        <p>If we missed an entry, a date you have taken could stay on sale. Change that entry in your calendar and try again, or close dates here by hand.</p>
      </div>` : refused && !nothing ? html`<div class="help" id="link-help">
        <p>You may have copied the address of the page your calendar is on. Look instead for:</p>
        <ul class="plain">
          <li>a link called private, secret or subscribe</li>
          <li>one that ends in .ics</li>
        </ul>
        <p>A link for inviting people to your calendar will not work.</p>
      </div>` : html`<div class="help" id="link-help">
        <p>To find it:</p>
        <ol class="plain">
          <li>Open your calendar in a web browser. Phone apps often leave the link out.</li>
          <li>Open the settings for that one calendar.</li>
          <li>Look under sharing or publishing.</li>
          <li>Copy the link that ends in .ics.</li>
        </ol>
        <p>A spreadsheet or a paper diary will not work.</p>
      </div>`}
    </div>
    <div class="terms">
      <h2>What we keep</h2>
      <p>We keep two things.</p>
      <ul class="plain">
        <li>Your calendar's link, when you are busy, which times are tentative and which you mark as Waypoint bookings: until each time ends, or you remove the calendar.</li>
        <li>How often and when your calendar closes a departure, and how often only for a tentative time: until 30 June 2027, even if you remove it.</li>
      </ul>
    </div>
    <p><button class="btn" data-wait="Reading your calendar">Connect calendar</button></p>
    <p role="status" class="vh" id="wait"></p>
    </form>`, refused ? 422 : 200);
}

function connectedEmpty({ state, me, params, render, notFound }) {
  const calendar = calendarsOf(state, me.id).find((c) => c.id === params.id);
  if (!calendar) return notFound();
  const [date, time] = stamp(calendar.connectedAt, me.zone).split(', ');
  return render('Connected, but no busy times found', html`
    ${brand}
    ${back('/guide', 'Guide calendar')}
    <h1>Connected, but no busy times found</h1>
    <p>We read ${nameOf(state, calendar)} on ${date} at ${time}. It shows no busy times, so no departures closed.</p>
    <p>If you expected some, you may have pasted the link to a different calendar. ${SLOW}</p>
    <form method="post" action="/calendars/${calendar.id}/remove"><input type="hidden" name="do" value="remove"><button class="btn" name="another" value="1">Remove it and paste another link</button></form>
    <p><a class="btn second" href="/calendars">Keep this calendar</a></p>`);
}

function connectedCalendars({ state, me, render }) {
  const calendars = calendarsOf(state, me.id);
  return render('Connected calendars', html`
    ${brand}
    ${back('/guide', 'Guide calendar')}
    <h1>Connected calendars</h1>
    <p>Waypoint reads each calendar every 30 minutes.</p>
    ${calendars.map((c) => html`
    <section class="cal" id="${c.id}">
      <h2>${nameOf(state, c)}</h2>
      ${facts([
        ['Connected', stamp(c.connectedAt, me.zone).split(',')[0]],
        ['Last read', stamp(c.lastRead, me.zone)],
        ['Latest try', c.lastTry.worked ? 'Worked' : `Did not work, ${stamp(c.lastTry.at, me.zone).split(', ')[1]}`],
      ])}
      ${c.lastTry.worked ? '' : html`<div class="error">
        <p><strong>We keep trying.</strong> Departures it closed stay closed. New busy times will not close anything, so close those dates by hand until it works.</p>
      </div>
      <p>If the link has changed, connect the new one first, then remove this one. That way nothing reopens by mistake.</p>`}
      <p>${SLOW}</p>
      ${c.lastTry.worked ? '' : html`<p><a class="btn second" href="/calendars/connect">Connect a new link</a></p>`}
      <p class="act"><a href="/calendars/${c.id}/remove">Remove ${nameOf(state, c)}</a></p>
    </section>`)}
    <p><a class="btn second" href="/calendars/connect">${calendars.length ? 'Connect another calendar' : 'Connect a calendar'}</a></p>`);
}

// ---- One departure ---------------------------------------------------------------------------

function departurePage({ state, me, render }, d, { problem, refusal, status = 200 } = {}) {
  const busy = closedByCalendar(d) ? busyCalendars(state, d) : [];
  const canHold = !hasStarted(state, d) && seatsLeft(state, d) > 0;
  const title = dateAndTrip(state, d);
  const which = html`<span class="vh"> ${title}</span>`;
  return render(title, html`
    ${brand}
    ${back('/guide', 'Guide calendar')}
    <h1>${title}</h1>
    ${facts([
      ['Departure', `${dateOf(d)}, ${hoursOf(state, d)}`],
      ...busy.map((b) => ['Calendar busy', listBusy(state, b.busy, d)]),
      ['Seats', seatWords(state, d)],
      ['State', !isClosed(d) ? 'Open' : d.closedByHand ? 'Closed by you' : 'Closed'],
    ])}
    ${!isClosed(d) ? html`<form method="post" action="/departures/${d.id}/close"><button class="btn second">Close${which}</button></form>` : ''}
    ${isClosed(d) ? html`<form method="post" action="/departures/${d.id}/reopen"><button class="btn second">Reopen${which}</button></form>` : ''}
    ${refusal ? html`<div class="error" id="refusal" role="alert">
      <p>${refusalWords(state, refusal)}</p>
      ${refusal.waiting ? '' : html`<p>We next ${refusal.busy.every((c) => c.lastTry.worked) ? 'read' : 'try to read'} ${refusal.busy.length > 1 ? 'them' : 'it'} by ${refusal.by}. ${SLOW}</p>`}
    </div>` : ''}
    <p class="act"><a href="/departures/${d.id}/edit">Change this departure</a></p>
    <h2>Bookings and held seats</h2>
    ${seatLists(state, me, d)}
    ${problem ? html`<p class="error" role="alert">${problem}</p>` : ''}
    ${canHold ? html`<form method="post" action="/departures/${d.id}/holds">
      <div class="field">
        <label for="traveller">Hold a seat for</label>
        <select id="traveller" name="traveller">${state.people.filter((p) => p.role === 'traveller').map((p) => html`<option value="${p.id}">${p.name}</option>`)}</select>
        <p class="help">A held seat is kept for 48 hours. The traveller can pay for it until then.</p>
      </div>
      <p class="first"><button class="btn second">Hold a seat</button></p>
    </form>` : ''}`, status);
}

function seatLists(state, me, d) {
  const name = (id) => state.people.find((p) => p.id === id)?.name;
  const seats = (n) => `${n} ${n === 1 ? 'seat' : 'seats'}`;
  const lines = [
    ...bookingsOn(state, d).map((b) => `${name(b.traveller)}, ${seats(b.seats)}, booked`),
    ...liveHolds(state, d).map((h) => `${name(h.traveller)}, ${seats(h.seats)}, held until ${stamp(holdEnds(h), me.zone)}`),
  ];
  return lines.length ? html`<ul class="plain">${lines.map((l) => html`<li>${l}</li>`)}</ul>` : html`<p>None yet.</p>`;
}

// Works on a closed departure too, as it does today after a close by hand.
function holdSeat(ctx, d) {
  const { app, state, form, redirect } = ctx;
  const traveller = state.people.find((p) => p.role === 'traveller' && p.id === form.get('traveller'));
  if (!traveller) return departurePage(ctx, d, { problem: 'Choose a traveller.', status: 422 });
  if (hasStarted(state, d)) return departurePage(ctx, d, { problem: 'This departure has started.', status: 409 });
  if (seatsLeft(state, d) < 1) return departurePage(ctx, d, { problem: 'No seat is free on this departure.', status: 409 });
  state.holds.push({ id: app.store.newId('hold'), departureId: d.id, traveller: traveller.id, seats: 1, heldAt: state.now });
  app.store.log(`seat held on ${d.id}`);
  return redirect(`/departures/${d.id}`);
}

// ---- Listing and changing --------------------------------------------------------------------

// One form for both. d is null when the departure is new. typed is what the guide last sent, when it was refused,
// and wrong is the field to change: { field, problem }.
function departureForm({ state, me, query, render }, d, { typed, wrong } = {}) {
  const trips = state.trips.filter((t) => t.guideId === me.id);
  const start = d ?? { ...trips[0], start: '09:00', date: '' };
  const value = typed ?? { trip: start.tripId, date: start.date, start: start.start, days: start.days, hours: start.minutes / 60, place: start.place };
  const wanted = query.get('start');
  if (!typed && d && isTime(wanted ?? '')) value.start = wanted;
  const title = d ? `Change ${dateAndTrip(state, d)}` : 'List a departure';
  // The words come before the field, so that both are in sight when the page is zoomed in.
  const error = (name) => (wrong?.field === name ? html`<p class="error" id="${name}-error" role="alert">${wrong.problem}</p>` : '');
  const marked = (name) => (wrong?.field === name ? html` aria-invalid="true" aria-describedby="${name}-error" autofocus` : '');
  const input = (name, label, type, more = '') => html`<div class="field"><label for="${name}">${label}</label>${error(name)}<input id="${name}" name="${name}" type="${type}" value="${value[name]}" required${more}${marked(name)}></div>`;
  const select = (name, label, options) => html`<div class="field"><label for="${name}">${label}</label>${error(name)}
      <select id="${name}" name="${name}"${marked(name)}>${options.map(([id, words]) => html`<option value="${id}"${id === value[name] ? html` selected` : ''}>${words}</option>`)}</select></div>`;
  return render(title, html`
    ${brand}
    ${back(d ? `/departures/${d.id}` : '/guide', d ? tripOf(state, d).name : 'Guide calendar')}
    <h1>${title}</h1>
    <form method="post" action="${d ? `/departures/${d.id}/edit` : '/departures'}">
      ${d ? '' : select('trip', 'Trip', trips.map((t) => [t.id, t.name]))}
      ${input('date', 'Date', 'date')}
      ${input('start', 'Start time, at the meeting point', 'time')}
      ${input('days', 'Days', 'number', html` min="1" max="30"`)}
      ${input('hours', 'Hours each day', 'number', html` min="0.25" max="24" step="0.25"`)}
      ${select('place', 'Meeting point', Object.entries(state.places).map(([id, p]) => [id, p.name]))}
      <p class="first"><button class="btn">${d ? 'Save' : 'List it'}</button></p>
    </form>`, wrong ? 422 : 200);
}

function saveDeparture(ctx, d) {
  const { app, state, me, form, redirect } = ctx;
  const typed = Object.fromEntries(form);
  const refuse = (field, problem) => departureForm(ctx, d, { typed: { trip: '', date: '', start: '', days: '', hours: '', place: '', ...typed }, wrong: { field, problem } });
  const trip = d ? tripOf(state, d) : state.trips.find((t) => t.guideId === me.id && t.id === typed.trip);
  const [days, minutes] = [Number(typed.days), Math.round(Number(typed.hours) * 60)];
  if (!trip) return refuse('trip', 'Choose one of your trips.');
  if (!isDate(typed.date ?? '')) return refuse('date', 'Enter a date.');
  if (!isTime(typed.start ?? '')) return refuse('start', 'Enter a start time.');
  if (!Number.isInteger(days) || days < 1 || days > 30) return refuse('days', 'Enter the number of days, from 1 to 30.');
  if (!(minutes >= 15 && minutes <= 1440)) return refuse('hours', 'Enter the hours each day, from 0.25 to 24.');
  if (!Object.hasOwn(state.places, typed.place ?? '')) return refuse('place', 'Choose a meeting point.');
  const nowThere = toWall(Date.parse(state.now), state.places[typed.place].zone);
  if (typed.date < nowThere.slice(0, 10)) return refuse('date', 'Choose a date that has not passed.');
  if (`${typed.date}T${typed.start}:00` <= nowThere) return refuse('start', 'Choose a start time that has not passed.');

  const changes = { date: typed.date, start: typed.start, days, minutes, place: typed.place };
  if (d) {
    const same = Object.entries(changes).every(([k, v]) => d[k] === v);
    if (same) return redirect(`/departures/${d.id}`);
    // The start it had when it was last checked, however often it changes before the next read.
    const startBefore = d.toCheck?.length ? d.startWas ?? d.start : d.start;
    Object.assign(d, changes, { startWas: startBefore === typed.start ? null : startBefore });
    checkAtNextTry(state, d);
    app.store.log(`${d.id} changed`);
    return redirect(`/guide?saved=${d.id}#${d.id}`);
  }
  const listed = { id: app.store.newId('dep'), guideId: me.id, tripId: trip.id, seats: trip.seats, ...changes, closedByHand: false, closedBy: {} };
  state.departures.push(listed);
  checkAtNextTry(state, listed);
  app.store.log(`${listed.id} listed`);
  return redirect(`/guide?listed=${listed.id}#${listed.id}`);
}
