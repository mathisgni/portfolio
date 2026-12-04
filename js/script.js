const page = document.querySelector('body');
const boutonTheme = document.querySelector('#bouton-theme');
const boutonMenu = document.querySelector('#bouton-menu');
const navigation = document.querySelector('#navigation');

const cleTheme = 'portfolio-mathis-theme';
let theme = localStorage.getItem(cleTheme) || 'sombre';

function appliquerTheme() {
  if (theme === 'sombre') {
    page.classList.add('theme-sombre');
    boutonTheme.textContent = 'Mode clair';
  } else {
    page.classList.remove('theme-sombre');
    boutonTheme.textContent = 'Mode sombre';
  }
}

function changerTheme() {
  if (theme === 'sombre') {
    theme = 'clair';
  } else {
    theme = 'sombre';
  }

  localStorage.setItem(cleTheme, theme);
  appliquerTheme();
}

function changerMenu() {
  if (boutonMenu.getAttribute('aria-expanded') === 'false') {
    navigation.classList.add('ouverte');
    boutonMenu.setAttribute('aria-expanded', 'true');
  } else {
    navigation.classList.remove('ouverte');
    boutonMenu.setAttribute('aria-expanded', 'false');
  }
}

appliquerTheme();

boutonTheme.addEventListener('click', changerTheme);
boutonMenu.addEventListener('click', changerMenu);
