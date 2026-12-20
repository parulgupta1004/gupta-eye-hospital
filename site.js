const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');

menuToggle.hidden = false;
navigation.classList.add('collapsible');

function setMenuOpen(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
}

menuToggle.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') === 'false');
});

navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (link && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    const section = document.querySelector(link.hash);
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

matchMedia('(min-width: 1021px)').addEventListener('change', (event) => {
  if (event.matches) {
    setMenuOpen(false);
  }
});
