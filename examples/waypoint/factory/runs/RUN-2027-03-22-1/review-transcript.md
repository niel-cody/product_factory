---
id: RUN-2027-03-22-1-transcript
type: run
title: Every brief and answer, design review of DES-001
status: draft
station: design-review
owner: Sam Rivera
links: [PRD-002, DES-001, MOD-002]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, models/MOD-002-calendar-closes-for-solo-guides.md, signals/2027-03-22-engineering-price-after-design-review.md, factory/runs/RUN-2027-03-18-1/grader.md]
updated: 2027-03-22
graded: none
light: green
---

# Every brief and answer, design review of DES-001

Six separate sub-agents, each given only its own brief. No one saw another's brief or answer.

## accessibility: the answer

Verdict: pass with changes
Screens judged: all 20 in `examples/waypoint/designs/PRD-002/`: `calendar-first.html`, `connect-form.html`, `connect-refused.html`, `connect-empty.html`, `calendar-closed.html`, `clash-message.html`, `clashes.html`, `clash-marked.html`, `clash-changed.html`, `departure-reopen-refused.html`, `calendar-reopened.html`, `departure-changed.html`, `calendars-read.html`, `calendars-failed.html`, `message-not-read.html`, `calendar-remove.html`, `calendar-removed.html`, `second-guide.html`, `support-refused.html`, `traveller-trip.html`, each with its picture, plus `style.css` and `proto.js`.
Why, in your own terms: The base is sound. Every control drawn can be reached by Tab in reading order with a 3 pixel focus outline, headings run in order, the link box has a real label, open and closed are always words as well as colour, and the text and background pairs I measured are 6.5 to 1 or better. Nothing scrolls sideways at 320 pixels, which is 400% zoom on a 1280 pixel screen.
It is weaker for someone who cannot see the screen change. The refused link is not announced, the clash buttons all have the same name, and what happens after marking two of the three clashes is not drawn. I found no person who could not finish, so there are no blockers.
Findings:
- major, `connect-refused.html`, "We could not read this link. It opens a web page, not a calendar. Nothing was saved.": this box has no alert role, and no note says where focus goes. The other two refusals (`departure-reopen-refused.html`, `support-refused.html`) do have the role. The message is tied to the link box, but a guide using a screen reader is still on "Connect calendar" and may hear nothing. The wait before it has the same gap: `connect-form.html` proposes a button that changes to "Reading your calendar", and a changed button name is not reliably read out. WCAG 2.2, 4.1.3 Status Messages (AA), is at risk.
- major, `clashes.html`, "This is my Waypoint booking" four times: a list of buttons or links reads four identical names. The two on Sat 15 May are tied to their busy time but not to a date; those on Sat 22 May and Fri 28 May are tied to nothing. A guide moving by Tab can mark the wrong entry, and a wrong mark can put a taken time back on sale. This touches success criterion 3.
- major, `clashes.html`, Sat 15 May, "Calendar busy 12:00 to 14:00" and "15:00 to 16:00", each with its own button: no screen or note shows what changes after the first mark, when the departure must stay closed because of the second. Only Fri 28 May has a result drawn. A guide who cannot see the page needs to be told that one is marked, one is left and the departure is still closed, or they may think they are finished.
- major, `connect-form.html` (repeated on `connect-refused.html`), "We keep your calendar's link secret, and store only when you are busy, which times are tentative and which you mark as Waypoint bookings; each time goes when it ends, and everything goes when you remove the calendar...": one long sentence packs in what is kept and two deletion rules, then a second adds an exception. It is hard to take in for someone reading in a second language, by ear or in a hurry, yet success criterion 1 asks the guide to say it back.
- minor, 16 of the 20 screens at 200% zoom on the 390 pixel phone (195 pixels of width): the page scrolls sideways. The worst are "Remove calendar.example.com?" on `calendar-remove.html` (97 pixels over) and "We cannot read calendar.example.com" on `message-not-read.html` (84 over). On the guide calendar, "Open" is pushed past the edge on Fri 28 May. Tick boxes also shrink in width. Nothing is lost, but a guide with low vision has to pan.
- minor, `calendar-closed.html` and `calendar-reopened.html`, "Decide" on every clash: the list row gives the context, but a list of links reads only "Decide, Decide, Decide".
- minor, `calendar-remove.html` "Remove calendar" and `second-guide.html` "Go back and keep sync": the filled first button is the risky choice on one screen and the safe choice on the other. Someone working by habit, one-handed or zoomed in, can press the wrong one. The list above it limits the harm.
- minor, `calendars-read.html` and `calendars-failed.html`, "Remove calendar.example.com": the target is 20 pixels high. The space around it appears enough for the AA spacing exception, but it is small for a thumb or a tremor beside 50 pixel buttons.
- minor, all screens with actions such as "Reopen", "Remove calendar", "Undo" and "This is my Waypoint booking": they are drawn as buttons but coded as links, so a screen reader says "link" and Space does not press them. That is normal in a click-through prototype, but no note tells the builder to change it.
Change that would move your verdict:
- Refused link: announce the refusal and the "Reading your calendar" wait as status messages, move focus to the link box on refusal, and write both on the screens' notes.
- Clash buttons: keep the PRD words on screen, and add the date and busy time to each button's accessible name, for example "This is my Waypoint booking, Sat 15 May, 12:00 to 14:00".
- Two entries on one day: draw Sat 15 May after one mark, with words such as "Marked. One busy time left, so this departure stays closed", announced, and say where focus goes.
- What we keep: ask the PRD owner to split the same facts into a short list: what we keep, when each goes, and what stays until 30 June 2027.
What would change your mind: A guide using a screen reader, and one using a keyboard alone, connecting after a refused link and dealing with all three clashes without help or a wrong mark. If either could not finish, or if the law Waypoint works under requires AA and the refusal ships unannounced, I would move to fail.

