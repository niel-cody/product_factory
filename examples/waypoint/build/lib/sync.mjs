// Calendar sync: connecting a calendar, reading it every 30 minutes, and what a read does to departures.
import { randomBytes } from 'node:crypto';
import { tellNewClashes } from './clashes.mjs';
import { deletePilotData, followTallies, inPilot, keepClosingTime, startTally } from './counts.mjs';
import { followEntries, removeMark, setMark } from './entries.mjs';
import { busyTimes, CannotReadAll } from './ics.mjs';
import { siteOf } from './outside.mjs';
import { busyCalendars, busyOver, busySpan, calendarsOf, closedByCalendar, departuresOf, hasEnded, isClosed, overlaps, zoneOf } from './departures.mjs';
import { send } from './mail.mjs';
import { stamp, timeOnly } from './time.mjs';

const EVERY = 30 * 60_000;
const DAY = 24 * 60 * 60_000;

// ---- Reading ---------------------------------------------------------------------------------

// Opens a link and gives back { busy }, or { problem, why } when it cannot be read, or not all of it can.
async function readLink(app, link) {
  const opened = await app.outside.open(link);
  if (!opened) return { problem: 'nothing' };
  try {
    return { busy: busyTimes(opened.text, Date.parse(app.store.state.now)) };
  } catch (error) {
    if (error instanceof CannotReadAll) return { problem: 'not all of it', why: error.message };
    return { problem: opened.text.trim().startsWith('<') ? 'web page' : 'not a calendar' };
  }
}

// Returns { calendar } or { problem, why }. Nothing is saved, and nothing logged of the link, when there is a problem.
export async function connect(app, guide, link) {
  const { store } = app;
  const { busy, problem, why } = await readLink(app, link);
  if (problem) {
    store.log(`calendar refused for ${guide.id}: ${problem}`);
    return { problem, why };
  }
  // An id by chance, never used twice, so that one removed is never mistaken for a new one (lib/store.mjs).
  const calendar = { id: `cal-${randomBytes(6).toString('hex')}`, guideId: guide.id, site: siteOf(link), connectedAt: store.state.now, busy: [] };
  store.links[calendar.id] = link;
  store.state.calendars.push(calendar);
  calendar.firstRead = { closed: afterTries(app, guide.id, [{ calendar, busy }]) };
  tellNewClashes(store, guide.id);
  return { calendar };
}

// The reads that come every 30 minutes: those of one guide's calendars that are due at the same moment.
async function tryCalendars(app, guideId, calendars) {
  const tries = [];
  for (const calendar of calendars) {
    const { busy = null } = await readLink(app, app.store.links[calendar.id]);
    tries.push({ calendar, busy });
  }
  afterTries(app, guideId, tries);
  for (const calendar of calendars) tellNotRead(app.store, calendar);
  // They make one message, not one each.
  tellNewClashes(app.store, guideId);
}

// One message once a calendar has gone 24 hours without a read, and no other until it has been read again.
function tellNotRead(store, calendar) {
  const { state } = store;
  if (calendar.lastTry.worked || calendar.toldNotRead || Date.parse(state.now) - Date.parse(calendar.lastRead) < DAY) return;
  calendar.toldNotRead = true;
  const guide = state.people.find((p) => p.id === calendar.guideId);
  send(store, {
    to: guide.id,
    kind: 'calendar not read',
    subject: `We cannot read ${nameOf(state, calendar)}`,
    body: [
      { text: `We have not been able to read your calendar since ${stamp(calendar.lastRead, guide.zone)}. Departures it closed stay closed, and new busy times will not close anything. Check the link, or close dates by hand.` },
      { text: "Waypoint does not show a saved link. Check it in your own calendar's sharing settings." },
      { link: 'Open connected calendars', to: '/calendars' },
    ],
  });
}

// What a guide's tries at one moment do, taken together: a date that one calendar frees as another turns busy never
// opens between the two. tries: [{ calendar, busy }]. busy is null when the calendar could not be read: then what
// Waypoint holds still counts. Gives back the ids of the departures that closed.
function afterTries(app, guideId, tries) {
  const { store } = app;
  const { state } = store;
  const departures = departuresOf(state, guideId).filter((d) => !hasEnded(state, d));
  const wasClosed = new Set(departures.filter(isClosed));
  const isOver = (b, id) => departures.some((d) => d.id === id && overlaps(b, d, zoneOf(state, d)));
  const gone = [];
  for (const { calendar, busy } of tries) {
    const before = calendar.busy;
    calendar.lastTry = { at: state.now, worked: busy !== null };
    calendar.nextTry = new Date(Date.parse(state.now) + EVERY).toISOString();
    if (busy) {
      calendar.lastRead = state.now;
      delete calendar.toldNotRead;
      calendar.busy = followEntries(before, busy, () => store.newId('busy'), isOver);
    }
    dropEnded(state, calendar);
    gone.push(...goneFrom(before, calendar.busy));
    for (const d of departures) {
      if (busyOver(state, calendar, d).length) d.closedBy[calendar.id] = true;
      // Only a good read lifts a calendar's close, and never one by hand or by another calendar.
      else if (busy) delete d.closedBy[calendar.id];
      d.toCheck = d.toCheck?.filter((id) => id !== calendar.id);
    }
    // The log says nothing of what closed: closing times go by 30 June 2027, and a log would keep them.
    store.log(`${calendar.id} ${busy ? 'read' : 'could not be read'}`);
  }
  const closed = departures.filter((d) => isClosed(d) && !wasClosed.has(d));
  for (const d of closed) { noteClosed(state, d); startTally(state, d); }
  for (const d of wasClosed) if (!isClosed(d)) { d.openedAt = state.now; delete d.closedAt; }
  followTallies(state, guideId, gone);
  return closed.map((d) => d.id);
}

