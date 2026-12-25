Judgement: pass with changes

In one line: The test adds little new personal data and reads no calendar, so it can run, but only once the guide's name and limit move with the guide's or office's yes and nothing more, the yes is known to come from the real guide or office, and the one question's answers have an owner, a place and a deletion date.

Findings:
- [E: ideas/REV-001-group-booking-behavioural-read.md] The only new personal data the test sends out is the guide's or office's name and the most they will take, passed to an organiser before booking. Guides and offices are told this before they answer, in both arms. That is notice given at the right time, and the design keeps the flow narrow.
- [E: ideas/REV-001-group-booking-behavioural-read.md] For an outfitter trip, a leading guide is named "only where the office gives one". That is good minimisation. But guides are freelance and work for other outfitters too [E: signals/2026-11-18-guide-interviews.md], so an office can give a guide's name without that guide having agreed. The notice reaches the office, not the named guide [I].
- [I] A named yes carries weight because it names a real person. Ticket 48302 shows a guide answering by email, off platform [E: signals/2026-11-24-support-thread-export.md]. If a yes can arrive by any email, anyone who spoofs a guide could create a named yes that support relays as true. The brief does not say how support asks the guide or how it checks who answered.
- [E: ideas/REV-001-group-booking-behavioural-read.md] The test collects new data from organisers: the answer to "What made you book, or not book, on Waypoint?", sent seven days after the yes, plus notes from five calls with guides and offices. The brief states the reason for both but not where they are kept, who can read them, or when they are deleted [I].
- [I] Free-text answers and notes will pick up more than the reason asked for. Ticket 48412 already carries a family member's age [E: signals/2026-11-24-support-thread-export.md], and answers about a group can name people, ages and fitness, which can be health data. The 2027-03-02 read needs reasons by arm, not who said them.
- [I] The design keeps support in the middle: support asks the guide and relays the answer. Nothing in the brief sends the organiser's contact details to the guide or office before booking, but nothing forbids it either, and ticket 48302 shows that path ending off platform with no booking [E: signals/2026-11-24-support-thread-export.md].
- [E: ideas/REV-001-group-booking-behavioural-read.md] Tagging (requester type, outcome, "run the group for me") and reply and relay times add ticket metadata only. Support's three agents already read these tickets [E: context/strategy.md]. No new access is granted.
- [E: context/strategy.md] The test reads no calendar, so the strategy's busy and free line is not touched.
- [I] One-off private listings are set up "as today" in both arms, so the test does not change their exposure. Whether a private listing is hidden from search is not in the brief [A].
- [I] Organisers are not told the reply wording alternates by week. That collects nothing extra about them and changes nothing they receive below today, so it is not a privacy issue from this seat.

Required changes:
1. The relay script (REV-001 test design, "One change between the arms"): for an outfitter trip, name a guide only where the office confirms that guide has agreed, or where the guide already appears under that office's Waypoint account. Why: the notice reaches the office, not the freelance guide being named.
2. The relay script and the routine (REV-001-C1, method): support asks guides and offices, and takes their yes, only through their Waypoint account or the contact already on file for it, never from a new email address. Why: a named yes from a spoofed sender would put a real person's name on a promise they never made.
3. The routine (REV-001-C1, method): support does not pass the organiser's email, phone or company card details to a guide or office before a Waypoint booking is made. Why: keeps the organiser's data inside Waypoint and stops the test feeding off-platform deals like ticket 48302.
4. The research brief for IDEA-001, method (REV-001-C1 and REV-001-C4): state where the one question's answers and the five call notes are kept, that only Sam Rivera and support can read them, and that they are deleted or stripped of names and contact details once the 2027-03-02 read is written, with a set date. Why: the seat says no to data kept with no deletion date.
5. The 2027-03-02 read (REV-001 review section): report reasons by arm and the case-by-case cancellations without organisers' names, contact details, ages or health details. Why: the read needs the reason, not the person.
6. The one question (REV-001 test design): send it in the organiser's existing ticket thread, and say in it what the answer is for and that not answering changes nothing. Why: states the reason for collection at the point of collection.

Confidence: medium. The test adds little data, and the brief is clear on what flows. It would rise if the support inbox's access and retention, and how support contacts guides today, were shown to match changes 2 to 4. It would fall if guides are contacted by plain email with no check of the sender, or if support tickets are kept with no deletion date at all.

Evidence type: mostly inference

What would make you say no: a guide's name and limit sent to an organiser without the guide being told first, or a yes taken from a sender support cannot tie to the guide's or office's Waypoint account.