## content: the answer

Verdict: pass with changes
Screens judged: all 20, picture and html source, in `examples/waypoint/designs/PRD-002/`: `calendar-first.html`, `connect-form.html`, `connect-refused.html`, `connect-empty.html`, `calendar-closed.html`, `clash-message.html`, `clashes.html`, `clash-marked.html`, `clash-changed.html`, `departure-reopen-refused.html`, `calendar-reopened.html`, `departure-changed.html`, `calendars-read.html`, `calendars-failed.html`, `message-not-read.html`, `calendar-remove.html`, `calendar-removed.html`, `second-guide.html`, `support-refused.html`, `traveller-trip.html`

Why, in your own terms: Most of the words are short, common and honest. The PRD's set words stand unchanged, no line claims live or instant sync, and the traveller page gives nothing away. The words fall short where the guide has to act: marking a clash does not say it puts seats back on sale, and two failure screens help only with one cause. The one paragraph that must be understood before connecting is the hardest to read, and it is the PRD's own wording.

Findings:
1. major, `clashes.html`, "Is a busy time just your Waypoint booking, copied into your calendar? Mark it." and the button "This is my Waypoint booking". Nothing here says that marking puts the departure back on sale; the guide learns that only on the next screen. On Sat 22 May the same button sits under "0 of 4 booked, 1 held", where there is no booking for it to be. A button should say what pressing it does, and this one can put a taken time back on sale (success criterion 4). Undo softens it.
2. major, `clashes.html`, "To cancel one or message the traveller, go to your bookings." The guide arrives by "Decide", but the screen never says that leaving a clash alone is a fair answer, and "your bookings" is plain text, not a link. `clash-changed.html` does say it: "If it is something else, leave it." A guide whose busy time is a real appointment sees only one button, and it is the wrong one.
3. major, `connect-form.html` (and `connect-refused.html`), "each time goes when it ends, and everything goes when you remove the calendar. Until 30 June 2027 we also keep how often, and when, your calendar closes a departure." The first sentence packs five facts into about 40 words, and "each time goes" can be misread as "every time". "Everything goes" is then followed by something that is kept, without saying whether removing the calendar deletes it. A tired reader could not repeat this back, which success criterion 1 asks for. These are PRD words, so the change belongs to the PRD's owner, not the prototype.
4. major, `connect-refused.html`, "It opens a web page, not a calendar. Nothing was saved." then "Copy it from your calendar's sharing settings. It often ends in .ics." It says what happened and why, but the only next step is the advice the guide has already read. A web page link may well have come from those same sharing settings, so they can paste it again and be refused again.
5. major, `calendars-failed.html`, "Has the link changed? Connect the new one first, then remove this one." This helps only if the link changed. If it did not, or the guide does not know, the screen does not say that Waypoint keeps trying, or that they should close dates by hand meanwhile. The 24-hour message says "close dates by hand" but sends them to this screen, which drops it.
6. minor, `message-not-read.html`, "Check the link, or close dates by hand." The guide can never see the saved link in Waypoint, so "check the link" does not say where or how. The reviewer's note has to explain it, and the guide does not get the note. PRD words, so for the PRD's owner.
7. minor, `departure-changed.html`, "at the next read, by 11:35. If you are busy then, it closes." "Then" can mean 11:35 today or the time of the departure.
8. minor, `calendar-remove.html`, "3 departures go back on sale" while Sat 15 is ticked to stay closed. The next screen says "2 departures are back on sale". The heading is untrue once a box is ticked, on the screen where the number matters most.
9. minor, `second-guide.html`, "calendar sync stops" and "Stop sync and add the guide". Both calendars are removed, not paused, and the guide would have to find and paste each link again. "Sync" also appears on no other guide screen; elsewhere it is "connected calendars" and "Remove". The warning is PRD words, so for the PRD's owner; the button is drafted.
10. minor, `clash-marked.html` and `clash-changed.html`, "You marked this entry" against "You marked this busy time", for the same thing in one flow. "Opens at the next read" also uses "read" as a noun, which is the system's word and not a guide's.

