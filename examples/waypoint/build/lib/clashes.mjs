// A clash: a booking or a held seat on a closed departure that a busy time overlaps.
import { busyCalendars, byStart, dateOf, departuresOf, hasEnded, isClosed, seatsBooked, seatsHeld, tripOf } from './departures.mjs';
import { send } from './mail.mjs';

export const isClash = (state, d) =>
  isClosed(d) && !hasEnded(state, d) && seatsBooked(state, d) + seatsHeld(state, d) > 0 && busyCalendars(state, d).length > 0;

export const clashesOf = (state, guideId) => departuresOf(state, guideId).filter((d) => isClash(state, d)).sort(byStart(state));

// clashTold means a message has listed this clash. When the clash goes, so does that, and a new one is told afresh.
// Runs after every change, so a clash that goes and comes back between two reads counts as new.
export function forgetClearedClashes(state) {
  for (const d of state.departures) if (d.clashTold && !isClash(state, d)) delete d.clashTold;
}

// After a read: one message that lists every new clash, or none.
export function tellNewClashes(store, guideId) {
  const { state } = store;
  forgetClearedClashes(state);
  const fresh = clashesOf(state, guideId).filter((d) => !d.clashTold);
  if (!fresh.length) return;
  for (const d of fresh) d.clashTold = true;
  const n = fresh.length;
  send(store, {
    to: guideId,
    kind: 'clash',
    subject: n === 1 ? '1 departure clashes with your calendar' : `${n} departures clash with your calendar`,
    body: [
      { text: 'Your calendar is busy during these departures, which have bookings or held seats:' },
      { list: fresh.map((d) => `${dateOf(d)}, ${tripOf(state, d).name}`) },
      { text: 'Held seats can still be paid for.', link: 'Open Waypoint to decide.', to: '/clashes' },
    ],
  });
}
