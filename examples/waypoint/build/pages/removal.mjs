// Removing a calendar, and adding a second guide, which removes them all. Both show first what goes back on sale.
import { isSolo, mayConnect } from '../lib/accounts.mjs';
import { inPilot } from '../lib/counts.mjs';
import { allOver, busyOver, calendarsOf, dateOf, departuresOf, hoursOf, listBusy } from '../lib/departures.mjs';
import { html } from '../lib/html.mjs';
import { afterRemoval, removeCalendars } from '../lib/removal.mjs';
import { checkedBy, nameOf } from '../lib/sync.mjs';
import { back, brand, dateAndTrip, departureList, pickList, tripAndSeats, upcoming } from './parts.mjs';
import { guideRow } from './rows.mjs';
import { guideOnly, ONLY_GUIDE_CONNECTS } from './who.mjs';

// Hands the page one of the guide's own calendars. Anyone else is refused, whoever they are.
const ownCalendar = (handler) => (ctx) => {
  const { state, me, params } = ctx;
  const calendar = me?.role === 'guide' && calendarsOf(state, me.id).find((c) => c.id === params.id);
  if (calendar) return handler(ctx, calendar);
  // The guide's own calendar, removed a moment ago, perhaps by pressing twice.
  if (me?.role === 'guide' && mayConnect(state, me) && !state.calendars.some((c) => c.id === params.id)) return ctx.redirect('/calendars');
  return ctx.refuse(ONLY_GUIDE_CONNECTS);
};

export const routes = {
  'GET /calendars/:id/remove': ownCalendar((ctx, calendar) => removePage(ctx, calendar)),
  'POST /calendars/:id/remove': ownCalendar((ctx, calendar) => {
    const name = nameOf(ctx.state, calendar);
    const done = chosen(ctx.form) && removeIfShown(ctx, [calendar]);
    if (!done) return removePage(ctx, calendar, ctx.form);
    if (ctx.form.has('another')) return ctx.redirect('/calendars/connect');
    return ctx.redirect(`/guide?removed=${encodeURIComponent(name)}&${done}`);
  }),

  'GET /second-guide': guideOnly((ctx) => secondGuide(ctx)),
  'POST /second-guide/stop': guideOnly((ctx) => {
    const calendars = calendarsOf(ctx.state, ctx.me.id);
    if (!calendars.length) return ctx.redirect('/second-guide');
    const done = chosen(ctx.form) && removeIfShown(ctx, calendars);
    return done ? ctx.redirect(`/second-guide/stopped?removed=${calendars.length}&${done}`) : secondGuide(ctx, ctx.form);
  }),
  'GET /second-guide/stopped': guideOnly(stoppedPage),
  'POST /second-guide': guideOnly((ctx) => {
    const { app, state, me, form, redirect } = ctx;
    if (!isSolo(state, me)) return redirect('/guide');
    // The calendars go first, so an account never has two guides and a calendar.
    if (calendarsOf(state, me.id).length) return secondGuide(ctx, form);
    const name = (form.get('name') ?? '').trim();
    if (!name || name.length > 80) return nameForm(ctx, 'Enter their name, in 80 letters or fewer.');
    const guide = { id: app.store.newId('guide'), role: 'guide', name, account: me.id, invited: false, zone: me.zone };
    state.people.push(guide);
    app.store.log('second guide added');
    return redirect(`/guide?added=${guide.id}`);
  }),
};

// What the guide was shown of a departure on the list. If it has been moved since, this no longer matches.
const asShown = (state, d) => `${d.id} ${d.date}, ${hoursOf(state, d)}`;

// Removes the calendars, but only if the guide has been shown every date that this puts back on sale. A read, or a
// change to a departure, may have changed the list since. Gives back what to say on the next page, or null when the guide must look again.
function removeIfShown({ app, state, me, form }, calendars) {
  const ids = calendars.map((c) => c.id);
  const shown = new Set(form.getAll('seen').filter(Boolean));
  const now = afterRemoval(state, me.id, ids).reopens;
  if (shown.size !== now.length || now.some((d) => !shown.has(asShown(state, d)))) return null;
  const byHand = form.getAll('close').filter((id) => now.some((d) => d.id === id));
  const opened = removeCalendars(state, app.store.links, me.id, ids, byHand);
  app.store.removed.push(...ids);
  app.store.log(`${ids.join(', ')} removed`);
  return `opened=${opened.length}&hand=${byHand.join(',')}`;
}

