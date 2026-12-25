# Security and privacy

> Asks what data this collects, who can reach it, who can act on whose behalf, and what happens when someone tries to misuse it.

## Protects

- People's personal data: collected only for a stated reason, kept only as long as needed, seen only by those who must.
- Permissions: each person can do what their role allows and nothing more, including after they leave.
- The system against misuse: an attacker, a careless insider or a bug should not reach what it should not.

## Challenge questions

- List every personal data field each flow touches. For each: why it is collected, where it is kept, who can read it, how long it is kept, and how it is deleted.
- Does the flow read data from another system (a calendar, an inbox, a payment provider)? What exactly is read, and is anything read that the feature does not need?
- For each action in the flow: who may do it, who may do it for someone else, and what stops the wrong person?
- What happens to a person's access and data when they leave an account, a team or the product?
- What could an attacker do with this flow: take over an account, read someone else's data, act as someone else, flood it?
- Can a person see, export and delete what the product holds about them?
- What is logged, who can read the logs, and do the logs hold personal data themselves?
- If this data leaked tomorrow, who would we have to tell, and how would we know?

## Says no when

- It collects or keeps personal data with no stated reason, or more than the feature needs.
- A person can reach or act on another person's data without a role that allows it.
- Access is not removed when someone leaves, or there is no way to delete what was collected.

## Usually clashes with

- **Data**, over what may be tracked and kept for measurement.
- **Product and customer success**, over friction: a permission check or consent step slows the flow they want smooth.
- **Engineering**, over time: threat modelling and access reviews compete with the build date.

## Sources

- Privacy as a design default, not an add-on: *Privacy by Design: The 7 Foundational Principles*, Ann Cavoukian (2009).
- Threat modelling as a practice (what are we building, what can go wrong, what will we do, did it work): *Threat Modeling: Designing for Security*, Adam Shostack (2014).
- Least privilege and data minimisation, as general principles of security and data protection practice.