Change that would move your verdict:
1. Say before the button that marking lets the departure take bookings again after Waypoint next checks the calendar, and settle with the PRD's owner what the button reads when there is only a held seat.
2. Add to `clashes.html` the line `clash-changed.html` already has, that they can leave it and the bookings stand, and make "your bookings" a link.
3. Ask the PRD's owner to split the paragraph into short lines, one for each thing kept and when it is deleted, and to say whether removing the calendar deletes the closing record.
4. End the refusal with a different next step, such as: "Look for a link that ends in .ics, often called a private or subscribe link."
5. Add: "We will keep trying. Until it works, close dates by hand."
6. to 10. None needed to move the verdict.

What would change your mind: Two or three solo guides who, without help, say what Waypoint keeps and when it goes, and say before pressing "This is my Waypoint booking" that the departure will go back on sale. If they can, findings 1 and 3 drop to minor.

## interaction: the answer

Verdict: pass with changes
Screens judged: all 20 listed, picture and html source, in `examples/waypoint/designs/PRD-002/`: `calendar-first.html`, `connect-form.html`, `connect-refused.html`, `connect-empty.html`, `calendar-closed.html`, `clash-message.html`, `clashes.html`, `clash-marked.html`, `clash-changed.html`, `departure-reopen-refused.html`, `calendar-reopened.html`, `departure-changed.html`, `calendars-read.html`, `calendars-failed.html`, `message-not-read.html`, `calendar-remove.html`, `calendar-removed.html`, `second-guide.html`, `support-refused.html`, `traveller-trip.html`. Links followed from the source.

Why, in your own terms: Most single actions get a clear, prompt answer. The refusals sit where the person acted, "That is by 19:05" and "by 11:35" put a time on each wait, the empty first read is explained, and removing a calendar shows its effect before and after.
The answers then get lost once the guide leaves the screen. Waiting, failed and self-opened states each show in one place, while the guide calendar, the screen a guide will look at most, says little or nothing about them.
Two actions with real effect, marking one of two entries and stopping sync, have no answer drawn at all.

Findings:
1. Major, `calendars-failed.html` and `calendar-reopened.html`: the failure "Did not work, 16:05" and "New busy times will not close anything until we can read it again" show only on Connected calendars. No guide calendar is drawn with a failed read, and the only one the failed screen links back to says "The latest try worked." The message waits 24 hours, so for up to a day a guide on their main screen can think they are covered while taken times stay on sale.
2. Major, `clashes.html`: Sat 15 May has two entries, 12:00 to 14:00 and 15:00 to 16:00, each with "This is my Waypoint booking". Neither button leads to an answer; both go to the reviewer's note. After marking one, nothing says "one marked, one left, still closed". The only answer drawn, "Fri 28 May opens at the next read", would be wrong here. A guide may stop after one and wait for a departure that never opens.
3. Major, `clash-marked.html` and `departure-changed.html`: the wait shows only on the screen straight after the action. "See the other 2 clashes" leads to a list still headed "3 clashes" with Fri 28 May unmarked, and "Back to guide calendar" after "Saved" shows the old 09:00 start and a plain "Open". The note admits the first is a prototype limit, but no list or calendar row is designed for "marked, opens by 19:05" or "to be checked by 11:35". The guide could doubt the save and do it again.
4. Major, `clash-marked.html` and `calendar-reopened.html`: "Undo" exists only on the screen right after marking. Once the departure has opened, its row reads "Marked as your Waypoint booking" with no link or button. The note promises a mark can be taken back after opening, but no control does it. A wrong mark puts a taken time on sale, so this is the mark that most needs a way back.
5. Major, `calendar-reopened.html`: Waypoint puts departures back on sale by itself, and the only sign is small grey text in the row, "Opened at the last read". There is no summary at the top, unlike "6 departures closed" after connecting. The words stop being true at the next read, 30 minutes later, so a guide who looks in the evening cannot tell what changed or when.
6. Major, `second-guide.html`: "Stop sync and add the guide" leads only to the reviewer's note. It can remove two calendars and put four departures on sale, yet no screen confirms that sync stopped, what reopened, or which ticks were kept. It is also not said what happens if the guide leaves after the calendars go but before the second guide is added.
7. Major, `departure-reopen-refused.html`: "This time is busy in your connected calendar. Change it there first." The words are the PRD's, but nothing follows on what happens next. A guide who fixes their calendar, returns and taps "Reopen" gets the same refusal until a read runs, with no sign that it will open by itself or by when. With two calendars connected, it does not say which one is busy.
8. Minor, `connect-form.html`: the wait during the first read is described only in the note ("Reading your calendar"), and the drawn button goes straight to the result. The words are right, but the busy button, a second press and a very slow read are not shown.
9. Minor, `calendar-remove.html`: "We delete its link and every busy time from it" does not say this cannot be undone, or that coming back means finding and pasting the link again. That fact is only in the note to `calendar-removed.html`. "Remove calendar" is also the strong button here, while on `second-guide.html` the strong button is the safe one, "Go back and keep sync".
10. Minor, `support-refused.html`: "Remove" looks like a working button but can only ever refuse the agent, and the second calendar has no such button. The control does not look like what it does.