// ---- The list --------------------------------------------------------------------------------

// The departures that go back on sale, each with a box to close it by hand. ticked is what the guide last sent.
const willReopen = (state, departures, calendars, ticked) => html`<input type="hidden" name="list" value="shown">${departures.map((d) => html`<input type="hidden" name="seen" value="${asShown(state, d)}">`)}
    ${departures.length ? pickList(departures, (d) => ({
      what: tripAndSeats(state, d),
      more: [html`<span class="why">${whyClosed(state, d, calendars)}</span>`, html`<label for="close-${d.id}"><input type="checkbox" id="close-${d.id}" name="close" value="${d.id}"${ticked?.getAll('close').includes(d.id) ? html` checked` : ''}> Close ${dateOf(d)} by hand</label>`],
    })) : html`<p>None.</p>`}`;

// "calendar.example.com is busy all day, and climbs.example.org 09:00 to 17:00"
function whyClosed(state, d, calendars) {
  const busy = calendars.map((c) => ({ name: nameOf(state, c), busy: busyOver(state, c, d) })).filter((x) => x.busy.length);
  if (busy.length) return busy.map((x, i) => `${x.name} ${i ? '' : 'is busy '}${listBusy(state, x.busy, d)}`).join(', and ');
  return calendars.some((c) => allOver(state, c, d).length) ? 'Marked as your Waypoint booking' : 'Your calendar is clear at the new time';
}

function whyStays(state, { d, others }) {
  if (d.closedByHand) return 'closed by you';
  const busy = others.filter((c) => busyOver(state, c, d).length);
  return busy.length ? whyClosed(state, d, busy) : `we check it by ${checkedBy(state, d)}`;
}

// Enter on a tick box presses its form's first submit button. public/wait.js stops that, so nothing happens. Without
// JavaScript this button is the one pressed, and it only shows the list again. Nothing is removed unless the form says
// do=remove, which comes from the button the guide chooses. (Browsers do not all stop at a disabled button.)
const enterRemovesNothing = html`<button class="vh" tabindex="-1" aria-hidden="true">Show this list again</button>`;
const chosen = (form) => form.get('do') === 'remove';

const listChanged = html`<div class="error" role="alert">
      <p><strong>This list has changed since you opened it.</strong> Nothing has been removed. Check the dates again.</p>
    </div>`;

function removePage({ state, me, render }, calendar, sent) {
  const { reopens, stays } = afterRemoval(state, me.id, [calendar.id]);
  const name = nameOf(state, calendar);
  return render(`Remove ${name}?`, html`
    ${brand}
    ${back('/calendars', 'Connected calendars')}
    <h1>Remove ${name}?</h1>
    ${sent?.has('list') && chosen(sent) ? listChanged : ''}
    <p>We delete its link and every busy time from it. You cannot undo this. To connect it again, you will need to find and paste its link.</p>
    <form class="page" method="post" action="/calendars/${calendar.id}/remove">
    ${enterRemovesNothing}
    ${sent?.has('another') ? html`<input type="hidden" name="another" value="1">` : ''}
    <h2>These go back on sale, unless you tick them</h2>
    ${willReopen(state, reopens, [calendar], sent)}
    <h2>These stay closed</h2>
    ${stays.length ? html`<ul class="plain">${stays.map((s) => html`
      <li>${dateAndTrip(state, s.d)}: ${whyStays(state, s)}</li>`)}
    </ul>` : html`<p>None.</p>`}
    ${inPilot(state) ? html`<p>Until 30 June 2027 we keep how often and when it closed a departure, and how often only for a tentative time.</p>` : ''}
    <p><a class="btn" href="/calendars">Keep calendar</a></p>
    <p><button class="btn second" name="do" value="remove">Remove calendar</button></p>
    </form>`, sent ? 409 : 200);
}

// ---- A second guide --------------------------------------------------------------------------