function noteClosed(state, d) {
  keepClosingTime(state, d);
  delete d.openedAt;
}

function goneFrom(before, after) {
  const left = new Set(after.map((b) => b.id));
  return before.filter((b) => !left.has(b.id));
}

// Waypoint does not hold a busy time that has ended. One with no zone has ended once it has in every zone the guide works in.
function dropEnded(state, calendar) {
  const guide = state.people.find((p) => p.id === calendar.guideId);
  const zones = [...new Set([guide.zone, ...departuresOf(state, guide.id).map((d) => zoneOf(state, d))])];
  const now = Date.parse(state.now);
  calendar.busy = calendar.busy.filter((b) => zones.some((zone) => busySpan(b, zone).end > now));
}

// Deletes what has had its time, whether or not a calendar can be read: ended busy times, with any mark on them,
// and after 30 June 2027 what was kept for the pilot.
function tidy(store) {
  const { state } = store;
  for (const calendar of state.calendars) {
    const before = calendar.busy;
    dropEnded(state, calendar);
    if (calendar.busy.length < before.length) followTallies(state, calendar.guideId, goneFrom(before, calendar.busy));
  }
  if (!inPilot(state)) deletePilotData(store);
}

// ---- The guide's mark ------------------------------------------------------------------------

// Neither opens or closes a departure: only the next try does.
export function markAsOwn(state, d, busy) {
  setMark(busy, d);
  followTallies(state, d.guideId);
}
export function undoMark(state, d, busy) {
  removeMark(busy, d);
  followTallies(state, d.guideId);
  // An open departure closes at the next try.
  if (isClosed(d)) return;
  if (!d.toCheck?.length) delete d.startWas;
  const calendar = state.calendars.find((c) => c.busy.includes(busy));
  d.toCheck = [...new Set([...(d.toCheck ?? []), calendar.id])];
}

// ---- By hand ---------------------------------------------------------------------------------

export function closeByHand(state, d) {
  if (!isClosed(d)) noteClosed(state, d);
  d.closedByHand = true;
}

// Lifts the guide's own close, or says why the departure stays closed and changes nothing.
// { busy: [calendars], alsoByHand } or { waiting: true }, each with the time of the next read; or null once it is open.
export function reopenByHand(state, d) {
  const refusal = reopenRefusal(state, d);
  if (refusal) return refusal;
  d.closedByHand = false;
  delete d.closedAt;
  return null;
}

// Why a departure cannot be reopened now, or null when nothing but the guide's own close stands in the way.
export function reopenRefusal(state, d) {
  const busy = busyCalendars(state, d).map((x) => x.calendar);
  if (busy.length) return { busy, alsoByHand: d.closedByHand, by: nextTryOf(state, d, busy) };
  // The departure moved clear of the busy time, and no read has looked at it since.
  if (closedByCalendar(d)) return { waiting: true, by: checkedBy(state, d) };
  return null;
}

// After a departure is listed or changed, each calendar looks at it at its next try. Until then nothing closes or opens.
export function checkAtNextTry(state, d) {
  d.toCheck = calendarsOf(state, d.guideId).map((c) => c.id);
}

// The time by which every calendar still to look at a departure, or still closing it, will have tried.
export function checkedBy(state, d) {
  const ids = [...(d.toCheck ?? []), ...Object.keys(d.closedBy)];
  return nextTryOf(state, d, calendarsOf(state, d.guideId).filter((c) => ids.includes(c.id)));
}

// The calendars still closing a departure whose latest try did not work. None of them can open it until one does.
export const failingOver = (state, d) => calendarsOf(state, d.guideId).filter((c) => d.closedBy[c.id] && !c.lastTry.worked);

function nextTryOf(state, d, calendars) {
  const guide = state.people.find((p) => p.id === d.guideId);
  return calendars.length ? timeOnly(calendars.map((c) => c.nextTry).sort().at(-1), guide.zone) : null;
}

// ---- The clock -------------------------------------------------------------------------------

// Moves the clock on, running each read it passes at its own time.
export async function moveClock(app, to) {
  const { state } = app.store;
  for (;;) {
    const next = state.calendars.map((c) => c.nextTry).sort()[0];
    if (!next || Date.parse(next) > to) break;
    state.now = next;
    tidy(app.store);
    const due = Map.groupBy(state.calendars.filter((c) => c.nextTry === next), (c) => c.guideId);
    for (const [guideId, calendars] of due) await tryCalendars(app, guideId, calendars);
  }
  state.now = new Date(to).toISOString();
  tidy(app.store);
}

// ---- Words -----------------------------------------------------------------------------------

// A guide sees a calendar's site and nothing more of its link. Two on one site are numbered.
export function nameOf(state, calendar) {
  const same = calendarsOf(state, calendar.guideId).filter((c) => c.site === calendar.site);
  return same.length > 1 ? `${calendar.site} ${same.indexOf(calendar) + 1}` : calendar.site;
}

const andList = (names) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0]);

// What anyone who tries to reopen a departure reads when it stays closed.
export function refusalWords(state, refusal) {
  if (refusal.waiting) return `We check it by ${refusal.by}.`;
  const names = andList(refusal.busy.map((c) => nameOf(state, c)));
  return `This time is busy in ${names}. Change it there first.${refusal.alsoByHand ? '' : ' It then opens by itself.'}`;
}
