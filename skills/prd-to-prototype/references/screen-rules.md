# Screen rules

How each HTML file is built, so the prototype opens anywhere, reads honestly and can be reviewed screen by screen. The folder layout and the verbs are in the html adapter (`adapters/html/ADAPTER.md` in the factory).

## Files

- Plain HTML and one shared `style.css`. A state is its own file, named `<flow>-<state>.html` (`connect-error.html`), never a script toggle, so a review can cite it by name.
- At most one small `proto.js`, only for behaviour inside one state: opening a menu, showing a confirm. Every screen still makes sense with the script off.
- Nothing reaches off the machine: no remote fonts, scripts, stylesheets, images or analytics, and no absolute paths. Use the system font stack, local images or inline SVG. The prototype must work on a train with no signal.
- Relative links only. Every screen links back to `index.html` and to the next and previous states in its flow.

## Each screen

```html
<!doctype html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="design" content="DES-001">
  <meta name="state" content="Look after connected calendars: partial: the guide calendar when one read fails">
  <title>Look after connected calendars: partial: the guide calendar when one read fails</title>
  <link rel="stylesheet" href="style.css">
</head>
```

The body holds three parts, in this order:

1. **The frame bar** (`class="frame"`): flow, state, step n of m, and links to the map and the neighbouring states. It is not part of the product, so it looks plainly different from the screen.
2. **The screen** (`<main>`): what the person would see, with one `h1`.
3. **The note** (`class="note"`): what the screen shows (the PRD rule, story criterion or decision, as a statement), where its words come from, and any question with its recommended answer.

## Words

- Words the PRD gives are copied exactly, and the element carries their source: `<span data-source="PRD-002 rule 15">`.
- Every other word a person would read on the screen (headings, labels, buttons, messages) sits inside `<span class="drafted">`. Reviewers judge drafted words as proposals; the PRD's owner settles them.
- The marker is off when a screen opens, so a user in a test sees a clean product. A tick box in the frame bar, "Mark drafted words", turns it on for a reviewer. When on, it shows without colour, so it survives a grey-scale print:

```css
.show-drafted .drafted { border-bottom: 2px dashed currentColor; }
```

- No placeholder text, ever. Search every file for: lorem, ipsum, TODO, TBC, TBD, xxx, placeholder, "Button", "Label", "Text here", "Name here", "Click here". A word you cannot source yet is drafted, not left blank.

## Data

- Draw names, trips, dates, counts and places from the workspace: the glossary, the PRD's examples, the stories' examples tables. Use none of the signals' personal details.
- Where the workspace gives none, invent a plainly fictional value and list it in the front file as illustrative.
- Keep it consistent: the same departure, guide and date read the same on every screen they appear on.

## Look

- One rule for which button is filled, on every screen. Where a choice can do harm, fill the safe one.
- If the workspace holds a style guide or design tokens, use them. Otherwise keep the look plain and neutral: system fonts, one accent colour, generous spacing. The prototype tests the flow and the words, so decoration only distracts the review.
- Draw the screen at the size the persona uses it. A guide on a phone gets a narrow screen; an office manager at a desk gets a wide one.

## Accessibility basics

- `lang` set; one `h1`; headings in order.
- One action has one label on every screen, the PRD's where it gives one. Do not vary it for a special case, such as a held seat: put the difference in a line beside it.
- Every input has a `<label>`; every button and link says what it does.
- Focus is visible on every control (`:focus-visible` with an outline of at least 2px).
- Text contrast at least 4.5 to 1, large text 3 to 1, including the drafted marker and the note.
- Nothing is shown by colour alone: a closed date says "Closed" or carries an icon with text.
- Every control can be reached by Tab, in reading order.
- No two controls on a screen share a name. Add what sets them apart to the accessible name: "This is my Waypoint booking, Sat 15 May, 12:00".
- A message that appears after a press (`role="alert"` or `role="status"`) is announced, and the note says where focus goes.
- At 200% zoom on the size it is drawn for, nothing scrolls sideways.

## The map, `index.html`

- At the top: the DES id, the PRD id and its `updated` date, the count of screens and of open questions, and a one-line legend for the drafted marker.
- One section per flow, or per story when the PRD was cut that way, in the order a user meets them. Each entry: the state name, its link, what it shows, and a question flag where one applies.
- A short list at the end of what no screen shows, copied from the front file.

## Verify checklist

`scripts/check-prototype.mjs` checks points 1 to 5. Run the rest in a fresh pass that sees only the folder and the plan.

1. Every row in the plan has a file, and every file is on the map.
2. Every `href` and `src` resolves to a file in the folder. None starts with `http`, `//` or `/`.
3. No `@import` or `url()` in the CSS points off the machine.
4. The placeholder search finds nothing.
5. Every screen has `lang`, one `h1`, labelled controls, a focus style and a link to the map.
6. Text and marker contrast are at least 4.5 to 1.
7. Tabbing through each screen reaches every control in order (needs a browser; without one, read the source order and say so).
8. Screenshots in `screens/`, one per screen with the same base name, or a line in the front file saying why they were skipped.
