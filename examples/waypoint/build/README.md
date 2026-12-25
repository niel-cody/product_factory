# Practice Waypoint: calendar sync for solo guides

A small working copy of release 1, for trying and testing. It runs on your own machine with invented people, trips and money. Nothing goes to the internet.

## Start it

You need Node 22 and nothing else. In this folder:

```
node server.mjs
```

- **Waypoint** opens at <http://127.0.0.1:4100>.
- **The guide's own calendars** open at <http://127.0.0.1:4101>. This stands in for the sites a guide's real calendar lives on.

To use other ports, set `PORT` and `OUTSIDE_PORT`. To start afresh, stop it and delete the folders `.data` and `.outside`.

A backup is a copy of `.data`. To restore one, stop it, put the copy back in place of `.data`, and start it. Keep `.data-removed.json` as it is: it lists the calendars since removed, by id alone, so that a backup cannot bring one back.

Run the checks with `node --test`.

## Who you can be

Choose on the first page, or press "Change person" on the dashed bar.

| Person | What they are |
|---|---|
| Robin Ashdown | A solo guide, invited to connect a calendar |
| Lena Brook | A solo guide, not invited |
| Someone new | Robin can add a second guide, who then appears here |
| Support agent | Sees every guide's departures |
| Ada Finch, Tom Reyes | Travellers. Ada has a held seat to pay for |
| Sam Rivera | Product manager. Reads the pilot's counts |

## Links to connect

| Link | What is in it |
|---|---|
| `https://calendar.example.com/robin.ics` | Robin's calendar: it closes six departures |
| `https://calendar.example.com/family.ics` | A second calendar on the same site |
| `https://climbs.example.org/robin.ics` | A calendar on another site |
| `https://calendar.example.com/empty.ics` | Nothing |
| `https://calendar.example.com/week` | A web page, so it is refused |

Any other link opens nothing.

## Move the clock

It starts at 18:30 on Wednesday 12 May 2027, London time, and stands still. Press "Move the clock" to go forward. Every 30-minute read the clock passes is run at its own time.

To see a calendar that cannot be read: press "Stop answering" on the calendars page, or spoil one entry's date and save, then move the clock on. After 24 hours there is a message in the Outbox.

The pilot's counts and closing times, the messages about clashes, the mark on a booking paid after its date closed, the times dates reopened and the log lines so far are deleted when the clock passes 30 June 2027.

To see a read change something: edit a calendar on the calendars page and save, then move the clock on 30 minutes.

## What is pretend

- **Who you are.** There are no accounts or passwords.
- **Payment.** Pressing Pay books the seat. No money moves.
- **Email.** Messages go to the Outbox page. Nothing is sent.
- **Messages between travellers and guides.** "Message your guide" opens a page that stands in for them.
- **Adding a second guide.** It asks for a name and nothing else.
- **Calendar sites.** Two made-up sites, on this machine.

## Where things are

| Place | What it holds |
|---|---|
| `server.mjs` | Starts both servers and finds the right page |
| `pages/` | What each person sees and can do |
| `lib/sync.mjs` | Connecting, the 30-minute read, closing and reopening |
| `lib/entries.mjs` | Which busy time is which from one read to the next, and the guide's marks |
| `lib/removal.mjs` | Removing a calendar, and what reopens |
| `lib/counts.mjs` | The pilot's counts and closing times |
| `lib/clashes.mjs` | What a clash is, and the message about it |
| `lib/departures.mjs` | When a departure runs, overlap, and seats |
| `lib/ics.mjs`, `lib/time.mjs` | Reading calendar files, and time zones |
| `data/seed.json`, `calendars/` | The starting data |
| `test/` | One file of checks a story |
| `.data/` | What Waypoint keeps and its log, made when it runs. `links.json` holds the calendars' links, and `closingTimes` in `state.json` holds when each departure closed |
