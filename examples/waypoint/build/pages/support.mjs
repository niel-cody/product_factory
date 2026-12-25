// What a support agent sees: every departure, and never a busy time.
import { isSolo } from '../lib/accounts.mjs';
import { html } from '../lib/html.mjs';
import { calendarsOf, closedByCalendar, departuresOf, isClosed } from '../lib/departures.mjs';
import { nameOf } from '../lib/sync.mjs';
import { stamp } from '../lib/time.mjs';
import { brand, departureList, facts, tripAndSeats, upcoming } from './parts.mjs';

const supportOnly = (handler) => (ctx) => (ctx.me?.role === 'support' ? handler(ctx) : ctx.refuse('Only a support agent can open this page.'));

export const routes = {
  'GET /support': supportOnly(({ state, render }) => render('Guides', html`
    ${brand}
    <h1>Guides</h1>
    <ul class="plain">${state.people.filter((p) => p.role === 'guide').map((p) => html`<li><a href="/support/guides/${p.id}">${p.name}</a></li>`)}</ul>`)),

  'GET /support/guides/:id': supportOnly(({ state, params, render, notFound }) => {
    const guide = state.people.find((p) => p.role === 'guide' && p.id === params.id);
    if (!guide) return notFound();
    return render(`Support view of ${guide.name}`, html`
    ${brand}
    <p class="who">Support view of ${guide.name}, ${isSolo(state, guide) ? 'solo guide' : 'guide'}</p>
    <h1>Calendars and departures</h1>
    ${calendarsOf(state, guide.id).map((c) => html`
    <section class="cal">
      <h2>${nameOf(state, c)}</h2>
      ${facts([['Last read', stamp(c.lastRead, guide.zone)]])}
      <p>Only the guide can connect or remove this calendar.</p>
    </section>`)}
    ${departureList(upcoming(state, departuresOf(state, guide.id)), (d) => ({
      open: !isClosed(d),
      what: tripAndSeats(state, d),
      state: !isClosed(d) ? 'Open' : d.closedByHand ? 'Closed by guide' : 'Closed',
      more: closedByCalendar(d) ? ['Busy (connected calendar)'] : [],
    }))}`);
  }),
};
