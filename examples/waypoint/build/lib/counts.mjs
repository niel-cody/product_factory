// What Waypoint keeps for the pilot, until the end of 30 June 2027 and no longer:
//   counts        for each guide, how many closes, and how many were for nothing. No dates or times.
//   closingTimes  for each departure's booking record, each time it closed.
//
// A close is counted once, from the read that shuts an open departure until nothing is left that could change it.
// Until then the departure carries a tally: behind (the busy times that made the close), counts and firm.
import { busySpan, calendarsOf, closedByCalendar, departuresOf, hasEnded, overlaps, zoneOf } from './departures.mjs';
import { isMarked } from './entries.mjs';

const PILOT_ENDS = Date.parse('2027-07-01T00:00:00+01:00');
export const inPilot = (state) => Date.parse(state.now) < PILOT_ENDS;

export function deletePilotData(store) {
  const { state } = store;
  state.counts = {};
  state.closingTimes = {};
  for (const d of state.departures) {
    delete d.tally;
    delete d.closedAt;
    // Only a date that a calendar had closed says when it reopened.
    if (Date.parse(d.openedAt) < PILOT_ENDS) delete d.openedAt;
  }
  // What a calendar's first read closed, beside the moment it was connected, says when. So does a message about clashes.
  for (const calendar of state.calendars) delete calendar.firstRead;
  // And so does a booking marked as paid after its date closed, beside one paid just before. The traveller's email keeps the line.
  for (const booking of state.bookings) delete booking.toldDateClosed;
  state.mails = state.mails.filter((m) => m.kind !== 'clash' || Date.parse(m.at) >= PILOT_ENDS);
  // The log says what travellers did on either side of a read: a checkout begun, then one refused.
  store.forgetLogBefore(PILOT_ENDS);
}

export function keepClosingTime(state, d) {
  if (!inPilot(state)) return;
  d.closedAt = state.now;
  if (state.people.find((p) => p.id === d.guideId).invited) (state.closingTimes[d.id] ??= []).push(state.now);
}

// A read has just closed an open departure. After a mark is undone it is the same close, and still has its tally.
export function startTally(state, d) {
  if (inPilot(state)) d.tally ??= { behind: {}, counts: false, firm: false };
}

// Brings each tally up to date. gone holds the busy times just dropped, as they last stood.
export function followTallies(state, guideId, gone = []) {
  for (const d of departuresOf(state, guideId)) {
    if (!d.tally) continue;
    const { behind } = d.tally;
    const fresh = [];
    for (const calendar of calendarsOf(state, guideId)) {
      for (const b of calendar.busy) {
        if (!overlaps(b, d, zoneOf(state, d))) leave(d, b);
        else if (behind[b.id] || (d.closedBy[calendar.id] && !isMarked(b, d))) {
          if (!behind[b.id]) fresh.push(b.id);
          behind[b.id] = { firm: Boolean(behind[b.id]?.firm) || !b.tentative };
        }
      }
    }
    for (const b of gone) {
      // Gone before its time, as another came: taken as the same entry moved, so the new one stands in its place.
      const moved = behind[b.id] && !isMarked(b, d) && fresh.length && busySpan(b, zoneOf(state, d)).end > Date.parse(state.now);
      if (!moved) { leave(d, b); continue; }
      for (const id of fresh) behind[id].firm ||= behind[b.id].firm;
      delete behind[b.id];
    }
    if (!Object.keys(behind).length && (!closedByCalendar(d) || hasEnded(state, d))) finish(state, d);
  }
}

// A busy time is no longer behind the close. What it did stays: unless it was marked, the close counts for good.
function leave(d, b) {
  const was = d.tally.behind[b.id];
  if (!was) return;
  delete d.tally.behind[b.id];
  if (isMarked(b, d)) return;
  d.tally.counts = true;
  d.tally.firm ||= was.firm;
}

function finish(state, d) {
  const mine = (state.counts[d.guideId] ??= { closes: 0, forNothing: 0 });
  if (d.tally.counts) {
    mine.closes += 1;
    if (!d.tally.firm) mine.forNothing += 1;
  }
  delete d.tally;
}

// { closes, forNothing } for one guide: the closes that are finished, and those that could still change.
export function countsOf(state, guideId) {
  const total = { closes: 0, forNothing: 0, ...state.counts[guideId] };
  const held = calendarsOf(state, guideId).flatMap((c) => c.busy);
  for (const d of departuresOf(state, guideId)) {
    if (!d.tally) continue;
    const unmarked = held.some((b) => d.tally.behind[b.id] && !isMarked(b, d));
    if (unmarked || d.tally.counts) total.closes += 1;
    // While an unmarked time still stands behind it, a tentative one may yet become firm.
    if (!unmarked && d.tally.counts && !d.tally.firm) total.forNothing += 1;
  }
  return total;
}

// Is the second count above one in ten of the first?
export const aboveOneInTen = ({ closes, forNothing }) => forNothing * 10 > closes;
