# Risks: B2B SaaS

Checked: 2026-12-23, by web search. We compared each row with what the search showed of its source and looked for later changes, but could not open the pages. Open the source before you rely on a row, and check with a lawyer in your country.

If a row's trigger matches your product, run `risk-register` before the PRD is approved.

## Rules that set off a risk review

| Rule and place | Kind | What sets it off | What it asks of a product | Source |
|---|---|---|---|---|
| Processor contracts, EU and UK | Data | You handle personal data for a customer | A contract with set terms; customer approval, case by case or in general, before you add a sub-processor | [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj), [ICO contracts](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/contracts-and-liabilities-between-controllers-and-processors-multi/what-needs-to-be-included-in-the-contract/) |
| GDPR and UK GDPR breach rules | Data | A personal data breach, unless it is unlikely to put people at risk | Tell the regulator within 72 hours of knowing. A supplier tells its customer without undue delay | [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj), [ICO](https://ico.org.uk/for-organisations/report-a-breach/personal-data-breach/personal-data-breaches-a-guide/) |
| Data transfers, EU | Data | Personal data goes to a country the EU has not approved as protecting it well enough | Safeguards such as the EU's standard contract clauses | [European Commission](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/standard-contractual-clauses-scc_en) |
| CCPA, California | Data | For-profit, in California, and any of: revenue above US$26,625,000 (US$28,488,750 from 1 January 2027), data on 100,000 people or households bought, sold or shared, or half of revenue from selling or sharing data | Honour people's rights over their data | [CPPA thresholds](https://cppa.ca.gov/regulations/cpi_adjustment.html), [CPPA questions](https://cppa.ca.gov/faq.html) |
| Privacy Act, Australia | Data | Turnover above A$3 million; some smaller firms, such as health providers and data traders | Follow the privacy principles and report serious breaches | [OAIC](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business) |
| Data Act, EU | Money, data | You sell cloud services to EU customers. Custom builds are let off some duties | Let customers switch and take their data. No switching charges from 12 January 2027 | [Commission explainer](https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained) |
| AI Act, EU | Regulation, safety | AI that sorts job applicants or manages workers, among other listed uses | High-risk duties from 2 December 2027 | [European Commission](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) |
| Section 508, US | Regulation | You sell to federal agencies | An accessibility conformance report | [Section508.gov](https://www.section508.gov/sell/acr/) |
| Unfair contract terms, Australia | Money | Standard contracts with firms that have under 100 staff or under A$10 million turnover | Avoid one-sided terms. Automatic renewals and price rises have been challenged | [ACCC](https://www.accc.gov.au/business/selling-products-and-services/contracts) |

## Questions to ask early

- Whose personal data is in here: the customer's staff, or the customer's customers?
- Which suppliers see it, and in which countries?
- Can one customer ever see another's data?
- Does it score, rank or watch people at work?
- How does a customer leave with their data?
- Worth adding to "always stop and ask": new sub-processors, changes to permissions, bulk deletes, price changes for existing customers.
