// The ways real calendar files write their times. No scenario covers these, so the values are worked out by hand here.
import test from 'node:test';
import assert from 'node:assert/strict';
import { busyTimes, CannotReadAll, NotACalendar } from '../lib/ics.mjs';
import { toMoment } from '../lib/time.mjs';
import { calendar, entry } from '../checks-helper.mjs';

const NOW = Date.parse('2027-05-12T17:30:00Z');
const LONDON = { zone: 'Europe/London' };
const starts = (...entries) => busyTimes(calendar(...entries), NOW).map((b) => b.start);
const repeat = (start, end, rule, more = [], where = LONDON) => entry(start, end, { ...where, extra: [`RRULE:${rule}`, ...more] });

test('calendar files: a weekly time keeps its clock time when the clocks go back', () => {
  // London leaves summer time on 31 October 2027.
  assert.deepEqual(starts(repeat('20271024T100000', '20271024T110000', 'FREQ=WEEKLY;COUNT=2')), ['2027-10-24T09:00:00Z', '2027-10-31T10:00:00Z']);
});

test('calendar files: a skipped hour moves on, a repeated hour is the first', () => {
  assert.equal(new Date(toMoment('2027-03-28T01:30:00', 'Europe/London')).toISOString(), '2027-03-28T01:30:00.000Z');
  assert.equal(new Date(toMoment('2027-10-31T01:30:00', 'Europe/London')).toISOString(), '2027-10-31T00:30:00.000Z');
});

test('calendar files: repeats by weekday, by place in the month, and until a date', () => {
  const day = (list) => list.map((s) => s.slice(0, 10));
  assert.deepEqual(day(starts(repeat('20270601T090000', '20270601T100000', 'FREQ=WEEKLY;INTERVAL=2;BYDAY=TU,TH;COUNT=4'))), ['2027-06-01', '2027-06-03', '2027-06-15', '2027-06-17']);
  assert.deepEqual(day(starts(repeat('20270604T090000', '20270604T100000', 'FREQ=MONTHLY;BYDAY=1FR;COUNT=3'))), ['2027-06-04', '2027-07-02', '2027-08-06']);
  assert.deepEqual(day(starts(repeat('20270630T090000', '20270630T100000', 'FREQ=MONTHLY;BYMONTHDAY=-1;COUNT=3'))), ['2027-06-30', '2027-07-31', '2027-08-31']);
  assert.deepEqual(day(starts(repeat('20270531T090000', '20270531T100000', 'FREQ=MONTHLY;COUNT=3'))), ['2027-05-31', '2027-07-31', '2027-08-31']);
  assert.deepEqual(day(starts(repeat('20270601T090000', '20270601T100000', 'FREQ=DAILY;UNTIL=20270603T080000Z'))), ['2027-06-01', '2027-06-02', '2027-06-03']);
  assert.deepEqual(starts(repeat('20270601', '20270602', 'FREQ=YEARLY;UNTIL=20280601', [], {})), ['2027-06-01', '2028-06-01']);
});

test('calendar files: one date of a repeat can be left out, moved or cancelled', () => {
  const series = repeat('20270601T090000', '20270601T100000', 'FREQ=DAILY;COUNT=4', ['UID:s', 'EXDATE;TZID=Europe/London:20270602T090000']);
  const moved = entry('20270603T150000', '20270603T160000', { ...LONDON, extra: ['UID:s', 'RECURRENCE-ID:20270603T080000Z'] });
  const cancelled = entry('20270604T090000', '20270604T100000', { ...LONDON, extra: ['UID:s', 'RECURRENCE-ID;TZID=Europe/London:20270604T090000', 'STATUS:CANCELLED'] });
  assert.deepEqual(starts(series, moved, cancelled), ['2027-06-01T08:00:00Z', '2027-06-03T14:00:00Z']);
});

test('calendar files: lengths, folded lines, alarms and other names for a zone', () => {
  const text = ['BEGIN:VCALENDAR', 'BEGIN:VEVENT', 'DTSTART;TZID=Romance Standard Time:20270612T1000', ' 00', 'DURATION:PT1H30M',
    'BEGIN:VALARM', 'DURATION:PT5M', 'END:VALARM', 'END:VEVENT', 'BEGIN:VEVENT', 'DTSTART;VALUE=DATE:20270613', 'END:VEVENT', 'END:VCALENDAR'].join('\n');
  assert.deepEqual(busyTimes(text, NOW), [
    { start: '2027-06-12T08:00:00Z', end: '2027-06-12T09:30:00Z', tentative: false },
    { start: '2027-06-13', end: '2027-06-14', tentative: false },
  ]);
});

test('calendar files: a file cut off half way is not a calendar', () => {
  assert.throws(() => busyTimes('BEGIN:VCALENDAR\nBEGIN:VEVENT\nDTSTART:20270612T100000Z', NOW), NotACalendar);
});

