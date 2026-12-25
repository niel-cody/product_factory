// Makes HTML safely: whatever goes into html`...` is escaped, unless it is html already.
class Html { constructor(text) { this.text = text; } toString() { return this.text; } }

const escape = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
function put(v) {
  if (v === null || v === undefined || v === false) return '';
  if (Array.isArray(v)) return v.map(put).join('');
  return v instanceof Html ? v.text : escape(v);
}
export const html = (parts, ...values) => new Html(parts.reduce((out, part, i) => out + put(values[i - 1]) + part));

// The outline every page shares. "tools" is the practice bar, which the real product would not have.
export const page = (title, body, tools = '') => html`<!doctype html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <link rel="stylesheet" href="/style.css">
  <script src="/wait.js" defer></script>
</head>
<body>
  ${tools}
  <main>
    ${body}
  </main>
</body>
</html>
`.toString();
