// Starts the practice Waypoint. Run: node server.mjs
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { forgetClearedClashes } from './lib/clashes.mjs';
import { html, page } from './lib/html.mjs';
import { startOutside } from './lib/outside.mjs';
import { openStore } from './lib/store.mjs';
import { publicFile, readForm } from './lib/web.mjs';
import * as clashes from './pages/clashes.mjs';
import * as guide from './pages/guide.mjs';
import * as manager from './pages/manager.mjs';
import * as practice from './pages/practice.mjs';
import * as removal from './pages/removal.mjs';
import * as support from './pages/support.mjs';
import * as traveller from './pages/traveller.mjs';

// "GET /departures/:id" -> the function that answers it.
const ROUTES = [practice, guide, clashes, removal, support, traveller, manager].flatMap((m) => Object.entries(m.routes)).map(([key, handler]) => {
  const [method, pattern] = key.split(' ');
  return { key, method, handler, match: new RegExp(`^${pattern.replace(/:(\w+)/g, '(?<$1>[\\w-]+)')}$`), fixed: !pattern.includes(':') };
}).sort((a, b) => b.fixed - a.fixed);

export async function startApp({ port, outsidePort = 0, dataDir, outsideDir, seed }) {
  const store = openStore(dataDir, seed);
  const outside = await startOutside({ dir: outsideDir, port: outsidePort });
  const app = { store, outside };

  // One request at a time, so two people pressing at once never undo each other's change.
  let queue = Promise.resolve();
  const server = http.createServer((req, res) => {
    queue = queue.then(() => answer(app, req, res)).catch(() => { res.destroy(); });
  });
  await new Promise((done) => { server.listen(port, '127.0.0.1', done); });
  return {
    url: `http://127.0.0.1:${server.address().port}`,
    outsideUrl: outside.url,
    async stop() {
      await new Promise((done) => { server.close(done); server.closeAllConnections(); });
      await outside.stop();
    },
  };
}

async function answer(app, req, res) {
  const url = new URL(req.url, 'http://waypoint');
  const shared = publicFile(url.pathname);
  if (shared) { res.writeHead(200, { 'content-type': shared.type }); return res.end(shared.text); }

  const { store } = app;
  const { state } = store;
  const who = /(?:^|;\s*)who=([\w-]+)/.exec(req.headers.cookie ?? '')?.[1];
  const me = state.people.find((p) => p.id === who);

  const render = (title, body, status = 200) => ({ status, body: page(`${title} | Waypoint`, body, practice.practiceBar({ state: store.state, me })) });
  const say = (status, words) => render(words, html`<p class="brand">Waypoint</p><h1>${words}</h1>`, status);
  const route = ROUTES.find((r) => r.method === req.method && r.match.test(url.pathname));
  const ctx = {
    app, state, me, render,
    query: url.searchParams,
    params: route?.match.exec(url.pathname).groups ?? {},
    redirect: (to, headers = {}) => ({ status: 303, headers: { location: to, ...headers } }),
    refuse: (words) => say(403, words),
    notFound: () => say(404, 'Page not found'),
  };

  let reply;
  try {
    if (req.method === 'POST') ctx.form = await readForm(req);
    if (!route) reply = ctx.notFound();
    else if (!me && req.method === 'GET' && route.key !== 'GET /') reply = ctx.redirect('/');
    else reply = await route.handler(ctx);
    if (req.method === 'POST') { forgetClearedClashes(state); store.save(); }
  } catch (error) {
    // Go back to what was last saved, so half a change is never kept.
    store.load();
    store.log(`error: ${error.name} in ${route?.key}`);
    reply = say(500, 'Something went wrong. Nothing was changed.');
  }
  // The route's pattern is logged, never the address or the form: either could hold a link.
  store.log(`${route?.key ?? 'unknown page'} ${me?.id ?? 'nobody'} ${reply.status}`);
  res.writeHead(reply.status, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'referrer-policy': 'same-origin', ...reply.headers });
  res.end(reply.body);
}

// ---- Started from the command line -----------------------------------------------------------

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const outsideDir = path.join(here, '.outside');
  if (!fs.existsSync(outsideDir)) fs.cpSync(path.join(here, 'calendars'), outsideDir, { recursive: true });
  const running = await startApp({
    port: Number(process.env.PORT ?? 4100),
    outsidePort: Number(process.env.OUTSIDE_PORT ?? 4101),
    dataDir: path.join(here, '.data'),
    outsideDir,
    seed: JSON.parse(fs.readFileSync(path.join(here, 'data', 'seed.json'), 'utf8')),
  });
  console.log(`Waypoint, practice copy:      ${running.url}`);
  console.log(`The guide's own calendars:    ${running.outsideUrl}`);
}