const zoneOf = (name, ...parts) => ['BEGIN:VTIMEZONE', `TZID:${name}`, ...parts.flatMap(([kind, from, to, start, rule]) =>
  [`BEGIN:${kind}`, `DTSTART:${start}`, `TZOFFSETFROM:${from}`, `TZOFFSETTO:${to}`, ...(rule ? [`RRULE:${rule}`] : []), `END:${kind}`]), 'END:VTIMEZONE'].join('\r\n');

test('calendar files: a zone the file defines changes with its summer time', () => {
  // One hour ahead of UTC, two from the last Sunday in March (28 March 2027) to the last in October (31 October 2027).
  const own = zoneOf('Ours', ['STANDARD', '+0200', '+0100', '16010101T030000', 'FREQ=YEARLY;BYDAY=-1SU;BYMONTH=10'], ['DAYLIGHT', '+0100', '+0200', '16010101T020000', 'FREQ=YEARLY;BYDAY=-1SU;BYMONTH=3']);
  const at = (day) => entry(`${day}T100000`, `${day}T110000`, { zone: 'Ours' });
  assert.deepEqual(starts(own, entry('20270530T080000', '20270530T083000', { zone: 'Ours', extra: ['RRULE:FREQ=HOURLY;BYHOUR=9;COUNT=2'] })), ['2027-05-30T06:00:00Z', '2027-05-30T07:00:00Z']);
  // The zone can come after the entries that use it.
  assert.deepEqual(starts(at('20270530'), at('20271030'), at('20271031'), own), ['2027-05-30T08:00:00Z', '2027-10-30T08:00:00Z', '2027-10-31T09:00:00Z']);
  const night = (time) => starts(own, entry(`${time}00`, `${time}00`, { zone: 'Ours' }))[0];
  assert.equal(night('20280326T0230'), '2028-03-26T01:30:00Z', 'a skipped hour moves on');
  assert.equal(night('20271031T0230'), '2027-10-31T00:30:00Z', 'a repeated hour is the first');
});

test('calendar files: repeats every few hours, by weekday, until a time, and with one left out', () => {
  const hours = (rule, more) => starts(repeat('20270614T220000', '20270614T223000', rule, more)).map((s) => s.slice(5, 16));
  assert.deepEqual(hours('FREQ=HOURLY;INTERVAL=6;COUNT=4'), ['06-14T21:00', '06-15T03:00', '06-15T09:00', '06-15T15:00']);
  assert.deepEqual(hours('FREQ=HOURLY;UNTIL=20270614T230000Z'), ['06-14T21:00', '06-14T22:00', '06-14T23:00']);
  assert.deepEqual(hours('FREQ=HOURLY;BYDAY=TU;BYHOUR=9,10;COUNT=3'), ['06-14T21:00', '06-15T08:00', '06-15T09:00']);
  assert.deepEqual(hours('FREQ=HOURLY;COUNT=3', ['EXDATE;TZID=Europe/London:20270614T230000']), ['06-14T21:00', '06-14T23:00']);
});

test('calendar files: an entry that cannot be read fails the whole file', () => {
  const good = entry('20270612T100000', '20270612T110000', LONDON);
  const bad = {
    'a date in another form': entry('2027-05-15 12:00', '2027-05-15 14:00', LONDON),
    'an end in another form': entry('20270612T100000', '2027-06-12 11:00', LONDON),
    'a day that is not in the year': entry('20270231T100000', '20270231T110000', LONDON),
    'no start': 'BEGIN:VEVENT\r\nUID:x\r\nEND:VEVENT',
    'a length in another form': 'BEGIN:VEVENT\r\nDTSTART:20270612T100000Z\r\nDURATION:90 minutes\r\nEND:VEVENT',
    'a zone nobody knows': entry('20270612T100000', '20270612T110000', { zone: 'Nowhere Standard Time' }),
    'a repeat every minute': repeat('20270612T100000', '20270612T110000', 'FREQ=MINUTELY'),
    'a repeat by week number': repeat('20270612T100000', '20270612T110000', 'FREQ=YEARLY;BYWEEKNO=20'),
    'a repeat with times of its own': repeat('20270612T100000', '20270612T110000', 'FREQ=DAILY;BYHOUR=10,15'),
    'a repeat until no known date': repeat('20270612T100000', '20270612T110000', 'FREQ=DAILY;UNTIL=June'),
    'a date left out in another form': repeat('20270612T100000', '20270612T110000', 'FREQ=DAILY', ['EXDATE:13 June']),
    'an entry with no end line': good.replace(/\r\nEND:VEVENT/, ''),
  };
  assert.equal(starts(good).length, 1);
  for (const [what, e] of Object.entries(bad)) assert.throws(() => starts(good, e), CannotReadAll, what);
  // The same hour given twice is no trouble.
  assert.equal(starts(repeat('20270612T100000', '20270612T110000', 'FREQ=DAILY;COUNT=2;BYHOUR=10;BYMINUTE=0;BYSECOND=0')).length, 2);
});
