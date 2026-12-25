// The practice tools: who you are, the clock and the outbox. The real product would have none of these.
import { accountOf, isSolo } from '../lib/accounts.mjs';
import { html } from '../lib/html.mjs';
import { moveClock } from '../lib/sync.mjs';
import { addMinutes, isDate, isTime, stamp, toMoment, toWall } from '../lib/time.mjs';

const LONDON = 'Europe/London';
export const HOME = { guide: '/guide', support: '/support', traveller: '/trips', manager: '/counts' };
const ROLE_WORDS = { support: 'support agent', traveller: 'traveller', manager: 'product manager' };
function describe(state, p) {
  if (p.role !== 'guide') return `${p.name}, ${ROLE_WORDS[p.role]}`;
  if (isSolo(state, p)) return `${p.name}, solo guide${p.invited ? '' : ', not invited to connect a calendar'}`;
  const other = state.people.find((x) => x !== p && accountOf(x) === accountOf(p));
  return `${p.name}, guide, on one account with ${other.name}`;
}

export const practiceBar = ({ state, me }) => html`<nav class="practice" aria-label="Practice tools">
    <p>${me ? html`You are <strong>${me.name}</strong>. ` : ''}It is ${stamp(state.now, LONDON)} in London.</p>
    <p>${me ? html`<a href="${HOME[me.role]}">Home</a> ` : ''}<a href="/">Change person</a> <a href="/clock">Move the clock</a> <a href="/outbox">Outbox</a></p>
  </nav>`;

export const routes = {
  'GET /': ({ state, render }) => render('Practice Waypoint', html`
    <p class="brand">Waypoint</p>
    <h1>Who are you?</h1>
    <p>This is a practice copy. The people, trips and money are invented.</p>
    <form method="post" action="/who">
      ${state.people.map((p) => html`<p class="first"><button class="btn second" name="person" value="${p.id}">${describe(state, p)}</button></p>`)}
    </form>`),

  'POST /who': ({ state, form, redirect }) => {
    const person = state.people.find((p) => p.id === form.get('person'));
    return person ? redirect(HOME[person.role], { 'set-cookie': `who=${person.id}; Path=/; HttpOnly; SameSite=Lax` }) : redirect('/');
  },

  'GET /clock': (ctx) => clockPage(ctx),

  'POST /clock': async (ctx) => {
    const { app, state, form, redirect } = ctx;
    const [date, time] = (form.get('time') ?? '').slice(0, 16).split('T');
    if (!isDate(date) || !isTime(time ?? '')) return clockPage(ctx, 'Enter a date and a time.');
    const to = toMoment(`${date}T${time}:00`, LONDON);
    if (to < Date.parse(state.now)) return clockPage(ctx, 'The clock only goes forward.');
    await moveClock(app, to);
    return redirect('/clock');
  },

  'GET /outbox': ({ state, render }) => render('Outbox', html`
    <h1>Outbox</h1>
    <p>Every email Waypoint would have sent, newest first. Nothing is sent.</p>
    ${state.mails.length ? '' : html`<p>No emails yet.</p>`}
    ${[...state.mails].reverse().map((m) => html`
      <article class="cal" id="${m.id}">
        <dl class="mailhead">
          <div><dt>From</dt><dd>Waypoint</dd></div>
          <div><dt>To</dt><dd>${state.people.find((p) => p.id === m.to)?.name}</dd></div>
          <div><dt>Sent</dt><dd>${stamp(m.at, LONDON)}</dd></div>
        </dl>
        <h2>${m.subject}</h2>
        ${m.body.map((part) => mailPart(part))}
      </article>`)}`),
};

const mailPart = (part) =>
  part.list ? html`<ul class="plain">${part.list.map((x) => html`<li>${x}</li>`)}</ul>`
    : html`<p>${part.text ?? ''}${part.link ? html` <a href="${part.to}">${part.link}</a>` : ''}</p>`;

function clockPage({ state, render }, problem) {
  const wall = toWall(Date.parse(state.now), LONDON);
  const later = (minutes) => addMinutes(wall, minutes).slice(0, 16);
  return render('Move the clock', html`
    <h1>Move the clock</h1>
    <p>It is ${stamp(state.now, LONDON)} in London. The clock stands still until you move it. Waypoint tries each connected calendar every 30 minutes the clock passes.</p>
    <form method="post" action="/clock"><button class="btn" name="time" value="${later(30)}">30 minutes on</button></form>
    <form method="post" action="/clock"><button class="btn second" name="time" value="${later(1440)}">One day on</button></form>
    <form method="post" action="/clock">
      <div class="field">
        <label for="time">Or go to a date and time, in London</label>
        <input id="time" name="time" type="datetime-local" value="${later(0)}" min="${later(0)}" required${problem ? html` aria-invalid="true" aria-describedby="time-error"` : ''}>
        ${problem ? html`<p class="error" id="time-error" role="alert">${problem}</p>` : ''}
      </div>
      <p class="first"><button class="btn second">Go</button></p>
    </form>`, problem ? 422 : 200);
}
