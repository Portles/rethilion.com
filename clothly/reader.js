const embedded = window.self !== window.top;
const notify = message => {
  if (embedded) parent.postMessage('clothly:' + message, location.protocol === 'file:' ? '*' : location.origin);
};
if (embedded) {
  document.documentElement.classList.add('embedded');
  document.querySelectorAll('article a:not([href^="#"])').forEach(link => { link.target = '_top'; });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') notify('close');
  });
}

function syncLanguage() {
  const code = location.hash === '#tr' && document.getElementById('tr') ? 'tr' : 'en';
  document.querySelectorAll('.languages a').forEach(link => {
    if (link.hash === '#' + code) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
  const back = document.querySelector('.back-top');
  back.textContent = code === 'tr' ? 'Başa dön ↑' : 'Back to top ↑';
  back.href = code === 'tr' ? '#tr' : '#main';
  back.lang = code;
  if (location.hash === '#tr' || location.hash === '#en') window.scrollTo({top: 0, behavior: 'instant'});
  notify(code);
}
syncLanguage();
window.addEventListener('hashchange', syncLanguage);
