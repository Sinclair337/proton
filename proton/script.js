const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#navegacao');
const mobile = window.matchMedia('(max-width: 820px)');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.hidden = mobile.matches && !open;
}

function updateViewport() {
  toggle.hidden = !mobile.matches;
  setMenu(false);
}

toggle.addEventListener('click', () => {
  setMenu(toggle.getAttribute('aria-expanded') === 'false');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});

mobile.addEventListener('change', updateViewport);
updateViewport();