function secondGuide(ctx, sent) {
  const { state, me, render, redirect } = ctx;
  if (!isSolo(state, me)) return redirect('/guide');
  const calendars = calendarsOf(state, me.id);
  if (!calendars.length) return nameForm(ctx);
  const { reopens } = afterRemoval(state, me.id, calendars.map((c) => c.id));
  const all = calendars.length === 1 ? 'your calendar' : calendars.length === 2 ? 'both calendars' : `all ${calendars.length} calendars`;
  return render('Add a second guide', html`
    ${brand}
    ${back('/guide', 'Guide calendar')}
    <h1>Add a second guide</h1>
    ${sent?.has('list') && chosen(sent) ? listChanged : ''}
    <form class="page" method="post" action="/second-guide/stop">
    ${enterRemovesNothing}
    <p><strong>If you add a second guide, calendar sync stops and these departures go back on sale:</strong></p>
    ${willReopen(state, reopens, calendars, sent)}
    <p>Close any you cannot run, or go back.</p>
    <p>Stopping sync removes ${all}. To connect ${calendars.length === 1 ? 'it' : 'them'} again, you would need to paste ${calendars.length === 1 ? 'its' : 'each'} link.</p>
    <p><a class="btn" href="/guide">Go back and keep sync</a></p>
    <p><button class="btn second" name="do" value="remove">Stop sync and add the guide</button></p>
    </form>`, sent ? 409 : 200);
}

function stoppedPage({ state, me, query, render, redirect }) {
  if (!isSolo(state, me) || calendarsOf(state, me.id).length) return redirect('/guide');
  const n = Number(query.get('removed'));
  const { opened, byHand } = whatHappened(state, me, query);
  return render('Calendar sync has stopped', html`
    ${brand}
    <h1>Calendar sync has stopped</h1>
    <div class="alert" role="status">
      <p>${n === 2 ? 'Both calendars are' : n > 2 ? `All ${n} calendars are` : 'Your calendar is'} removed. ${opened}${byHand ? `, and you closed ${byHand} by hand` : ''}. From now on, close dates here yourself.</p>
      <a class="btn" href="/second-guide">Now add the second guide</a>
    </div>
    ${mayConnect(state, me) ? html`<p>Not adding anyone after all? You can connect your calendars again. <a href="/calendars/connect">Connect a calendar</a></p>` : ''}
    ${departureList(upcoming(state, departuresOf(state, me.id)), (d) => guideRow(state, d))}`);
}

// Stands in for adding a guide as Waypoint does it today.
function nameForm({ render, form }, problem) {
  return render('Add a second guide', html`
    ${brand}
    ${back('/guide', 'Guide calendar')}
    <h1>Add a second guide</h1>
    <form method="post" action="/second-guide">
      <div class="field">
        <label for="name">Their name</label>
        <input id="name" name="name" type="text" autocomplete="off" maxlength="80" required value="${problem ? form.get('name') ?? '' : ''}"${problem ? html` aria-invalid="true" aria-describedby="name-error" autofocus` : ''}>
        ${problem ? html`<p class="error" id="name-error" role="alert">${problem}</p>` : ''}
      </div>
      <p class="first"><button class="btn">Add the guide</button></p>
    </form>`, problem ? 422 : 200);
}

// ---- What the next page says -----------------------------------------------------------------

function whatHappened(state, me, query) {
  const n = Number(query.get('opened')) || 0;
  const ids = (query.get('hand') ?? '').split(',');
  const dates = departuresOf(state, me.id).filter((d) => ids.includes(d.id)).map(dateOf);
  return {
    opened: `${n || 'No'} ${n === 1 ? 'departure is' : 'departures are'} back on sale`,
    byHand: dates.length > 1 ? `${dates.slice(0, -1).join(', ')} and ${dates.at(-1)}` : dates[0] ?? '',
  };
}

export function removedAlert(state, me, query) {
  const name = query.get('removed') ?? '';
  // The name comes back in the address, so anything that is not a site's name is left out.
  if (!/^[a-z0-9.-]+( \d+)?$/.test(name)) return '';
  const { opened, byHand } = whatHappened(state, me, query);
  return html`<div class="alert" role="status">
      <p><strong>${name} removed.</strong> ${opened}.${byHand ? ` You closed ${byHand} by hand.` : ''}</p>
    </div>`;
}
