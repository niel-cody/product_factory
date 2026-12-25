// Email, pretended: each message is kept in the outbox, and nobody is sent anything.
// The log has no line for one. A read sends little but clash messages, so even "mail sent" would say when a date closed.
// body is a list of parts: { text }, { list: [...] } or { link, to }.
export function send(store, { to, kind, subject, body }) {
  const mail = { id: store.newId('mail'), to, kind, subject, body, at: store.state.now };
  store.state.mails.push(mail);
  return mail;
}