Change that would move your verdict:
1. Draw the guide calendar with a failed read: name the calendar, give the last good read, say new busy times are not closing anything, and link to Connected calendars.
2. Draw Sat 15 May after one mark: that entry shown as marked, the other still to decide, and "stays closed until both are marked or clear".
3. Give the clash list and guide calendar rows a waiting state, with the time of the next read, and make the count and start time match what was just saved.
4. Put "Undo this mark" on the departure wherever it says "Marked as your Waypoint booking", and say what undoing does.
5. Add a summary to the guide calendar of what opened or closed by itself since the guide last looked, with a date and time in place of "at the last read".
6. Draw the result of "Stop sync and add the guide": sync stopped, which departures are on sale, which are closed by hand. State when the calendars are removed if the guide leaves half way.
7. Keep the PRD's words and add a line under them: which calendar is busy, and that the departure opens by itself once a read finds the time clear, with the time of the next read.
8. Draw the reading state, with the button unable to be pressed twice, and what shows if the read is slow.
9. Say before the button that removing cannot be undone and the link must be pasted again, and use one rule for which button is strong.
10. Take the button away and show the PRD's sentence as plain text, or make both calendars behave the same if the refusal must follow a press.

What would change your mind: watching the five pilot guides mark one of two entries, miss a failed read and look back after a departure reopens; if they can each say what is closed, what is waiting and why, findings 1 to 5 drop to minor, and if one sells a taken time because of any of them, that finding becomes a blocker.

## usability: the answer

Verdict: pass with changes
Screens judged: all 20, as picture and html, with their links followed. All are in `examples/waypoint/designs/PRD-002/`: calendar-first.html, connect-form.html, connect-refused.html, connect-empty.html, calendar-closed.html, clash-message.html, clashes.html, clash-marked.html, clash-changed.html, departure-reopen-refused.html, calendar-reopened.html, departure-changed.html, calendars-read.html, calendars-failed.html, message-not-read.html, calendar-remove.html, calendar-removed.html, second-guide.html, support-refused.html, traveller-trip.html
Why, in your own terms: A guide can finish each main flow. State is plain on almost every screen, refusals say what went wrong, and removing a calendar shows its cost first. The weak spot is the clash list: the one button on each clash puts a time back on sale, and the screen says so only after the tap. Several screens also name a next step without giving a way to take it, and a failed read is not shown on the page the guide uses most.
Findings:
1. major, clashes.html: "Is a busy time just your Waypoint booking, copied into your calendar? Mark it." Nothing here says that marking reopens the departure. The guide learns it on the next screen, "Fri 28 May opens at the next read". A guide with a different job at that time could tap the only button on the clash and put a taken time back on sale, which success criterion 4 rules out. Sat 22 May makes the slip likelier: it shows "0 of 4 booked, 1 held", yet the button says "This is my Waypoint booking".
2. major, calendar-reopened.html: Fri 28 May reads "Open" and "Marked as your Waypoint booking", with no link and no undo. "Undo" is drawn only on clash-marked.html, straight after the tap. A guide who spots a wrong mark later has no visible way back while the departure is on sale. The note on clash-marked.html recommends undo after reopening, but no screen offers it.
3. major, clashes.html: Sat 15 May has two busy times, each with its own "This is my Waypoint booking" button. No screen shows the clash after one is marked. The guide cannot tell whether the first tap worked, which time is left, or that the departure stays closed until both are marked.
4. major, clashes.html and clash-changed.html: "To cancel one or message the traveller, go to your bookings" is plain text with no link. This is the way out for every real clash, and the guide must leave, find the booking and remember which it was. clashes.html also never says that doing nothing is allowed; only clash-changed.html does ("If it is something else, leave it").
5. major, calendars-failed.html with calendar-reopened.html: the failure "Did not work, 16:05" is drawn only on Connected calendars. No guide calendar screen shows a failed read, and following "Guide calendar" back from the failure lands on "The latest try worked". The line "Your calendar last read" also does not say which calendar once two are connected. For up to 24 hours before the message, a guide could trust a calendar that has stopped closing departures (success criterion 5).
6. major, calendar-removed.html: the "Connected calendars" link on the other connected guide calendar screens is missing, though climbs.example.org is still connected. The guide cannot check or remove it from here, or reconnect the one just removed, which the note calls "the way back".
7. major, departure-reopen-refused.html: "This time is busy in your connected calendar. Change it there first." It does not say what happens next: the departure opens by itself after a later read, and some calendars take hours to show a change. A guide who changes it and comes straight back is refused again with the same words. With two calendars connected, it does not say which one to change.
8. major, connect-form.html and connect-refused.html: "Copy it from your calendar's sharing settings. It often ends in .ics." is all the help for the hardest step, which happens in another app. After the likely slip, "It opens a web page, not a calendar", the refusal offers the same line that has just failed. That puts "with no help" in success criterion 1 at risk.
9. minor, calendar-reopened.html: Thu 20 May says "Your calendar is clear. Reopen it when you like", but the row has no link or button. Only Sun 16 May's name is a link on this screen, so the next step has to be guessed.
10. minor, calendar-remove.html and second-guide.html: on one the filled button goes ahead ("Remove calendar"); on the other it backs out ("Go back and keep sync"). Both put departures back on sale, so a habit learnt on one leads to a slip on the other.
Change that would move your verdict:
1. Say above the buttons that marking puts the departure back on sale at the next read, and to leave it if the time is anything else. Say what to do when there is only a held seat.
2. Put a "Not my booking" or "Undo" action beside "Marked as your Waypoint booking" for as long as the mark lasts.
3. Draw Sat 15 May with one time marked, its undo, and "1 busy time left to decide. Still closed."
4. Link to that departure's bookings from each clash, and say on clashes.html that leaving a clash alone keeps the bookings and keeps the departure closed.
5. Draw the guide calendar with a failed read: name the calendar and when it was last read, and link to Connected calendars.
6. Put the "Connected calendars" link back on calendar-removed.html.
7. Keep the PRD words and add one line: which calendar, and that the departure opens by itself once a read finds the time clear.
8. In the refusal, say how the right link differs from a web page address and where to find it, with short steps for the common calendars.
9. Link the row to the departure, where Reopen is.
10. Use the same button order and weight on both screens, with the safe choice filled.
What would change your mind: watching the five pilot guides handle three clashes and a failed read unaided, with nobody reopening a taken time by mistake and everyone finding their bookings, would lower findings 1, 4 and 5; one guide putting a taken time back on sale from the clash list would raise finding 1 to a blocker.

