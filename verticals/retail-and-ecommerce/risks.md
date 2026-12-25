# Risks: retail and e-commerce

Checked: 2026-12-23, by web search. We compared each row with what the search showed of its source and looked for later changes, but could not open the pages. Open the source before you rely on a row, and check with a lawyer in your country.

If a row's trigger matches your product, run `risk-register` before the PRD is approved.

## Rules that set off a risk review

| Rule and place | Kind | What sets it off | What it asks of a product | Source |
|---|---|---|---|---|
| Card data (PCI DSS), worldwide | Money, data | You store, process or pass on card data, or could affect its security | Meet the standard. Handing payment pages to a provider can narrow the work | [PCI Council](https://www.pcisecuritystandards.org/standards/pci-dss/) |
| Extra payment checks (strong customer authentication), EU and UK | Money | A shopper pays online | The payment provider checks the payer, with exemptions. Design for the extra step | EU [EBA](https://www.eba.europa.eu/single-rule-book-qa/qna/view/publicId/2020_5673), UK [FCA](https://www.fca.org.uk/firms/strong-customer-authentication) |
| Cancelling online orders, UK and EU | Money | Consumers buy online, by phone or by post | 14 days to change their mind. EU sites also need a withdrawal button | [GOV.UK](https://www.gov.uk/online-and-distance-selling-for-businesses), [Directive 2023/2673](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023L2673) |
| Delivery promises, US | Money | You take orders online, by phone or by post | Ship when promised, or within 30 days. If late, get consent or refund | [FTC](https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule) |
| Consumer guarantees, Australia | Money | You sell to consumers, sale items included | A remedy for faulty goods. "No refunds" signs mislead | [ACCC](https://www.accc.gov.au/consumers/problem-with-a-product-or-service-you-bought/repair-replace-refund-cancel) |
| Showing prices, UK and Australia | Money | You advertise a price | Give the total with every unavoidable fee, from the start | [CMA209](https://www.gov.uk/government/publications/price-transparency-cma209), [ACCC](https://accc.gov.au/business/pricing-surcharging/displaying-prices) |
| Sale prices, EU | Money | You announce a price cut | Show the lowest price of the last 30 days; some national exceptions | [Commission guidance](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52021XC1229(06)) |
| Product safety | Safety | You learn a product may be unsafe | US: report within 24 hours. Australia: within two days of learning of a death, serious injury or illness. UK: tell the authority, usually Trading Standards, at once. EU: also name a responsible business in the EU | US [CPSC](https://www.cpsc.gov/Business--Manufacturing/Recall-Guidance/Duty-to-Report-to-the-CPSC-Your-Rights-and-Responsibilities), AU [ACCC](https://www.productsafety.gov.au/business/make-a-mandatory-report/when-you-must-report-an-incident), UK [GOV.UK](https://www.gov.uk/government/publications/general-product-safety-regulations-2005/general-product-safety-regulations-2005-great-britain), EU [Regulation 2023/988](https://eur-lex.europa.eu/eli/reg/2023/988/oj/eng) |
| Reviews | Regulation | You show reviews | No fake reviews; do not hide bad ones. UK: take steps to find and remove fakes. EU: say whether and how you check them | UK [CMA208](https://assets.publishing.service.gov.uk/media/67eeb64fe9c76fa33048c790/CMA208_-_Fake_reviews_guidance.pdf), EU [Directive 2019/2161](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:32019L2161), US [FTC](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers), AU [ACCC](https://www.accc.gov.au/business/advertising-promoting-your-business/managing-online-reviews) |
| Accessibility: EU, UK, US, Australia | Regulation | You sell online to the public. EU law lets micro-enterprises off for services | Make shop and checkout usable by disabled people | [EUR-Lex summary](https://eur-lex.europa.eu/EN/legal-content/summary/accessibility-of-products-and-services.html), [GOV.UK](https://www.gov.uk/government/publications/equality-act-guidance/disability-quick-start-guide-for-service-providers-html), [US Justice Department](https://www.ada.gov/resources/web-guidance/), [AHRC](https://humanrights.gov.au/resource-hub/resources-for-organisations-businesses/disability-resources-employers/guidelines-equal-access-digital-goods-and-services) |
| Personal data: EU, UK, California, Australia | Data | EU and UK: any personal data. California and Australia: set thresholds, such as turnover above A$3 million in Australia | Honour people's rights. In the EU and UK, report a risky breach within 72 hours | [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj), [ICO](https://ico.org.uk/for-organisations/report-a-breach/personal-data-breach/personal-data-breaches-a-guide/), [CPPA](https://cppa.ca.gov/faq.html), [OAIC](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business) |

## Questions to ask early

- Does the first price shown equal the price paid?
- Do card details touch our systems at any point?
- Can we find and contact everyone who bought one batch?
- Do we sell anything with an age limit or a safety standard?
- Worth adding to "always stop and ask": price and promotion changes, bulk refunds, recalls, messages to all customers.
