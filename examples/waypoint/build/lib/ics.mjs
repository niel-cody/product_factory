// Reads a published calendar (an .ics file) and gives back its busy times, and nothing else.
// The title, description, place and guests of an event are never looked at, so they cannot leak.
//
// If any entry cannot be read, the whole file cannot (PRD-002, rule 17): the one missed could be a date already taken.
//
// A busy time is { start, end, tentative }. Each end is written in one of three ways:
//   "2027-06-12T08:00:00Z"  a moment, the same everywhere
//   "2027-06-12T10:00:00"   no time zone: read later in the departure's local time
//   "2027-06-12"            all day: from midnight to midnight, read later in the departure's local time
import { addDays, addMinutes, isDate, isZone, toMoment, toWall } from './time.mjs';

// How far ahead a repeating entry is written out.
const YEARS_AHEAD = 2;
// Names some calendar programs use in place of the usual ones, such as Europe/London.
const OTHER_ZONE_NAMES = {
  'GMT Standard Time': 'Europe/London', 'Greenwich Standard Time': 'Atlantic/Reykjavik', 'Romance Standard Time': 'Europe/Paris',
  'W. Europe Standard Time': 'Europe/Berlin', 'Central Europe Standard Time': 'Europe/Budapest', 'Central European Standard Time': 'Europe/Warsaw',
  'E. Europe Standard Time': 'Europe/Chisinau', 'FLE Standard Time': 'Europe/Kiev', 'GTB Standard Time': 'Europe/Bucharest',
  'Eastern Standard Time': 'America/New_York', 'Central Standard Time': 'America/Chicago', 'Mountain Standard Time': 'America/Denver', 'Pacific Standard Time': 'America/Los_Angeles',
  GMT: 'UTC',
};

export class NotACalendar extends Error {}
// Its message ends the sentence "It has ...", for the guide to read. It never quotes the file.
export class CannotReadAll extends Error {}
const badTime = () => new CannotReadAll('a date or time that is not written the way calendars write them');
const badPart = () => new CannotReadAll('a part we cannot read');
const badZone = () => new CannotReadAll('an entry in a time zone we do not know');
const badRepeat = () => new CannotReadAll('an entry that repeats in a way we cannot follow');

export function busyTimes(text, now) {
  const until = new Date(now);
  until.setUTCFullYear(until.getUTCFullYear() + YEARS_AHEAD);
  const last = until.toISOString().slice(0, 10);

  const events = readEvents(text);
  // One date of a repeating entry can be moved or cancelled on its own. That date's own entry replaces it.
  const replaced = new Map();
  for (const e of events) {
    if (e.replaces) replaced.set(e.uid, [...(replaced.get(e.uid) ?? []), e.replaces]);
  }
  const busy = [];
  for (const e of events) {
    if (e.cancelled || e.free) continue;
    const skip = new Set([...e.except, ...(e.replaces ? [] : replaced.get(e.uid) ?? [])].map((v) => sameTimeKey(v, e.start.zone)));
    for (const start of e.replaces ? [e.start] : occurrences(e, now, last)) {
      if (skip.has(sameTimeKey(start, e.start.zone)) || skip.has(start.wall.slice(0, 10))) continue;
      busy.push({ ...startAndEnd(e, start), tentative: e.tentative });
    }
  }
  return busy.sort((a, b) => (a.start < b.start ? -1 : a.start > b.start ? 1 : 0));
}

// ---- The file --------------------------------------------------------------------------------

