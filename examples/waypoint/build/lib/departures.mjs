// Departures: when they run, what closes them, and who is on them.
import { isMarked } from './entries.mjs';
import { addDays, addMinutes, dayLabel, dayName, timeOnly, toMoment, toWall } from './time.mjs';

export const placeOf = (state, d) => state.places[d.place];
export const zoneOf = (state, d) => placeOf(state, d).zone;
export const tripOf = (state, d) => state.trips.find((t) => t.id === d.tripId);
export const departuresOf = (state, guideId) => state.departures.filter((d) => d.guideId === guideId);
export const byStart = (state) => (a, b) => spanOf(a, zoneOf(state, a)).start - spanOf(b, zoneOf(state, b)).start;

// ---- Time ------------------------------------------------------------------------------------

// From the start time for the trip's length. One lasting several days runs to the end of its last date.
export function spanOf(d, zone) {
  const start = toMoment(`${d.date}T${d.start}:00`, zone);
  const end = d.days > 1 ? toMoment(`${addDays(d.date, d.days)}T00:00:00`, zone) : start + d.minutes * 60_000;
  return { start, end };
}
export const hasStarted = (state, d) => spanOf(d, zoneOf(state, d)).start <= Date.parse(state.now);
export const hasEnded = (state, d) => spanOf(d, zoneOf(state, d)).end <= Date.parse(state.now);

// A busy time with no zone, or all day, takes the zone it is asked about.
const momentOf = (t, zone) => (t.endsWith('Z') ? Date.parse(t) : toMoment(t.length === 10 ? `${t}T00:00:00` : t, zone));
export const busySpan = (busy, zone) => ({ start: momentOf(busy.start, zone), end: momentOf(busy.end, zone) });

// Times that only touch do not overlap.
export function overlaps(busy, d, zone) {
  const b = busySpan(busy, zone);
  const dep = spanOf(d, zone);
  return b.start < dep.end && b.end > dep.start;
}

// ---- Calendars over a departure --------------------------------------------------------------

export const calendarsOf = (state, guideId) => state.calendars.filter((c) => c.guideId === guideId);

// The busy times one calendar holds over a departure: all of them, and those that count. One the guide has marked
// as their own Waypoint booking does not count for that departure.
export const allOver = (state, calendar, d) => calendar.busy.filter((b) => overlaps(b, d, zoneOf(state, d)));
export const busyOver = (state, calendar, d) => allOver(state, calendar, d).filter((b) => !isMarked(b, d));
export const markedOver = (state, d) => calendarsOf(state, d.guideId).flatMap((c) => allOver(state, c, d)).filter((b) => isMarked(b, d));

// Each calendar that is busy during a departure, with the busy times that count.
export const busyCalendars = (state, d) =>
  calendarsOf(state, d.guideId).map((calendar) => ({ calendar, busy: busyOver(state, calendar, d) })).filter((x) => x.busy.length);

// ---- Open or closed --------------------------------------------------------------------------

// A close by hand and each calendar's close are kept apart: closedByHand, and closedBy with one line a calendar.
export const closedByCalendar = (d) => Object.keys(d.closedBy).length > 0;
export const isClosed = (d) => d.closedByHand || closedByCalendar(d);

// ---- Seats -----------------------------------------------------------------------------------

const HOLD_HOURS = 48;
export const holdEnds = (hold) => Date.parse(hold.heldAt) + HOLD_HOURS * 3_600_000;
export const liveHolds = (state, d) => state.holds.filter((h) => h.departureId === d.id && holdEnds(h) > Date.parse(state.now));
export const bookingsOn = (state, d) => state.bookings.filter((b) => b.departureId === d.id);
const total = (list) => list.reduce((n, x) => n + x.seats, 0);
export const seatsBooked = (state, d) => total(bookingsOn(state, d));
export const seatsHeld = (state, d) => total(liveHolds(state, d));
// A seat in checkout is kept for the traveller who is paying, so it is not free for anyone else.
export const seatsLeft = (state, d) =>
  d.seats - seatsBooked(state, d) - seatsHeld(state, d) - total(state.checkouts.filter((c) => c.departureId === d.id));

// ---- Words -----------------------------------------------------------------------------------

export const dateOf = (d) => dayLabel(d.date);

// " Chamonix time" when the departure is not in the guide's own time zone.
function zoneWords(state, d) {
  const guide = state.people.find((p) => p.id === d.guideId);
  return zoneOf(state, d) === guide.zone ? '' : ` ${state.places[d.place].name} time`;
}

// "08:30 to 16:30", or "09:00 to Sun 23 May, 17:00"
export function hoursOf(state, d) {
  const zone = zoneOf(state, d);
  const end = d.days > 1 ? addMinutes(`${addDays(d.date, d.days - 1)}T${d.start}:00`, d.minutes) : toWall(spanOf(d, zone).end, zone);
  const endDate = end.slice(0, 10);
  return `${d.start} to ${endDate === d.date ? '' : `${dayLabel(endDate)}, `}${end.slice(11, 16)}${zoneWords(state, d)}`;
}

export function seatWords(state, d) {
  const held = seatsHeld(state, d);
  return `${seatsBooked(state, d)} of ${d.seats} booked${held ? `, ${held} held` : ''}`;
}

// "12:00 to 14:00", "Sun 10:00 to 16:00" or "all day", in the departure's own time.
export function busyWords(state, busy, d) {
  const zone = zoneOf(state, d);
  const tentative = busy.tentative ? ', tentative' : '';
  const lastDate = addDays(d.date, d.days - 1);
  const day = (date) => (date >= d.date && date <= lastDate ? dayName(date) : `${dayLabel(date)},`);
  if (busy.start.length === 10) {
    const covers = busy.start <= d.date && addDays(busy.end, -1) >= lastDate;
    if (covers) return `all day${tentative}`;
    const [from, to] = [busy.start, addDays(busy.end, -1)];
    return `all day ${day(from)}${to === from ? '' : ` to ${day(to)}`}${tentative}`.replace(/,(?= to|$)/g, '');
  }
  const span = busySpan(busy, zone);
  const [from, to] = [toWall(span.start, zone), toWall(span.end, zone)];
  const [fromDate, toDate] = [from.slice(0, 10), to.slice(0, 10)];
  const start = d.days > 1 || fromDate !== d.date ? `${day(fromDate)} ` : '';
  const end = toDate !== fromDate ? `${day(toDate)} ` : '';
  return `${start}${from.slice(11, 16)} to ${end}${to.slice(11, 16)}${zoneWords(state, d)}${tentative}`;
}
// The same hours where the guide lives: "08:00 to 13:00 in London". Nothing when that is no different, or all day.
export function busyAtHome(state, busy, d) {
  const guide = state.people.find((p) => p.id === d.guideId);
  if (zoneOf(state, d) === guide.zone || busy.start.length === 10) return '';
  const span = busySpan(busy, zoneOf(state, d));
  return `${timeOnly(span.start, guide.zone)} to ${timeOnly(span.end, guide.zone)} in ${guide.zone.split('/').at(-1)}`;
}
export const listBusy = (state, busy, d) =>
  busy.map((b) => busyWords(state, b, d)).join(busy.some((b) => b.tentative) ? '; ' : ' and ');
