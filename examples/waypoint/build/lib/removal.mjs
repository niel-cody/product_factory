// Removing calendars: what reopens, what stays closed, and what is deleted.
import { followTallies } from './counts.mjs';
import { busyOver, byStart, calendarsOf, departuresOf, hasEnded, isClosed } from './departures.mjs';

// What would happen to each closed departure if these calendars went: { reopens, stays }.
// stays gives each departure with the other calendars that keep it closed; none when only the guide's own close does.
export function afterRemoval(state, guideId, ids) {
  const reopens = [];
  const stays = [];
  for (const d of departuresOf(state, guideId).filter((x) => isClosed(x) && !hasEnded(state, x)).sort(byStart(state))) {
    // A calendar that is busy then keeps it closed, even if it has not looked at this departure since it changed.
    const others = calendarsOf(state, guideId).filter((c) => !ids.includes(c.id) && (d.closedBy[c.id] || busyOver(state, c, d).length));
    if (d.closedByHand || others.length) stays.push({ d, others });
    else reopens.push(d);
  }
  return { reopens, stays };
}

// Deletes the calendars, their links, their busy times and the marks on them. byHand holds the departures the guide
// chose to close by hand. Gives back the departures that opened.
export function removeCalendars(state, links, guideId, ids, byHand = []) {
  for (const d of departuresOf(state, guideId)) if (byHand.includes(d.id)) d.closedByHand = true;
  const { reopens, stays } = afterRemoval(state, guideId, ids);
  for (const { d, others } of stays) for (const c of others) d.closedBy[c.id] = true;

  const gone = calendarsOf(state, guideId).filter((c) => ids.includes(c.id)).flatMap((c) => c.busy);
  state.calendars = state.calendars.filter((c) => !ids.includes(c.id));
  for (const id of ids) delete links[id];
  for (const d of departuresOf(state, guideId)) {
    for (const id of ids) delete d.closedBy[id];
    if (d.toCheck) d.toCheck = d.toCheck.filter((id) => !ids.includes(id));
  }
  for (const d of reopens) {
    d.openedAt = state.now;
    delete d.closedAt;
  }
  followTallies(state, guideId, gone);
  return reopens;
}