## solo-guide: the answer

**1. Accept.** Yes, once the blocker is fixed. It leaves my bookings alone, and "Closed" against "Closed by you" is clear. I would change:

- **Blocker, guide calendar (1.5, 3.2, 4.5).** "Put it in your own calendar now, so Waypoint can close that time" sits under "some calendars take a few hours". I do as told and the day can stay on sale all night. Tell me to close it here by hand too, and put that action on the line.
- **Major, failed reads (4.2, 4.3).** You wait 24 hours to tell me. That is a whole evening of phone bookings. Tell me the same day.
- **Major, clash button (2.2).** "This is my Waypoint booking" does not say it puts the day back on sale. I learn that on the next screen.
- **Major, real clashes (2.2, 2.4).** I am told to "go to your bookings", with no link. Link each clash to its bookings.
- **Major, connecting (1.2, 1.3).** One line about "sharing settings" will not get me there on a phone. Give steps for common calendars, and say whether a spreadsheet works.
- **Major, removing and second guide (4.4, 5.1).** The lists do not say why each day was closed. I will not remember Tue 25. Show the busy time.
- **Minor, what we keep (1.2).** "Everything goes when you remove the calendar", yet something is kept until 30 June. Does that go too? Use a short list.
- **Minor, two calendars (4.5).** Mon 31 says "your calendar is busy", not which one.
- **Minor, after removing (4.5).** The connected calendars link has gone, just when I may want to reconnect.

**2. Adopt.** Yes, unchased. First I would find my link, connect, and check the month against the real one. Then the clashes. If I could not find the link in five minutes, it waits until Sunday, and Sunday gets skipped.

**3. A week on.** Yes, there is nothing to do each week. One double-booking it should have stopped and I am back to blocking by hand.

**4. Worst day.**
- Sunday 20:00: no more copying to Waypoint. The other site is still by hand.
- Thursday 21:00: I miss the roster change. If the roster is not in a calendar I can connect, nothing closes.
- Thursday 22:00: I say yes to a past client and put it in my phone. **It breaks here.** Saturday may stay open for hours.
- Friday 07:30: a traveller has booked Saturday. The clash message is useful, but late.
- Friday 08:00: I see both times, but must find the traveller myself.
- Friday 08:30 and evening: I cancel, and the review lands on me, as before.
- Saturday 06:00: the avalanche call is not touched by this.
- The week after: I stop blocking whole weeks only if I trust Thursday night.

**5. Ignore or quit.** Ignore it if I could not find the link. Work round it, blocking whole weeks, if it missed a phone booking. Leave for the site that already syncs if clashes kept ending as cancellations in my name.

Verdict: pass with changes

Why, in your own terms: This is what I asked for, and it treats my calendar as the real one. It never cancels anyone for me. But on the night I need it most, it lets me think I am covered when I may not be.

Claims:
- One calendar, every site a copy; some on a spreadsheet: Goals.
- Phone booking at 22:00, booked over by morning: A day in the life under pressure.
- Saying yes on my phone without a clash: Jobs to be done.
- Blocking whole weeks loses bookings: How they talk.
- Clashes would move me to a syncing site: What makes them switch or quit.
- Five minutes to find the link: my guess, not in my file.

