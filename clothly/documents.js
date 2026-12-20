// Plain links still open the standalone pages without a dialog or JavaScript.
const reader = document.querySelector('#reader');
if (reader && typeof reader.showModal === 'function') {
  const frame = reader.querySelector('iframe');
  const fullPage = reader.querySelector('a');
  const title = reader.querySelector('#reader-title');
  const close = reader.querySelector('button');

  document.querySelectorAll('.doc-link').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      title.textContent = frame.title = link.dataset.label;
      fullPage.href = frame.src = link.href;
      reader.showModal();
    });
  });
  close.addEventListener('click', () => reader.close());
  reader.addEventListener('close', () => frame.removeAttribute('src'));
  reader.addEventListener('click', event => {
    if (event.target === reader) reader.close();
  });
  window.addEventListener('message', event => {
    if (event.source !== frame.contentWindow || !reader.open) return;
    // Local previews use opaque file origins in some browsers.
    if (event.origin !== location.origin && !(location.protocol === 'file:' && event.origin === 'null')) return;
    if (event.data === 'clothly:close') reader.close();
    if (event.data === 'clothly:tr' || event.data === 'clothly:en') {
      fullPage.hash = event.data === 'clothly:tr' ? '#tr' : '';
    }
  });
}
