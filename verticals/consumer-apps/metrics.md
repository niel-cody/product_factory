# Metrics: consumer apps

Checked: 2026-12-23. App stores and analytics tools count differently, so never compare across two of them.

## Metrics

| Metric | What is counted | Over what | The trap | Source |
|---|---|---|---|---|
| Active users (DAU, MAU) | People active in the last day, or 30 days | A stated window | "Active" can mean one accidental open. Define it | [Analytics help](https://support.google.com/analytics/answer/12993725?hl=en) |
| Stickiness | Daily active users | Monthly active users | Punishes products people rightly use weekly | [Analytics help](https://support.google.com/analytics/answer/12993725?hl=en) |
| Day N retention | Devices opened again N days after install | Devices that installed that day | Some tools count people, others devices. Some include only those who opted in | [App store help](https://developer.apple.com/help/app-store-connect-analytics/engagement/app-retention/) |
| Sessions | Uses of at least two seconds, in one store's count | A period | More sessions may mean people cannot finish | [App store help](https://developer.apple.com/help/app-store-connect-analytics/reference/metrics-definitions/) |
| Proceeds per paying user | Your share of sales after tax and commission | Paying users in the period | Rises when cheaper plans lose people | [App store help](https://developer.apple.com/help/app-store-connect-analytics/reference/metrics-definitions/) |
| Crash rate | Crashes | Sessions | An average hides one broken device | [App store help](https://developer.apple.com/help/app-store-connect-analytics/reference/metrics-definitions/) |
| Happiness | Survey answers on satisfaction | People who answered | Those who left were not asked | [HEART paper](https://research.google.com/pubs/archive/36299.pdf) |
