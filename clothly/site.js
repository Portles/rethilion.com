const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.navbar');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.hidden = false;
menuButton.addEventListener('click', () => {
  const opening = menuButton.getAttribute('aria-expanded') !== 'true';
  setMenu(opening);
  if (opening && matchMedia('(max-width: 50rem)').matches) {
    nav.querySelector('#menu a').focus({ preventScroll: true });
  }
});
document.addEventListener('click', event => {
  if (!menuButton.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!nav.contains(event.target)) setMenu(false);
});

const photos = [...document.querySelectorAll('.photos img')];
const choices = document.querySelector('.choices');
const next = document.querySelector('.next');
const score = document.querySelector('.score');
const buttons = [...choices.querySelectorAll('button')];
let current = 0;

function showOutfit(index) {
  current = (index + photos.length) % photos.length;
  photos.forEach((photo, i) => {
    photo.className = ['front', 'right', 'left'][(i - current + photos.length) % photos.length];
    photo.setAttribute('aria-hidden', String(i !== current));
    buttons[i].setAttribute('aria-pressed', String(i === current));
  });
  const points = buttons[current].dataset.score;
  score.querySelector('strong').textContent = points;
  score.style.setProperty('--amount', (Number(points.replace(',', '.')) * 10) + '%');
}

next.hidden = choices.hidden = false;
buttons.forEach((button, i) => button.addEventListener('click', () => showOutfit(i)));
next.addEventListener('click', () => showOutfit(current + 1));
let touchStart;
next.addEventListener('touchstart', event => {
  touchStart = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });
next.addEventListener('touchend', event => {
  if (!touchStart) return;
  const dx = event.changedTouches[0].clientX - touchStart.clientX;
  const dy = event.changedTouches[0].clientY - touchStart.clientY;
  touchStart = null;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
    event.preventDefault();
    showOutfit(current - Math.sign(dx));
  }
});

const previews = document.querySelectorAll('.device img');
document.querySelectorAll('.steps details').forEach((step, index) => {
  step.addEventListener('toggle', () => {
    if (step.open) previews.forEach((photo, i) => { photo.hidden = i !== index; });
  });
});
