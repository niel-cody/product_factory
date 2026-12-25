// Who is on a guide's account. A solo guide works alone on it, and only an invited solo guide may connect a calendar.
export const accountOf = (person) => person.account ?? person.id;
export const isSolo = (state, guide) => state.people.filter((p) => p.role === 'guide' && accountOf(p) === accountOf(guide)).length === 1;
export const mayConnect = (state, guide) => Boolean(guide.invited) && isSolo(state, guide);
