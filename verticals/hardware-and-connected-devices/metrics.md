# Metrics: hardware and connected devices

Checked: 2026-12-23, by web search: each definition was compared with search extracts, because the pages themselves could not be opened. The traps are our reasoning.

## Metrics

| Metric | What is counted | Over what | The trap | Source |
|---|---|---|---|---|
| First pass yield | Units that finish a step right first time, with no scrap, rerun, retest or repair | Units that entered the step | High step yields multiply into a poor whole. Track the line end to end | [ASQ](https://asq.org/quality-resources/quality-glossary/f) |
| Mean time between failures | Total operating time observed | Failures in that time | It is not how long a unit lasts. The simple sum assumes a steady failure rate, so it misses early faults and wear | [NIST](https://www.itl.nist.gov/div898/handbook/apr/section4/apr451.htm) |
| Return rate (retail) | Value of goods returned | Value of sales | Returns lag sales, so a growing product looks better than it is. Group by month sold and split "faulty" from "changed my mind" | [NRF](https://nrf.com/research/2025-retail-returns-landscape) |

These five we could not trace to a public definition. Write your own, with the choices below settled:

| Metric | Settle this first |
|---|---|
| Warranty claim rate | Claims made or claims accepted? Over units sold, or units still under warranty? |
| Set-up success | Started where: box opened, app installed, or first connection? You cannot see people who gave up before connecting |
| Battery life | Measured in use or in the lab? At what temperature and how many reports a day? |
| Time offline | From the last report received, or the last one due? A quiet device may be broken, unpaired or in a drawer |
| Update reach | Over all units sold, or only those seen online lately? The unreachable ones carry the risk |

**Sold is not the same as in use.** Report shipped, activated and seen in the last 30 days as three numbers.

Read support contacts and faults by hardware revision and firmware version. An average across versions hides the bad batch.
