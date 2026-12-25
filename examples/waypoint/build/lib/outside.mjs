// The world outside Waypoint: a small calendar server on this machine. It stands in for the sites a guide's
// calendar lives on, and answers for calendar.example.com and climbs.example.org. Nothing goes to the internet.
// Its own page lets you play the guide: change a calendar, or stop it answering.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { html, page } from './html.mjs';
import { publicFile, readForm } from './web.mjs';

export const SITES = ['calendar.example.com', 'climbs.example.org'];
const OFF = '.off';

export async function startOutside({ dir, port }) {
  // Turns /calendar.example.com/robin.ics into a file, and never one outside the folder.
  const fileFor = (urlPath) => {
    const parts = urlPath.split('/').filter(Boolean).map(decodeURIComponent);
    if (!SITES.includes(parts[0]) || parts.some((p) => p.includes('/') || p.includes('\\') || p.startsWith('.'))) return null;
    return path.join(dir, ...parts);
  };
  const server = http.createServer(async (req, res) => {
    const send = (status, type, body, more = {}) => { res.writeHead(status, { 'content-type': type, ...more }); res.end(body); };
    try {
      const { pathname } = new URL(req.url, 'http://outside');
      if (pathname === '/' && req.method === 'GET') return send(200, 'text/html; charset=utf-8', editor(dir));
      const shared = publicFile(pathname);
      if (shared) return send(200, shared.type, shared.text);
      const file = fileFor(pathname);
      if (req.method === 'POST' && file && fs.existsSync(path.dirname(file))) {
        const form = await readForm(req);
        if (form.get('do') === 'stop') fs.renameSync(file, file + OFF);
        else if (form.get('do') === 'start') fs.renameSync(file + OFF, file);
        else fs.writeFileSync(file, form.get('text'));
        return send(303, 'text/plain', '', { location: '/' });
      }
      const found = [file, `${file}.html`].find((f) => file && fs.existsSync(f) && fs.statSync(f).isFile());
      if (!found) return send(404, 'text/plain', 'Not found');
      return send(200, found.endsWith('.ics') ? 'text/calendar; charset=utf-8' : 'text/html; charset=utf-8', fs.readFileSync(found));
    } catch {
      return send(400, 'text/plain', 'Bad request');
    }
  });
  await new Promise((done) => { server.listen(port, '127.0.0.1', done); });
  const at = `http://127.0.0.1:${server.address().port}`;
  return {
    url: at,
    stop: () => new Promise((done) => { server.close(done); server.closeAllConnections(); }),
    open: (link) => open(at, link),
  };
}

// What a link opens: { text }, or null when it opens nothing.
async function open(at, link) {
  let url;
  try { url = new URL(link); } catch { return null; }
  if (!['http:', 'https:', 'webcal:'].includes(url.protocol) || !SITES.includes(siteOf(link))) return null;
  try {
    const res = await fetch(`${at}/${siteOf(link)}${url.pathname}`, { signal: AbortSignal.timeout(5000) });
    const text = await res.text();
    return res.ok && text.trim() ? { text } : null;
  } catch {
    return null;
  }
}

export const siteOf = (link) => new URL(link).hostname.toLowerCase();

function editor(dir) {
  const files = SITES.flatMap((site) => {
    const folder = path.join(dir, site);
    return fs.existsSync(folder) ? fs.readdirSync(folder).filter((f) => /\.ics(\.off)?$/.test(f)).sort().map((f) => ({ site, name: f.replace(OFF, ''), off: f.endsWith(OFF), text: fs.readFileSync(path.join(folder, f), 'utf8') })) : [];
  });
  return page('The guide\'s own calendars', html`
    <h1>The guide's own calendars</h1>
    <p>This page is not Waypoint. It stands in for the sites where a guide keeps their real calendar. Change an entry, save, then let 30 minutes pass in Waypoint.</p>
    ${files.map((f) => html`
      <section class="cal">
        <h2>${f.site}: ${f.name}</h2>
        <p>Link to paste into Waypoint: <code>https://${f.site}/${f.name}</code></p>
        ${f.off ? html`
          <p><strong>Not answering.</strong> Waypoint cannot read it.</p>
          <form method="post" action="/${f.site}/${f.name}"><button class="btn second" name="do" value="start">Answer again</button></form>` : html`
          <form method="post" action="/${f.site}/${f.name}">
            <div class="field"><label for="${f.site}-${f.name}">Calendar file</label>
            <textarea id="${f.site}-${f.name}" name="text" rows="14" spellcheck="false">${f.text}</textarea></div>
            <p><button class="btn" name="do" value="save">Save</button></p>
            <p><button class="btn second" name="do" value="stop">Stop answering</button></p>
          </form>`}
      </section>`)}`);
}