What would make you say no: a traveller booked onto a day already in my own calendar, with no warning it was still on sale.

What would change your mind: a peak-season month connected, and not one booked traveller cancelled.

## traveller: the answer

### PER-004 on DES-001, version 2027-03-19

1. **Accept.** The trip page, yes. Closed is closed, and I don't need to know why. The part no screen shows, not yet. If the date closes while I'm paying, you take my money and the guide then decides whether I'm going. Nothing I was shown says I'd be told.
2. **Adopt.** There is nothing for me to set up. I'd pick Tue 18 May, 3 seats left, and still text Robin before booking flights.
3. **A week on.** I'd keep looking if Open dates turned out to be real. One more cancellation and I'm gone.
4. **Worst day.**
##   - September, anniversary scramble: if the guide's calendar had closed that date, I'd never have booked it.
##   - October, flights the same day: the date closes while I pay. My payment goes through, I take that as confirmed and book flights. **It breaks here.**
##   - November, the guide cancels: I get my refund, not my flights.
##   - The snowshoe weekend and the June charge: this changes neither.
5. **Ignore or quit.** Paying for an Open date and being cancelled because the guide was already busy.

**What I would change**

- **Blocker:** paying after the date has closed, with no warning shown to me. Before I pay, say the date has closed, the guide may still cancel, and not to book travel yet. Let me stop there without paying.
- **Major:** no sign of when the guide must decide, or how I'd hear. Give me a time limit and a clear yes or no message.
- **Major:** if a guide is holding a seat for me and the date closes, the page just says Closed. I'd think I had lost it. Tell me my hold still stands and when it ends.
- **Minor:** Closed doesn't say whether it is full or might come back.
- **Minor:** Open doesn't say what could still stop the trip, such as weather or too few people. That gap may be older than this change.

**Verdict:** pass with changes

**Why, in your own terms:** Closing dates the guide can't do is what I've been asking for. But taking my money for a closed date and deciding later is how I lose flights. Tell me before I pay.

**Claims:**
- I want a seat that will run, so I can book travel: Jobs to be done.
- I book flights the same day, and a refund doesn't cover them: A day in the life under pressure; The measures they are judged on.
- I need to know when a hold ends: Jobs to be done; Frustrations.
- I want the rules before paying: Goals.
- Another cancellation sends me elsewhere: What makes them switch or quit.

**What would make you say no:** Being charged for a closed date without being told the guide could still cancel.

**What would change your mind:** Seeing that warning before the pay button, with a time by which the guide must answer.

## The briefs

The screens list, the PRD's Rules, Words on screen and Who may change it sections as they stood on 18 March, and the success criteria were the same in every lens's brief. They are given once. Each member also had its own file in full: the lens files in the factory's `councils/lenses/`, and the persona files in `context/personas/`.

You review a design as the accessibility-and-inclusion lens. Judge only by the principle in your file below.

Subject: DES-001, Calendar sync for solo guides prototype, version 2027-03-19, mode prototype

