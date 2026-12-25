// Which busy time is which, from one read to the next, and the guide's own marks on them.
//
// Waypoint keeps nothing that tells two entries at the same hours apart (PRD-002, rule 5). So a busy time is known by
// its start and end alone, and if the number of entries at those hours changes, the marks there are dropped (rule 24).
//
// A mark is "This is my Waypoint booking": one busy time, for one departure. It is kept on the busy time itself, as
// marks: [departure ids], so it goes whenever the busy time does. asked: [departure ids] is there instead once a mark
// has been dropped, so that the guide can be asked again.

export const isMarked = (busy, d) => Boolean(busy.marks?.includes(d.id));

export function setMark(busy, d) {
  busy.marks = [...(busy.marks ?? []).filter((id) => id !== d.id), d.id];
  dropFrom(busy, 'asked', d);
}
export const removeMark = (busy, d) => dropFrom(busy, 'marks', d);

function dropFrom(busy, list, d) {
  const left = (busy[list] ?? []).filter((id) => id !== d.id);
  if (left.length) busy[list] = left;
  else delete busy[list];
}

const hours = (b) => `${b.start} ${b.end}`;
const asksOf = (b) => [...(b.marks ?? []), ...(b.asked ?? [])];

// Takes the busy times held and those just read, and gives back the new list. A busy time keeps its id and marks while
// as many as before have its hours. At other hours it is a new one, with a new id, so a page still showing the old
// hours cannot mark it. isOver(busy, id) says whether a busy time is over that departure.
export function followEntries(before, now, newId, isOver) {
  const was = Map.groupBy(before, hours);
  const is = Map.groupBy(now, hours);
  // The departures that had a mark on hours the calendar no longer holds. The guide is asked about what is there now.
  const lost = [...new Set([...was].filter(([key]) => !is.has(key)).flatMap(([, held]) => held.flatMap(asksOf)))];

  return [...is].flatMap(([key, list]) => {
    const held = was.get(key) ?? [];
    if (!held.length) return list.map((b) => entry(newId(), b, { asked: lost.filter((id) => isOver(b, id)) }));
    // One more, or more: any of them could be the one that was marked.
    if (list.length > held.length) {
      const asked = [...new Set(held.flatMap(asksOf))];
      return list.map((b, i) => entry(held[i]?.id ?? newId(), b, { asked }));
    }
    // Fewer: nobody can say which are left, so each is a new one. Only if all were marked was what is left marked.
    if (list.length < held.length) {
      const asked = asksOf(held[0]).filter((id) => held.every((x) => asksOf(x).includes(id)));
      return list.map((b) => entry(newId(), b, { asked }));
    }
    const left = [...held];
    return list.map((b) => {
      const same = left.find((x) => x.tentative === b.tentative) ?? left[0];
      left.splice(left.indexOf(same), 1);
      return entry(same.id, b, same);
    });
  });
}

const entry = (id, { start, end, tentative }, { marks, asked }) => ({
  id, start, end, tentative, ...(marks?.length ? { marks } : {}), ...(asked?.length ? { asked } : {}),
});
