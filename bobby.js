document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
}

menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menuButton.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});

const sectionLinks = [...menu.querySelectorAll('a[href^="#"]')];
const sections = sectionLinks.map(link => document.querySelector(link.hash));
function highlightSection() {
  const active = sections.findLastIndex(section => section.getBoundingClientRect().top <= innerHeight * 0.3);
  sectionLinks.forEach((link, index) => {
    if (active === index) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlightSection, { passive: true });
highlightSection();

// Reklamy: veľké tlačidlo spustí video, ďalej ho riadia ovládače prehliadača.
const adverts = [...document.querySelectorAll('.reklama video')];
for (const advert of adverts) {
  const playAdvert = advert.parentElement.querySelector('.reklama-hrat');
  // Ovládače sa ukážu až po spustení, aby neboli na obrázku dve tlačidlá.
  advert.controls = false;
  advert.addEventListener('play', () => {
    playAdvert.hidden = true;
    advert.controls = true;
    // Naraz hrá iba jedna reklama.
    for (const other of adverts) if (other !== advert) other.pause();
  });
  playAdvert.addEventListener('click', () => {
    advert.play();
    advert.focus();
  });
}
