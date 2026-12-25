# What the design review's changes cost, 22 March 2027

Written by the engineering lead for Sam Rivera, who asked for prices before deciding.

- **A line for a traveller who pays after the date has closed.** Half a day, on the page and the email that confirm a booking today. It fits in the last day of the plan, so the build still ends on 7 May. A page that stops them before they pay would touch the payment step, and takes four days. I would not start that now.
- **Closing a new or moved departure while a calendar cannot be read.** Nothing extra. The check runs every 30 minutes on the busy times we hold, whether or not the read worked.
- **Undoing a mark, showing a failed read on the guide calendar, and the changed words.** Already inside my numbers. No screen work starts before 5 April.
- **A message to the guide sooner than 24 hours.** Nothing to build, but in our spike 11 of 14 failed reads worked again within two hours, so you would mostly send false alarms.
