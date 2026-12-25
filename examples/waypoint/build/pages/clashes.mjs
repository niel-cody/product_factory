// The guide's clashes, and "This is my Waypoint booking".
import { clashesOf, isClash } from '../lib/clashes.mjs';
import { allOver, bookingsOn, busyAtHome, busyCalendars, busyWords, calendarsOf, closedByCalendar, dateOf, departuresOf, holdEnds, hoursOf, isClosed, listBusy, liveHolds, markedOver, seatsBooked, seatWords, tripOf } from '../lib/departures.mjs';
import { isMarked } from '../lib/entries.mjs';
import { html } from '../lib/html.mjs';
import { checkedBy, failingOver, markAsOwn, nameOf, undoMark } from '../lib/sync.mjs';
import { stamp } from '../lib/time.mjs';
import { back, brand, dateAndTrip, facts } from './parts.mjs';
import { guideOnly, ownDeparture } from './who.mjs';

export const routes = {
  'GET /clashes': guideOnly(clashList),
  'GET /clashes/:id/changed': ownDeparture(changedPage),

  'POST /clashes/:id/own': ownDeparture(({ state, form, redirect }, d) => {
    const busy = heldOver(state, d, form.get('busy'));
    // A read may have taken the busy time, or the clash, away since the page was opened.
    if (!busy || !(isMarked(busy, d) || isClash(state, d))) return redirect('/clashes?gone=1');
    markAsOwn(state, d, busy);
    return redirect(`/clashes?marked=${busy.id}&on=${d.id}`);
  }),
  'POST /clashes/:id/undo': ownDeparture(({ state, form, redirect }, d) => {
    const busy = heldOver(state, d, form.get('busy'));
    const page = form.get('from') === 'clashes' ? '/clashes' : '/guide';
    if (!busy) return redirect(page);
    undoMark(state, d, busy);
    return redirect(`${page}?undone=${busy.id}&on=${d.id}${page === '/guide' ? `#${d.id}` : ''}`);
  }),
};

const heldOver = (state, d, id) => calendarsOf(state, d.guideId).flatMap((c) => allOver(state, c, d)).find((b) => b.id === id);
const label = (state, busy, d) => `${dateOf(d)}, ${busyWords(state, busy, d)}`;
export const countClashes = (n) => `${n} ${n === 1 ? 'clash' : 'clashes'}`;

// ---- The list --------------------------------------------------------------------------------

function clashList({ state, me, query, render }) {
  const clashes = clashesOf(state, me.id);
  const waiting = departuresOf(state, me.id).filter((d) => isWaiting(state, d));
  const title = `${clashes.length ? countClashes(clashes.length) : 'No clashes'}${waiting.length ? ' left' : ''}`;
  return render(title, html`
    ${brand}
    ${back('/guide', 'Guide calendar')}
    <h1>${title}</h1>
    ${markedAlert(state, me, query)}
    ${undoneAlert(state, me, query)}
    ${clashes.length ? html`${query.size ? '' : html`<p>These departures take no new bookings. Waypoint cancels nothing.</p>`}
    <div class="how">
    <p>Is a busy time just your Waypoint booking, copied into your calendar? Mark it. A seat you are holding counts too. <strong>Marking puts the departure back on sale.</strong></p>
    <p>If it is anything else, leave it. The bookings and any held seat stand, and the departure stays closed to new ones.</p>
    </div>` : waiting.length ? '' : html`<p>No booking or held seat is on a date your calendar shows as busy.</p>`}
    ${clashes.map((d) => clashSection(state, me, d))}
    ${waiting.length ? html`<h2>Waiting to open</h2>${waiting.map((d) => waitingSection(state, me, d))}` : ''}`);
}

// Every busy time over it is marked, and no read has opened it yet.
const isWaiting = (state, d) => closedByCalendar(d) && !busyCalendars(state, d).length && markedOver(state, d).length > 0;

// "opens by 19:05", or what it waits for instead. Only a read that works opens a departure.
export function whenItOpens(state, d) {
  if (d.closedByHand) return 'stays closed until you reopen it';
  const failing = failingOver(state, d);
  return failing.length ? `opens once we can read ${failing.map((c) => nameOf(state, c)).join(' and ')} again` : `opens by ${checkedBy(state, d)}`;
}

function markedAlert(state, me, query) {
  if (query.has('gone')) return html`<div class="alert" role="status"><p><strong>Nothing was marked.</strong> Your calendar has changed since you opened that page.</p></div>`;
  const { d, busy } = asked(state, me, query, 'marked');
  if (!busy || !isMarked(busy, d)) return '';
  const others = busyCalendars(state, d);
  const several = calendarsOf(state, me.id).length > 1;
  const failing = failingOver(state, d);
  const next = others.length ? `${others.map((x) => `${several ? nameOf(state, x.calendar) : 'Your calendar'} is also busy ${listBusy(state, x.busy, d)}`).join(', and ')}, so this departure is still closed.`
    : !isClosed(d) ? 'The departure is open.'
    : d.closedByHand ? 'You closed this departure by hand too, so it stays closed until you reopen it.'
    : failing.length ? `It goes back on sale once we can read ${failing.map((c) => nameOf(state, c)).join(' and ')} again, if nothing else closes it.`
    : `It goes back on sale by ${checkedBy(state, d)}, when we next read your calendar${several ? 's' : ''}, if nothing else closes it.`;
  return html`<div class="alert" role="status">
      <p><strong>Marked: ${label(state, busy, d)}.</strong> ${next}</p>
    </div>`;
}

export function undoneAlert(state, me, query) {
  const { d, busy } = asked(state, me, query, 'undone');
  if (!busy || isMarked(busy, d)) return '';
  return html`<div class="alert" role="status">
      <p><strong>No longer marked: ${label(state, busy, d)}.</strong> ${isClosed(d) ? 'The departure stays closed.' : `The departure closes by ${checkedBy(state, d)}, when we next check it.`}</p>
    </div>`;
}

// The departure and busy time an address speaks of, if the guide still has them.
function asked(state, me, query, name) {
  const d = departuresOf(state, me.id).find((x) => x.id === query.get('on'));
  return { d, busy: d && query.has(name) && heldOver(state, d, query.get(name)) };
}

// ---- One departure ---------------------------------------------------------------------------

export const markButton = (state, busy, d) => html`<form method="post" action="/clashes/${d.id}/own"><button class="btn second" name="busy" value="${busy.id}">This is my Waypoint booking<span class="vh">, ${label(state, busy, d)}</span></button></form>`;

export const undoButton = (state, busy, d, from) => html`<form class="inline" method="post" action="/clashes/${d.id}/undo"><input type="hidden" name="from" value="${from}"><button class="linkish" name="busy" value="${busy.id}">Undo<span class="vh"> the mark on ${busyWords(state, busy, d)}, ${dateOf(d)}</span></button></form>`;

const markedNote = (state, busy, d) => html` <span class="sub">Marked as your Waypoint booking. ${undoButton(state, busy, d, 'clashes')}</span>`;

function busyFact(state, me, d, calendar, busy) {
  const home = busyAtHome(state, busy, d);
  const several = calendarsOf(state, me.id).length > 1;
  return ['Calendar busy', html`${busyWords(state, busy, d)}${home ? html` <span class="sub">${home}</span>` : ''}${several ? html` <span class="sub">${nameOf(state, calendar)}</span>` : ''}${isMarked(busy, d) ? markedNote(state, busy, d) : ''}`];
}
const seatsFact = (state, me, d) => {
  const holds = liveHolds(state, d);
  return ['Seats', `${seatWords(state, d)}${holds.length ? ` until ${stamp(Math.min(...holds.map(holdEnds)), me.zone)}` : ''}`];
};
// Every busy time over a departure, marked or not, each with its calendar.
const everyBusy = (state, d) => calendarsOf(state, d.guideId).flatMap((calendar) => allOver(state, calendar, d).map((busy) => ({ calendar, busy })));
const seatsLink = (state, d) => html`<p class="act"><a href="/departures/${d.id}">See the ${bookingsOn(state, d).length ? 'bookings' : 'held seat'} for ${dateOf(d)}</a></p>`;

function clashSection(state, me, d) {
  const all = everyBusy(state, d);
  const left = all.filter(({ busy }) => !isMarked(busy, d)).length;
  return html`
    <section class="clash" id="clash-${d.id}">
      <h2>${dateAndTrip(state, d)}</h2>
      ${facts([
        ['Departure', hoursOf(state, d)],
        seatsFact(state, me, d),
        left < all.length && ['State', `Closed, ${left} busy ${left === 1 ? 'time' : 'times'} left to decide`],
      ])}
      ${all.map(({ calendar, busy }) => html`
      ${facts([busyFact(state, me, d, calendar, busy)])}
      ${busy.asked?.includes(d.id) ? html`<p>You marked a busy time here as your own booking. Your calendar has since changed, so the departure is closed.</p>` : ''}
      ${isMarked(busy, d) ? '' : markButton(state, busy, d)}`)}
      ${liveHolds(state, d).length ? html`<p>Held seats can still be paid for.</p>` : ''}
      ${seatsLink(state, d)}
    </section>`;
}

function waitingSection(state, me, d) {
  return html`
    <section class="clash" id="clash-${d.id}">
      <h3>${dateAndTrip(state, d)}</h3>
      ${facts([
        ['Departure', hoursOf(state, d)],
        seatsFact(state, me, d),
        ['State', `Closed, ${whenItOpens(state, d)}`],
        ...everyBusy(state, d).map(({ calendar, busy }) => busyFact(state, me, d, calendar, busy)),
      ])}
    </section>`;
}

// ---- A marked time that has changed ----------------------------------------------------------

// The one busy time left to decide, when the guide marked it before and it has changed since.
export function changedMark(state, d) {
  const left = busyCalendars(state, d).flatMap(({ calendar, busy }) => busy.map((b) => ({ calendar, busy: b })));
  return isClash(state, d) && left.length === 1 && left[0].busy.asked?.includes(d.id) ? left[0] : null;
}

function changedPage({ state, me, render, redirect }, d) {
  const changed = changedMark(state, d);
  if (!changed) return redirect('/clashes');
  const booked = seatsBooked(state, d);
  const stand = booked ? `The ${booked === 1 ? 'booking stands' : `${booked} bookings stand`}` : 'The held seat stands';
  const opens = whenItOpens(state, d);
  return render('Is this still your Waypoint booking?', html`
    ${brand}
    ${back('/guide', 'Guide calendar')}
    <h1>Is this still your Waypoint booking?</h1>
    <p>You marked this busy time as your own booking. It has since changed in your calendar, so the departure is closed.</p>
    ${facts([
      ['Trip', tripOf(state, d).name],
      ['Departure', `${dateOf(d)}, ${hoursOf(state, d)}`],
      busyFact(state, me, d, changed.calendar, changed.busy),
      seatsFact(state, me, d),
      ['State', d.closedByHand ? 'Closed by you' : 'Closed'],
    ])}
    <p>Mark it again and the departure ${opens.replace(/^opens/, 'goes back on sale')}. If it is anything else, leave it. ${stand}, and the departure stays closed.</p>
    ${markButton(state, changed.busy, d)}
    ${seatsLink(state, d)}`);
}
