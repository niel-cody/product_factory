# Risks: consumer apps

Checked: 2026-12-23, by web search. We compared each row with what the search showed of its source and looked for later changes, but could not open the pages. Open the source before you rely on a row, and check with a lawyer in your country.

If a row's trigger matches your product, run `risk-register` before the PRD is approved.

## Rules that set off a risk review

| Rule and place | Kind | What sets it off | What it asks of a product | Source |
|---|---|---|---|---|
| COPPA, US | Data, safety | A service aimed at under-13s, or knowing they use it | Parental consent before collecting data; a written retention policy | [FTC](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions) |
| Children's code, UK | Data, safety | Under-18s are likely to use it | Meet 15 design standards | [ICO](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/introduction-to-the-childrens-code/) |
| Social media minimum age, Australia and UK | Safety | A social platform the rules cover | Keep under-16s from holding accounts. In force in Australia; UK from 26 May 2027 if Parliament approves | [eSafety](https://www.esafety.gov.au/about-us/industry-regulation/social-media-age-restrictions/faqs), [Ofcom](https://www.ofcom.org.uk/online-safety/protecting-children/government-announces-regulations-to-raise-the-age-for-social-media-accounts-to-16) |
| Online Safety Act, UK | Safety | Users can see what other users post | Assess illegal content risk and whether children use it | [Ofcom](https://www.ofcom.org.uk/siteassets/resources/documents/online-safety/information-for-industry/other/online-safety-act-explained-qa-web.pdf?v=409647) |
| Digital Services Act, EU | Safety | A platform for user content that minors can reach. Micro and small firms are excluded | High privacy and safety for minors | [DSA](https://eur-lex.europa.eu/eli/reg/2022/2065/oj/eng), [guidelines](https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-protection-minors) |
| Device tracking, EU and UK | Data | Reading or storing anything on a device, beyond what the service needs | Ask consent first. The UK exempts some service statistics | [EDPB](https://www.edpb.europa.eu/system/files/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf), [ICO](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-exceptions/) |
| Health breach rule, US | Data | A health app that hospital privacy law (HIPAA) does not cover | Give notice of breaches, including sharing without permission | [FTC](https://www.ftc.gov/business-guidance/resources/complying-ftcs-health-breach-notification-rule-0) |
| Subscription contracts, UK | Money | Consumer subscriptions entered into from 1 January 2027 | Clear terms, reminders, 14 days to cool off at the start and after some renewals, online exit | [UK guidance](https://assets.publishing.service.gov.uk/media/6acf97da2de3184ccf8b814e/subscription-contracts-rules-guidance.pdf) |
| ROSCA, US | Money | Online sales that charge until someone cancels | Show the terms before taking billing details, get express consent, make stopping simple | [15 USC 8403](https://www.law.cornell.edu/uscode/text/15/8403) |
| Unfair trading practices law, Australia | Money | Consumer sales and subscriptions from 1 July 2027 | Clear information, an easy exit, per-transaction fees shown up front | [Parliament of Australia](https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation/Bills_Search_Results/Result?bId=r7468) |
| Withdrawal function, EU | Money | A consumer contract made online that carries a right to withdraw, from 19 June 2026 | A labelled withdrawal button, easy to find, and a receipt | [Directive 2023/2673](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023L2673) |
| Accessibility: EU, UK, US, Australia | Regulation | Services open to the public; the EU lists which | Make the app usable by disabled people | [EUR-Lex summary](https://eur-lex.europa.eu/EN/legal-content/summary/accessibility-of-products-and-services.html), [GOV.UK](https://www.gov.uk/government/publications/equality-act-guidance/disability-quick-start-guide-for-service-providers-html), [US Justice Department](https://www.ada.gov/resources/web-guidance/), [AHRC](https://humanrights.gov.au/resource-hub/resources-for-organisations-businesses/disability-resources-employers/guidelines-equal-access-digital-goods-and-services) |
| Personal data: EU, UK, California, Australia | Data | EU and UK: any personal data. California and Australia: set thresholds, such as turnover above A$3 million in Australia | Honour people's rights. In the EU and UK, report a risky breach within 72 hours | [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj), [ICO](https://ico.org.uk/for-organisations/report-a-breach/personal-data-breach/personal-data-breaches-a-guide/), [CPPA](https://cppa.ca.gov/faq.html), [OAIC](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business) |

## Questions to ask early

- Could a child use this, whatever the terms say?
- What leaves the device, and who receives it?
- Is cancelling as easy as joining?
- Can strangers contact each other?
- Worth adding to "always stop and ask": price and trial changes, new trackers, messages to all users, anything that changes a child's defaults.
