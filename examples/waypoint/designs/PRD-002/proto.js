// Remembers "Mark drafted words" from one screen to the next. Every screen works without it.
const marks = document.getElementById('marks');
try { marks.checked = localStorage.getItem('des-001-marks') === 'on'; } catch { /* no storage: the box still works */ }
marks.addEventListener('change', () => {
  try { localStorage.setItem('des-001-marks', marks.checked ? 'on' : 'off'); } catch { /* as above */ }
});
// Going back must not bring back a button stuck in its wait.
addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });
// The wait while a calendar is read: one press, a new label, and a status for screen readers.
for (const b of document.querySelectorAll('[data-wait]')) {
  b.addEventListener('click', (e) => {
    e.preventDefault();
    if (b.getAttribute('aria-disabled')) return;
    b.setAttribute('aria-disabled', 'true');
    b.textContent = b.dataset.wait;
    document.getElementById('wait').textContent = b.dataset.wait;
    setTimeout(() => { location.href = b.href; }, 1500);
  });
}
