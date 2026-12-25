# Safety scan for RUN-2026-12-05-2

Run on 5 December 2026, after the full label audit, over every file in `context/personas/` and `context/segments.md` (16 files). It repeats every pattern in the RUN-2026-12-04-2 scan, line by line, and adds the figures this audit banded or dropped: one reviewer's client count, one traveller's trip count, one outfitter's team-day size, the two team sizes seen in a ticket and a review, and one leader's hut cap.

| Looked for | Terms searched | Hits |
|---|---|---|
| names from the signals | `Ines`, `Tomasz`, `Margaux`, `Callum`, `Astrid`, `Priya`, `Anna` | 0 |
| places smaller than a region | `Chamonix`, `Jotunheimen`, `Snowdonia`, `Edinburgh`, `Peak District`, `Lake District`, `North Wales` | 0 |
| contact details | `@`, `\+44`, `https?://`, `0\d{9,10}` | 0 |
| figures unique to one person | `six hours`, `40 minutes`, `30%`, `five in one`, `five clashes`, `11 freelance`, `16 people`, `£58`, `£612`, `74`, `20 clients`, `four trips` | 0 |
| group sizes unique to one firm or ticket | `12 to 20`, `of 14`, `14 colleagues`, `of 11` | 0 |
| money amounts | `£` followed by a digit | 0 |
| team sizes | any number before "guides", and "four guides" or "eleven guides" in words | 2, both kept: the count of guides interviewed (four, in PER-008's composite line) and the marketplace totals (2,262 registered guides, in segments) |

Kept on purpose, because none belongs to one person or one firm:

- Market figures from the metric files and the funnel: registered and active guides, checkout starts, bookings, listings started and finished, group requests.
- Published prices: 12%, 15% and the competitors' terms, from public pricing pages.
- Terrain ratios (one to two on multi-pitch, up to six on a glacier): the norms a guide works to, not a fact about one guide.
- Party sizes inside a quote ("a family of five", "a group of 12", "all nine of us together") and the seats on a trip: the size of one booking, not of a person's team or business.

Employers and schools: none named. Organisations appear only as kinds ("a resort ski school", "an outfitter", "a trekking club"). One competitor is named inside one quote, as a booking channel, not as anyone's employer.

Composites: every synthesis persona cites at least two people. PER-001: three guides interviewed and three guide reviews. PER-002: two outfitters interviewed and two support tickets. PER-003: one guide interviewed and one guide review, the thinnest of the five. PER-004: nine support tickets and three traveller reviews. PER-005: three family tickets, three family reviews and the guides interviewed.

Result: clean.
