// What Sam Rivera sees: the pilot's counts, and never a date or a time.
import { aboveOneInTen, countsOf, inPilot } from '../lib/counts.mjs';
import { html } from '../lib/html.mjs';
import { brand, facts } from './parts.mjs';

export const routes = {
  'GET /counts': ({ me, state, render, refuse }) => {
    if (me?.role !== 'manager') return refuse('Only Sam Rivera can open this page.');
    if (!inPilot(state)) {
      return render('Pilot counts', html`
    ${brand}
    <h1>Pilot counts</h1>
    <p>The pilot is over, and its counts have been deleted.</p>`);
    }
    const guides = state.people.filter((p) => p.role === 'guide' && p.invited).map((p) => ({ name: p.name, ...countsOf(state, p.id) }));
    const sum = (key) => guides.reduce((n, g) => n + g[key], 0);
    const all = { closes: sum('closes'), forNothing: sum('forNothing') };
    return render('Pilot counts', html`
    ${brand}
    <h1>Pilot counts</h1>
    <p>How often each guide's calendars closed an open departure. A close is left out while every busy time behind it is marked as a Waypoint booking.</p>
    <table>
      <thead><tr><th scope="col">Guide</th><th scope="col">Closes</th><th scope="col">For nothing</th></tr></thead>
      <tbody>${guides.map((g) => html`
        <tr><th scope="row">${g.name}</th><td>${g.closes}</td><td>${g.forNothing}</td></tr>`)}
      </tbody>
      <tfoot><tr><th scope="row">All pilot guides</th><td>${all.closes}</td><td>${all.forNothing}</td></tr></tfoot>
    </table>
    <p>For nothing: only tentative times held it, and none became firm.</p>
    <h2>All pilot guides together</h2>
    ${facts([['For nothing', `${all.forNothing} of ${all.closes}`], ['Above one in ten', aboveOneInTen(all) ? 'Yes' : 'No']])}
    <p>Above one in ten, the rule that a tentative time closes a departure is looked at again.</p>`);
  },
};
