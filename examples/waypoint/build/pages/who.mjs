// Who may open a page or press a button. Each wraps the function that answers, and refuses everyone else.
import { mayConnect } from '../lib/accounts.mjs';
import { departuresOf } from '../lib/departures.mjs';

export const ONLY_GUIDE_CONNECTS = 'Only the guide can connect or remove this calendar.';

export const guideOnly = (handler, words = 'Only a guide can open this page.') => (ctx) =>
  ctx.me?.role === 'guide' ? handler(ctx) : ctx.refuse(words);

// Hands the page one of the guide's own departures, and nobody else's.
export const ownDeparture = (handler) => guideOnly((ctx) => {
  const d = departuresOf(ctx.state, ctx.me.id).find((x) => x.id === ctx.params.id);
  return d ? handler(ctx, d) : ctx.notFound();
});

// Only an invited guide who works alone may connect. Another guide is told nothing about it.
export const invitedOnly = (handler) => guideOnly((ctx) => (mayConnect(ctx.state, ctx.me) ? handler(ctx) : ctx.notFound()), ONLY_GUIDE_CONNECTS);