Screens, all drawn for a phone 390 pixels wide:
- `examples/waypoint/designs/PRD-002/calendar-first.html` (picture: `examples/waypoint/designs/PRD-002/screens/calendar-first.png`): Connect a calendar (solo guide), first use. Rules 1 and 2: connecting is optional, and starts in the guide calendar
- `examples/waypoint/designs/PRD-002/connect-form.html` (picture: `examples/waypoint/designs/PRD-002/screens/connect-form.png`): Connect a calendar (solo guide), normal: paste the link. Rules 2 and 4: paste a link, after reading what Waypoint keeps
- `examples/waypoint/designs/PRD-002/connect-refused.html` (picture: `examples/waypoint/designs/PRD-002/screens/connect-refused.png`): Connect a calendar (solo guide), refused: link cannot be read. Rule 3: refused at once, with the reason, and nothing saved
- `examples/waypoint/designs/PRD-002/connect-empty.html` (picture: `examples/waypoint/designs/PRD-002/screens/connect-empty.png`): Connect a calendar (solo guide), empty: no busy times found. Rules 2, 6 and 18: connected and read, with nothing in it
- `examples/waypoint/designs/PRD-002/calendar-closed.html` (picture: `examples/waypoint/designs/PRD-002/screens/calendar-closed.png`): Connect a calendar (solo guide), success: the first read closes departures. Rules 5, 9 to 12, 18 and 21: busy times close what they overlap, and only that
- `examples/waypoint/designs/PRD-002/clash-message.html` (picture: `examples/waypoint/designs/PRD-002/screens/clash-message.png`): Decide on clashes (solo guide), normal: one message lists every new clash. Rule 25: one message a read, and never the busy times
- `examples/waypoint/designs/PRD-002/clashes.html` (picture: `examples/waypoint/designs/PRD-002/screens/clashes.png`): Decide on clashes (solo guide), normal: three clashes to decide. Rules 12, 13, 14 and 24: each departure beside its busy time, and the guide decides
- `examples/waypoint/designs/PRD-002/clash-marked.html` (picture: `examples/waypoint/designs/PRD-002/screens/clash-marked.png`): Decide on clashes (solo guide), waiting: marked, opens at the next read. Rule 24: the entry is ignored for this departure, and the next read reopens it
- `examples/waypoint/designs/PRD-002/clash-changed.html` (picture: `examples/waypoint/designs/PRD-002/screens/clash-changed.png`): Decide on clashes (solo guide), edge: a marked time has changed. Rule 24: a changed time counts again, and the guide is asked
- `examples/waypoint/designs/PRD-002/departure-reopen-refused.html` (picture: `examples/waypoint/designs/PRD-002/screens/departure-reopen-refused.png`): Run the guide calendar (solo guide), refused: reopen while busy. Rule 15: nobody can reopen it while a calendar shows the time as busy
- `examples/waypoint/designs/PRD-002/calendar-reopened.html` (picture: `examples/waypoint/designs/PRD-002/screens/calendar-reopened.png`): Run the guide calendar (solo guide), normal: a time clears and its departure opens. Rule 16: opens by itself, unless the guide also closed it by hand
- `examples/waypoint/designs/PRD-002/departure-changed.html` (picture: `examples/waypoint/designs/PRD-002/screens/departure-changed.png`): Run the guide calendar (solo guide), waiting: a changed start time, before the next read. Rule 28: the next read closes or reopens a changed departure
- `examples/waypoint/designs/PRD-002/calendars-read.html` (picture: `examples/waypoint/designs/PRD-002/screens/calendars-read.png`): Look after connected calendars (solo guide), normal: two calendars, both read. Rules 2, 6, 8 and 18: when each was last read, and never its link
- `examples/waypoint/designs/PRD-002/calendars-failed.html` (picture: `examples/waypoint/designs/PRD-002/screens/calendars-failed.png`): Look after connected calendars (solo guide), partial: one calendar cannot be read. Rules 17 and 18: the failed try shows, and closed departures stay closed
- `examples/waypoint/designs/PRD-002/message-not-read.html` (picture: `examples/waypoint/designs/PRD-002/screens/message-not-read.png`): Look after connected calendars (solo guide), stale: not read for 24 hours. Rule 19: one message once a calendar has not been read for 24 hours
- `examples/waypoint/designs/PRD-002/calendar-remove.html` (picture: `examples/waypoint/designs/PRD-002/screens/calendar-remove.png`): Look after connected calendars (solo guide), undo: what reopens, before removing. Rules 15, 20 and 26: every departure that will reopen, with a way to close it or keep the calendar
- `examples/waypoint/designs/PRD-002/calendar-removed.html` (picture: `examples/waypoint/designs/PRD-002/screens/calendar-removed.png`): Look after connected calendars (solo guide), success: removed, and departures reopened. Rule 20: what only that calendar closed opens at once
- `examples/waypoint/designs/PRD-002/second-guide.html` (picture: `examples/waypoint/designs/PRD-002/screens/second-guide.png`): Add a second guide (solo guide), edge: a second guide stops sync. Rule 27: a plain warning, the list, and a way back
- `examples/waypoint/designs/PRD-002/support-refused.html` (picture: `examples/waypoint/designs/PRD-002/screens/support-refused.png`): Support looks at the account (support agent), refused: only the guide can remove a calendar. Who may change it, rows 1 and 3: what support sees, and the refusal
- `examples/waypoint/designs/PRD-002/traveller-trip.html` (picture: `examples/waypoint/designs/PRD-002/screens/traveller-trip.png`): A traveller looks at the trip (traveller), normal: closed is closed. Rule 22: closed by a busy time looks exactly like closed by hand

The grey bands above and below each screen are the reviewer's frame, not the product. The questions in them are open, and the screen shows the recommended answer.

The PRD sections these screens show, word for word:

#### Rules

"Calendar" means the guide's own. The "guide calendar" is the page in Waypoint where they open and close departures.

