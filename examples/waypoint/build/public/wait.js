// While a calendar is read: one press, a new label, and the same words for a screen reader.
// Every page works without this.
for (const button of document.querySelectorAll('[data-wait]')) {
  button.form.addEventListener('submit', (event) => {
    if (button.getAttribute('aria-disabled')) return event.preventDefault();
    button.setAttribute('aria-disabled', 'true');
    button.textContent = button.dataset.wait;
    document.getElementById('wait').textContent = button.dataset.wait;
  });
}
// Going back must not bring back a button stuck in its wait.
addEventListener('pageshow', (event) => { if (event.persisted) location.reload(); });
// Enter on a tick box does nothing. Space ticks it. (pages/removal.mjs says what happens without this.)
addEventListener('keydown', (event) => { if (event.key === 'Enter' && event.target.type === 'checkbox') event.preventDefault(); });
