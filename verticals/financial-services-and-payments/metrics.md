# Metrics: financial services and payments

Checked: 2026-12-23, by web search: each definition was compared with search extracts, because the pages themselves could not be opened. The traps are our reasoning.

## Metrics

| Metric | What is counted | Over what | The trap | Source |
|---|---|---|---|---|
| Fraud rate, remote payments | Value of unauthorised or fraudulent remote payments, recovered or not | Value of all remote payments of that type, over 90 days | Fraud is reported late, so a recent period always looks clean. Date it by the payment, not the report | [EUR-Lex](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32018R0389), [EBA](https://www.eba.europa.eu/single-rule-book-qa/qna/view/publicId/2024_6989) |
| Card fraud and dispute ratio (one card scheme's version) | Number of fraud reports plus disputes, card not present | Number of settled payments, card not present | It counts cases, not value. One payment may be counted as both fraud and dispute | [Scheme fact sheet](https://corporate.visa.com/content/dam/VCOM/corporate/visa-perspectives/security-and-trust/documents/visa-acquirer-monitoring-program-fact-sheet-2025.pdf) |
| Non-performing loan ratio | Value of loans 90 days or more past due, or unlikely to be repaid in full | Value of all gross loans | Fast new lending swells the bottom number and hides bad loans. Read it by the month of lending | [World Bank](https://databank.worldbank.org/metadataglossary/world-development-indicators/series/FB.AST.NPER.ZS) |
| Complaints per 1,000 accounts | Complaints opened | Accounts, in thousands | It falls when complaining is hard. Check how people find the route | [FCA](https://www.fca.org.uk/publication/policy/ps25-19.pdf) |
| Upheld rate | Complaints upheld by the firm | Complaints closed | The firm marks its own work. Compare with cases an ombudsman overturns | [FCA](https://www.fca.org.uk/data/complaints-data/aggregate-complaints-data-2025-h2) |

**Approval rate has no single public definition that we found.** Write yours down before you compare anything: does a retry count as a new attempt, and are payments your own fraud rules stopped left out?

Pair every fraud measure with the number of honest customers stopped. Either one alone can be improved by making the other worse.
