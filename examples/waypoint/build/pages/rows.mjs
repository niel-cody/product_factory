// One line of the guide calendar: a departure, why it is closed, and what the guide can do about it.
import { clashesOf } from '../lib/clashes.mjs';
import { busyCalendars, busyWords, calendarsOf, closedByCalendar, dateOf, isClosed, listBusy, markedOver } from '../lib/departures.mjs';
import { html } from '../lib/html.mjs';
import { checkedBy, nameOf } from '../lib/sync.mjs';
import { stamp } from '../lib/time.mjs';
import { changedMark, undoButton, whenItOpens } from './clashes.mjs';
import { dateAndTrip, tripAndSeats } from './parts.mjs';

export function guideRow(state, d) {
  const open = !isClosed(d);
  const date = dateOf(d);
  const more = busyLines(state, d);
  const marked = markedOver(state, d);
  const waiting = closedByCalendar(d) && !busyCalendars(state, d).length;
  if (closedByCalendar(d) && !d.closedByHand && d.closedAt) more.push(`Closed ${stamp(d.closedAt, guideZone(state, d))}`);
  if (open && d.openedAt) more.push(`Opened ${stamp(d.openedAt, guideZone(state, d))}`);
  if (d.toCheck?.length && d.startWas) more.push(`Start changed from ${d.startWas}.`);
  if (waiting && marked.length && !d.toCheck?.length && !d.closedByHand) {
    more.push(html`<b>${capital(whenItOpens(state, d))}.</b>`);
  } else if (d.toCheck?.length || waiting) {
    more.push(html`<b>We check it by ${checkedBy(state, d)}.</b>${d.toCheck?.length && d.startWas ? html` <a href="/departures/${d.id}/edit?start=${d.startWas}">Change it back to ${d.startWas}</a>` : ''}`);
  } else if (d.closedByHand && calendarsOf(state, d.guideId).length && !busyCalendars(state, d).length) {
    more.push(marked.length ? 'Your calendar is otherwise clear.' : 'Your calendar is clear.');
  }
  const alone = marked.length === 1 && !busyCalendars(state, d).length;
  for (const b of marked) more.push(html`${alone ? 'Marked' : `${busyWords(state, b, d)} is marked`} as your Waypoint booking. ${undoButton(state, b, d, 'guide')}`);
  if (clashesOf(state, d.guideId).includes(d)) more.push(html`<b class="tag">Clash</b> <a href="${changedMark(state, d) ? `/clashes/${d.id}/changed` : `/clashes#clash-${d.id}`}">Decide on ${date}</a>`);
  if (d.closedByHand && !closedByCalendar(d)) more.push(html`<form method="post" action="/departures/${d.id}/reopen"><button class="linkish">Reopen ${date}</button></form>`);
  return {
    open,
    what: tripAndSeats(state, d, `/departures/${d.id}`),
    state: open ? 'Open' : d.closedByHand ? 'Closed by you' : 'Closed',
    action: open && html`<form method="post" action="/departures/${d.id}/close"><button class="close linkish">Close<span class="vh"> ${dateAndTrip(state, d)}</span></button></form>`,
    more,
  };
}

const capital = (s) => s[0].toUpperCase() + s.slice(1);
const guideZone = (state, d) => state.people.find((p) => p.id === d.guideId).zone;

// "Your calendar is busy 12:00 to 14:00", or one line for each calendar, by name, when there are several.
function busyLines(state, d) {
  if (!closedByCalendar(d)) return [];
  const one = calendarsOf(state, d.guideId).length === 1;
  return busyCalendars(state, d).map(({ calendar, busy }) =>
    `${one ? 'Your calendar' : nameOf(state, calendar)} is ${d.closedByHand ? 'also ' : ''}busy ${listBusy(state, busy, d)}`);
}