1. Connecting a calendar is optional, and the listing form never asks for one.
2. A guide connects a calendar by pasting its link into their guide calendar, and can connect several. Until the decision in Order 4, only invited solo guides can. (D7)
3. If Waypoint cannot read a link, it refuses it at once, says why, and saves nothing.
4. The connect screen tells the guide what Waypoint keeps and when it is deleted, before they connect.
5. From each calendar, Waypoint keeps the start and end of each busy time, whether it is marked tentative, and the guide's own mark under rule 24. It never stores or shows an event's title, description, place or guests.
6. The calendar's link is a secret. Once saved, nobody sees it again, the guide included; they see only the name of the site it points to. It never appears in a log. (DEC-022)
7. Waypoint deletes each busy time, and any mark on it, once it has ended.
8. Waypoint reads a calendar as soon as it is connected, then every 30 minutes.
9. A busy time closes every departure of that guide it overlaps, and no others. A departure runs from its start time for the length of the trip; one lasting several days runs to the end of its last date. (DEC-013)
10. A tentative time and an all-day time close a departure just as any other busy time does. (DEC-008)
11. Times that only touch do not overlap. A busy time ending at 09:00 leaves a 09:00 departure open. (DEC-008)
12. Times are compared across time zones, so 10:00 in Chamonix is 09:00 in London. An all-day time, or one with no time zone, is read in the local time of the departure's meeting point. (DEC-012, DEC-019)
13. A read never cancels, moves or refunds a booking. The guide sees each clash, with the departure and the busy time, and decides what to do. Cancelling and refunds work as they do today.
14. If a traveller has started to pay, or has a seat held for them, when the departure closes, they can still pay. The guide sees it as a clash. Holding a seat after the close works as it does after a close by hand. (DEC-007, D2, D14)
15. While any connected calendar still shows the time as busy, nobody can reopen the departure, except under rule 24. A guide who tries reads: "This time is busy in your connected calendar. Change it there first." (D13)
16. When a read finds that no connected calendar is busy at that time any more, the departure opens again by itself. If the guide also closed it by hand, it stays closed until they reopen it.
17. If a calendar cannot be read, every departure it closed stays closed until a read works or the guide removes the calendar.
18. The guide sees, beside each connected calendar, when it was last read, whether the latest try worked, and the line "Some calendars take a few hours to show changes." (D8)
19. When a calendar has not been read for 24 hours, Waypoint sends the guide one message. A new failure after a good read sends a new one.
20. A guide can remove a calendar. Waypoint deletes its link and every busy time from it. Departures that only that calendar kept closed open again at once, unless the guide also closed them by hand.
21. Once a guide connects a calendar, the guide calendar tells them: "Taken a booking by phone? Put it in your own calendar now, so Waypoint can close that time." Waypoint has no form for these.
22. A traveller sees a departure closed by a busy time exactly as one closed by hand. No traveller page says a guide's availability is synced, live or real time.
23. During the pilot, Waypoint counts how many times each guide's calendars close an open departure, and how many of those rested only on a tentative time that never became firm. A close the guide marks under rule 24 is not counted. Above one in ten, rule 10 is looked at again. (DEC-008, D15, D17)
24. On a clash, the guide can choose "This is my Waypoint booking". Waypoint then ignores that calendar entry for that departure, and the next read reopens it if nothing else closes it. Each entry needs its own mark. If a marked entry changes, it counts again and the guide is asked. (D1, D12)
25. After each read, if there are new clashes, the guide gets one message: "Your calendar is busy during these departures, which have bookings or held seats: [list]. Held seats can still be paid for. Open Waypoint to decide." It never states the busy times. A departure is listed once until its clash clears. (D3, D16)
26. Before a guide removes a calendar, they see every departure that will reopen, and can close any by hand or keep the calendar. (D4)
27. Before a connected guide adds a second guide, Waypoint says: "If you add a second guide, calendar sync stops and these departures go back on sale: [list]. Close any you cannot run, or go back." If they go on, their calendars are removed first. (D5)
28. When a guide lists a departure, or changes its date, start time, length or meeting point, the next read closes or reopens it. (D11)
29. The counts in rule 23 hold no dates or times. They, and the closing times on booking records, are deleted once the pilot is read, by 2027-06-30.

##### Words on screen

| Where | What the guide reads |
|---|---|
| Connect screen (rule 4) | "We keep your calendar's link secret, and store only when you are busy, which times are tentative and which you mark as Waypoint bookings; each time goes when it ends, and everything goes when you remove the calendar. Until 30 June 2027 we also keep how often, and when, your calendar closes a departure." |
| Calendar not read for 24 hours (rule 19) | "We have not been able to read your calendar since [time]. Departures it closed stay closed, and new busy times will not close anything. Check the link, or close dates by hand." |

##### Who may change it

| Setting or action | Can change it | Can view, not change | Shown to anyone else |
|---|---|---|---|
| Connect or remove a calendar | the guide, on their own account | support agents: the site's name, and when it was last read | Anyone else who tries sees "Only the guide can connect or remove this calendar." Nothing changes |
| Reopen a departure while its time is busy | the guide, only by rule 24 | nobody | The words in rule 15 |
| Busy times | nobody | the guide | Support agents see only "Busy (connected calendar)". |
| The pilot count | nobody | the product manager | Not shown |


Comparison: none

Success criteria:
1. A guide connects a calendar with no help and can say, before connecting, what Waypoint keeps and when each thing is deleted.
2. From any screen a guide can say which departures are closed, and whether their calendar or they closed them.
3. A guide with three clashes can deal with each one, by keyboard alone or by screen reader, without cancelling a booking by mistake.
4. A guide never puts a taken time back on sale without having seen that it will reopen.
5. A guide knows when a calendar has stopped being read, and what to do about it.


### The traveller's brief, where it differed

In words, because no screen shows it: a guide's own calendar now closes a date on the trip page. If you had started to pay, or a guide was holding a seat for you, when the date closed, you can still pay, and the guide then decides whether to keep your booking or cancel and refund it as today.
