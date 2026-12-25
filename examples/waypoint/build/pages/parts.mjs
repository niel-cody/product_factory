// Parts of a page that more than one kind of person sees.
import { html } from '../lib/html.mjs';
import { byStart, hasEnded, hoursOf, seatWords, tripOf, dateOf } from '../lib/departures.mjs';
import { dayName, dayNumber, monthName } from '../lib/time.mjs';

export const brand = html`<p class="brand">Waypoint</p>`;
export const SLOW = 'Some calendars take a few hours to show changes.';
export const back = (to, words) => html`<p class="back"><a href="${to}">${words}</a></p>`;
export const facts = (rows) => html`<dl class="facts">${rows.filter(Boolean).map(([name, value]) => html`
      <div><dt>${name}</dt><dd>${value}</dd></div>`)}
    </dl>`;

export const upcoming = (state, departures) => departures.filter((d) => !hasEnded(state, d)).sort(byStart(state));

const dateBlock = (d) => html`<span class="date"><span class="dow">${dayName(d.date)}</span> <span class="num">${dayNumber(d.date)}</span><span class="vh"> ${monthName(d.date)}</span></span>`;

// Departures under a heading for each month. row(d) gives { open, what, state, action, more }.
export function departureList(departures, row) {
  const months = Map.groupBy(departures, (d) => `${monthName(d.date)} ${d.date.slice(0, 4)}`);
  return [...months].map(([month, list], i) => html`
    <h2 class="month"${i ? '' : html` id="departures"`}>${month}</h2>
    <ul class="deps">${list.map((d) => {
      const r = row(d);
      return html`
      <li class="dep ${r.open ? 'is-open' : 'is-closed'}" id="${d.id}">
        ${dateBlock(d)}
        <span class="what">${r.what}</span>
        <span class="state">${r.state}</span>
        ${r.action ?? ''}${r.more?.length ? html`
        <span class="more">${r.more.map((line) => html`<span class="why">${line}</span>`)}</span>` : ''}
      </li>`;
    })}
    </ul>`);
}

// Departures with something to tick beside each. row(d) gives { what, more }.
export const pickList = (departures, row) => html`<ul class="deps">${departures.map((d) => {
  const r = row(d);
  return html`
      <li class="dep pick" id="${d.id}">
        ${dateBlock(d)}
        <span class="what">${r.what}</span>
        <span class="more">${r.more}</span>
      </li>`;
})}
    </ul>`;

// "Crib Goch ridge day, 08:30 to 16:30, 2 of 3 booked"
export const tripAndSeats = (state, d, link) => {
  const { name } = tripOf(state, d);
  return html`<strong>${link ? html`<a href="${link}">${name}</a>` : name}</strong><span>${hoursOf(state, d)}, <span class="seats">${seatWords(state, d)}</span></span>`;
};
export const dateAndTrip = (state, d) => `${dateOf(d)}, ${tripOf(state, d).name}`;