function readEvents(text) {
  const whole = text.replace(/^\uFEFF/, '').trim();
  // A file cut off half way is not a calendar: reading it as one would put taken dates back on sale.
  if (!/^BEGIN:VCALENDAR/i.test(whole) || !/END:VCALENDAR$/i.test(whole)) throw new NotACalendar();
  const lines = whole.replace(/\r?\n[ \t]/g, '').split(/\r?\n/);

  // First the lines of each entry and zone, then their meaning: a zone can come after the entries that use it.
  const parts = [];
  const inside = [];
  for (const line of lines) {
    const cut = line.match(/^([A-Za-z0-9-]+)((?:;[^=;:]+=(?:"[^"]*"|[^;:]*))*):(.*)$/);
    if (!cut) continue;
    const [, rawName, rawParams, value] = cut;
    const name = rawName.toUpperCase();
    if (name === 'BEGIN') {
      const part = { kind: value.trim().toUpperCase(), lines: [], parts: [] };
      (inside.at(-1)?.parts ?? parts).push(part);
      inside.push(part);
    } else if (name === 'END') {
      if (inside.pop()?.kind !== value.trim().toUpperCase()) throw badPart();
    } else {
      inside.at(-1)?.lines.push([name, readParams(rawParams), value.trim()]);
    }
  }
  if (inside.length) throw badPart();

  const found = parts.flatMap((p) => p.parts);
  // Busy times published without entries.
  if (found.some((p) => p.kind === 'VFREEBUSY')) throw badPart();
  const zones = new Map(found.filter((p) => p.kind === 'VTIMEZONE').map((p) => [p.lines.find(([name]) => name === 'TZID')?.[2], p.parts]));
  return found.filter((p) => p.kind === 'VEVENT').map((p) => {
    const event = { except: [], extra: [], tentative: false };
    for (const line of p.lines) readLine(event, zones, ...line);
    if (!event.start) throw badPart();
    return event;
  });
}

function readParams(raw) {
  const out = {};
  for (const [, k, v] of raw.matchAll(/;([^=;:]+)=("[^"]*"|[^;:]*)/g)) out[k.toUpperCase()] = v.replace(/^"|"$/g, '');
  return out;
}

function readLine(event, zones, name, params, value) {
  const time = (v) => readTime(v, params, zones);
  switch (name) {
    case 'UID': event.uid = value; break;
    case 'DTSTART': event.start = time(value); break;
    case 'DTEND': event.end = time(value); break;
    case 'DURATION': event.lasts = readDuration(value); break;
    case 'RRULE':
      if (event.rule) throw badRepeat();
      event.rule = readRule(value);
      break;
    case 'EXRULE': throw badRepeat();
    case 'RDATE': event.extra.push(...value.split(',').map(time)); break;
    case 'EXDATE': event.except.push(...value.split(',').map(time)); break;
    case 'RECURRENCE-ID':
      // This one, and every one after it.
      if (params.RANGE) throw badRepeat();
      event.replaces = time(value);
      break;
    case 'TRANSP': event.free ||= value.toUpperCase() === 'TRANSPARENT'; break;
    case 'STATUS':
      event.cancelled = value.toUpperCase() === 'CANCELLED';
      event.tentative ||= value.toUpperCase() === 'TENTATIVE';
      break;
    case 'X-MICROSOFT-CDO-BUSYSTATUS':
      event.free ||= value.toUpperCase() === 'FREE';
      event.tentative ||= value.toUpperCase() === 'TENTATIVE';
      break;
    // Every other line, the title and guests included, is dropped here.
  }
}

// { wall, allDay, zone }. No zone means the entry has none.
function readTime(value, params = {}, zones = new Map()) {
  const m = value.trim().match(/^(\d{4})(\d{2})(\d{2})(?:T([01]\d|2[0-3])([0-5]\d)([0-5]\d|60)?(Z)?)?$/);
  const date = m && `${m[1]}-${m[2]}-${m[3]}`;
  if (!m || !isDate(date)) throw badTime();
  if (!m[4]) return { wall: `${date}T00:00:00`, allDay: true, zone: null };
  return { wall: `${date}T${m[4]}:${m[5]}:${m[6] === '60' ? '59' : m[6] ?? '00'}`, allDay: false, zone: m[7] ? 'UTC' : zoneNamed(params.TZID, zones) };
}

// A name every computer knows, or else the zone the file itself defines under that name.
function zoneNamed(name, zones) {
  if (!name) return null;
  // Some programs put their own address in front: /example.org/2027/Europe/London
  const tail = name.split('/').slice(-2).join('/');
  const known = [name, OTHER_ZONE_NAMES[name], tail].find((n) => n && isZone(n));
  if (known) return known;
  if (!zones.has(name)) throw badZone();
  if (Array.isArray(zones.get(name))) zones.set(name, readZone(zones.get(name)));
  return zones.get(name);
}

function readDuration(value) {
  const m = value.match(/^\+?P(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:\d+S)?)?$/);
  if (!m) throw badTime();
  const [w, d, h, min] = m.slice(1).map((n) => Number(n ?? 0));
  return (w * 7 + d) * 1440 + h * 60 + min;
}

// ---- Start and end ---------------------------------------------------------------------------

const moment = (t, zone = t.zone) => t.at ?? momentIn(t.wall, zone);
const iso = (ms) => `${new Date(ms).toISOString().slice(0, 19)}Z`;
const minutesBetween = (a, b) => (Date.parse(`${b}Z`) - Date.parse(`${a}Z`)) / 60_000;

function startAndEnd(e, start) {
  if (start.allDay) {
    const days = e.end ? minutesBetween(e.start.wall, e.end.wall) / 1440 : (e.lasts ?? 0) / 1440;
    const date = start.wall.slice(0, 10);
    return { start: date, end: addDays(date, Math.max(1, Math.ceil(days))) };
  }
  if (!start.zone) {
    const minutes = e.end ? minutesBetween(e.start.wall, e.end.wall) : e.lasts ?? 0;
    return { start: start.wall, end: addMinutes(start.wall, Math.max(0, minutes)) };
  }
  const length = e.end ? moment(e.end, e.end.zone ?? start.zone) - moment(e.start) : (e.lasts ?? 0) * 60_000;
  const from = moment(start);
  return { start: iso(from), end: iso(from + Math.max(0, length)) };
}

// Two ways of writing the same time give the same key.
function sameTimeKey(t, zone) {
  if (t.allDay) return t.wall.slice(0, 10);
  const z = t.zone ?? zone;
  return z ? iso(moment(t, z)) : t.wall;
}

// ---- Zones the file defines ------------------------------------------------------------------

const MINUTE = 60_000;
const asUtc = (wall) => Date.parse(`${wall}Z`);
const wallOf = (ms) => new Date(ms).toISOString().slice(0, 19);

// { changes: [{ at, from, to }] }: each time its clocks change, by the clock on the wall before the change, and how far
// ahead of UTC they are before and after, in milliseconds.
function readZone(parts) {
  const changes = parts.flatMap(({ lines }) => {
    const get = (name) => lines.find(([n]) => n === name)?.[2];
    const [from, to] = [readAhead(get('TZOFFSETFROM')), readAhead(get('TZOFFSETTO'))];
    const start = readTime(get('DTSTART') ?? '');
    const rule = get('RRULE') && readRule(get('RRULE'));
    if (rule && ['HOURLY', undefined].includes(rule.FREQ)) throw badRepeat();
    const until = rule?.UNTIL && readTime(rule.UNTIL);
    const [first, time] = [start.wall.slice(0, 10), start.wall.slice(10)];
    const isPast = (date) => Boolean(until) && (until.zone ? asUtc(`${date}${time}`) - from > asUtc(until.wall) : `${date}${time}` > until.wall);
    const dates = rule ? repeatDates(rule, first, `${new Date().getUTCFullYear() + 20}-12-31`, isPast) : [first];
    const listed = lines.filter(([n]) => n === 'RDATE').flatMap(([, , v]) => v.split(',').map((x) => readTime(x).wall));
    return [...dates.map((date) => `${date}${time}`), ...listed].map((wall) => ({ at: asUtc(wall), from, to }));
  }).sort((a, b) => a.at - b.at);
  if (!changes.length) throw badZone();
  return { changes };
}

function readAhead(value) {
  const m = (value ?? '').match(/^([+-])(\d{2})(\d{2})(\d{2})?$/);
  if (!m) throw badZone();
  return (m[1] === '-' ? -1 : 1) * ((Number(m[2]) * 60 + Number(m[3])) * 60 + Number(m[4] ?? 0)) * 1000;
}

// As toMoment and toWall in lib/time.mjs, for either kind of zone. A repeated hour is the first of the two, and a
// skipped one moves on.
function momentIn(wall, zone) {
  if (typeof zone === 'string') return toMoment(wall, zone);
  const guess = asUtc(wall);
  const last = zone.changes.findLast((c) => c.at + Math.max(0, c.to - c.from) <= guess);
  return guess - (last ? last.to : zone.changes[0].from);
}
function wallIn(ms, zone) {
  if (typeof zone === 'string') return toWall(ms, zone);
  const last = zone.changes.findLast((c) => c.at - c.from <= ms);
  return wallOf(ms + (last ? last.to : zone.changes[0].from));
}

// ---- Repeats ---------------------------------------------------------------------------------

const WEEKDAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
const weekday = (date) => new Date(`${date}T00:00:00Z`).getUTCDay();
const pad = (n) => String(n).padStart(2, '0');
const daysIn = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();

// A rule for repeating, as { FREQ, INTERVAL, ... }. One this file cannot follow in full is refused, not half read.
const RULE_PARTS = {
  FREQ: /^(HOURLY|DAILY|WEEKLY|MONTHLY|YEARLY)$/, INTERVAL: /^0*[1-9]\d*$/, COUNT: /^0*[1-9]\d*$/, UNTIL: /./, WKST: /^(SU|MO|TU|WE|TH|FR|SA)$/,
  BYDAY: /^([+-]?\d{1,2})?(SU|MO|TU|WE|TH|FR|SA)$/, BYMONTH: /^\d{1,2}$/, BYMONTHDAY: /^[+-]?\d{1,2}$/, BYSETPOS: /^[+-]?\d{1,3}$/,
  BYHOUR: /^\d{1,2}$/, BYMINUTE: /^\d{1,2}$/, BYSECOND: /^\d{1,2}$/,
};
function readRule(value) {
  const rule = Object.fromEntries(value.trim().toUpperCase().replace(/;$/, '').split(';').map((p) => p.split('=')));
  const good = ([name, v]) => Object.hasOwn(RULE_PARTS, name) && v?.split(',').every((x) => RULE_PARTS[name].test(x));
  if (!rule.FREQ || !Object.entries(rule).every(good)) throw badRepeat();
  if (rule.FREQ === 'HOURLY' && rule.BYSETPOS) throw badRepeat();
  return rule;
}

// Every start of an entry: its own, those its rule gives, and any listed by hand.
function occurrences(e, now, last) {
  if (e.rule) {
    // Its hour, minute and second are those it starts at. Only an hourly rule can choose among hours.
    const [hour, minute, second] = e.start.wall.slice(11).split(':').map(Number);
    const same = (name, n) => !e.rule[name] || (Number(e.rule[name]) === n && !e.start.allDay);
    const hourly = e.rule.FREQ === 'HOURLY';
    if (!same('BYMINUTE', minute) || !same('BYSECOND', second) || (hourly ? e.start.allDay : !same('BYHOUR', hour))) throw badRepeat();
    if (hourly) return [...hourlyStarts(e, now, last), ...e.extra];
  }
  const time = e.start.wall.slice(10);
  const first = e.start.wall.slice(0, 10);
  const dates = e.rule ? repeatDates(e.rule, first, last, (date) => pastUntil(e, `${date}${time}`)) : [first];
  return [...dates.map((date) => ({ ...e.start, wall: `${date}${time}` })), ...e.extra];
}

function pastUntil(e, wall) {
  const until = e.rule.UNTIL && readTime(e.rule.UNTIL);
  if (!until) return false;
  if (until.allDay || e.start.allDay) return wall.slice(0, 10) > until.wall.slice(0, 10);
  if (until.zone && e.start.zone) return momentIn(wall, e.start.zone) > moment(until);
  return wall > until.wall;
}

// An hourly rule counts real hours, so it is worked out from moments, not from the clock on the wall.
function hourlyStarts(e, now, last) {
  const { rule, start } = e;
  const wanted = (name) => (rule[name] ? new Set(rule[name].split(',')) : null);
  const [days, hours, months, monthDays] = ['BYDAY', 'BYHOUR', 'BYMONTH', 'BYMONTHDAY'].map(wanted);
  const has = (set, n) => !set || [...set].some((x) => Number(x) === n);
  const fits = (wall) => {
    const [y, m, d] = wall.slice(0, 10).split('-').map(Number);
    return (!days || days.has(WEEKDAYS[weekday(wall.slice(0, 10))])) && has(hours, Number(wall.slice(11, 13))) && has(months, m)
      && (has(monthDays, d) || has(monthDays, d - daysIn(y, m) - 1));
  };
  const zone = start.zone ?? 'UTC';
  const from = moment(start, zone);
  const step = Number(rule.INTERVAL ?? 1) * 60 * MINUTE;
  const most = Number(rule.COUNT ?? Infinity);
  const limited = Boolean(days || hours || months || monthDays);
  // Those long over are counted but not written out. A length is at most a few days, so a month is plenty.
  const worthwhile = now - 31 * 24 * 60 * MINUTE;
  const end = asUtc(`${last}T00:00:00`);
  const out = [start];
  for (let at = from + step, n = 1; n < most && at <= end; at += step) {
    if (!limited && at < worthwhile) { n += 1; continue; }
    const wall = wallIn(at, zone);
    if (limited && !fits(wall)) continue;
    if (pastUntil(e, wall)) break;
    n += 1;
    out.push({ ...start, wall, ...(start.zone ? { at } : {}) });
  }
  return out;
}

function repeatDates(rule, first, last, isPastUntil) {
  const every = Math.max(1, Number(rule.INTERVAL ?? 1));
  const most = rule.COUNT ? Number(rule.COUNT) : Infinity;
  const picks = (rule.BYSETPOS ?? '').split(',').filter(Boolean).map(Number);
  const out = [first];
  for (let turn = 0; out.length < most; turn += every) {
    const period = datesInTurn(rule, first, turn);
    if (period.from > last) break;
    let dates = [...new Set(period.dates)].sort();
    if (picks.length) dates = picks.map((n) => dates.at(n > 0 ? n - 1 : n)).filter(Boolean).sort();
    for (const date of dates) {
      if (date <= first) continue;
      if (date > last || isPastUntil(date) || out.length >= most) return out;
      out.push(date);
    }
  }
  return out;
}

// The dates a rule gives in one day, week, month or year, counted from the first.
function datesInTurn(rule, first, turn) {
  const numbers = (name) => (rule[name] ?? '').split(',').filter(Boolean).map(Number);
  const byDay = (rule.BYDAY ?? '').split(',').filter(Boolean).map((d) => ({ nth: Number(d.slice(0, -2) || 0), day: WEEKDAYS.indexOf(d.slice(-2)) }));
  const months = numbers('BYMONTH');
  const monthDays = numbers('BYMONTHDAY');
  const inMonths = (date) => !months.length || months.includes(Number(date.slice(5, 7)));
  const onDay = (date) => !byDay.length || byDay.some((d) => d.day === weekday(date));
  const [y, m, d] = first.split('-').map(Number);

  const inMonth = (year, month) => {
    const size = daysIn(year, month);
    const all = Array.from({ length: size }, (_, i) => `${year}-${pad(month)}-${pad(i + 1)}`);
    const onMonthDay = (date) => monthDays.some((n) => Number(date.slice(8)) === (n > 0 ? n : size + 1 + n));
    if (byDay.length) {
      return all.filter((date) => byDay.some((b) => {
        const same = all.filter((x) => weekday(x) === b.day);
        return weekday(date) === b.day && (!b.nth || same.at(b.nth > 0 ? b.nth - 1 : b.nth) === date);
      }) && (!monthDays.length || onMonthDay(date)));
    }
    return monthDays.length ? all.filter(onMonthDay) : all.filter((date) => Number(date.slice(8)) === d);
  };

  switch (rule.FREQ) {
    case 'DAILY': {
      const date = addDays(first, turn);
      const size = daysIn(Number(date.slice(0, 4)), Number(date.slice(5, 7)));
      const onMonthDay = !monthDays.length || monthDays.some((n) => Number(date.slice(8)) === (n > 0 ? n : size + 1 + n));
      return { from: date, dates: [date].filter((x) => inMonths(x) && onDay(x) && onMonthDay) };
    }
    case 'WEEKLY': {
      const weekStart = WEEKDAYS.indexOf(rule.WKST ?? 'MO');
      const monday = addDays(first, -((weekday(first) - weekStart + 7) % 7) + turn * 7);
      const week = Array.from({ length: 7 }, (_, i) => addDays(monday, i));
      return { from: monday, dates: week.filter((x) => inMonths(x) && (byDay.length ? onDay(x) : weekday(x) === weekday(first))) };
    }
    case 'MONTHLY': {
      const at = m - 1 + turn;
      const [year, month] = [y + Math.floor(at / 12), (at % 12) + 1];
      return { from: `${year}-${pad(month)}-01`, dates: inMonth(year, month).filter(inMonths) };
    }
    case 'YEARLY': {
      const year = y + turn;
      const wanted = months.length ? months : byDay.length || monthDays.length ? null : [m];
      if (wanted || !byDay.some((b) => b.nth)) {
        return { from: `${year}-01-01`, dates: (wanted ?? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).flatMap((n) => inMonth(year, n)) };
      }
      // "The 20th Monday of the year"
      const all = Array.from({ length: 366 }, (_, i) => addDays(`${year}-01-01`, i)).filter((x) => x.startsWith(String(year)));
      return { from: `${year}-01-01`, dates: byDay.flatMap((b) => { const same = all.filter((x) => weekday(x) === b.day); return b.nth ? [same.at(b.nth > 0 ? b.nth - 1 : b.nth)] : same; }).filter(Boolean) };
    }
    default: throw badRepeat();
  }
}
