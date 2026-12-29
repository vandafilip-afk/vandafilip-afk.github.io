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

// Reklamy: veľké tlačidlo spustí video aj so zvukom, ďalej ho riadia ovládače prehliadača.
// Zvuk sa dá kedykoľvek vypnúť tlačidlom vo videu a voľba platí pre všetky reklamy.
const adverts = [...document.querySelectorAll('.reklama video')];
const speaker = waves => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500Z" fill="currentColor"/><path d="${waves}"/></svg>`;
for (const advert of adverts) {
  const sound = document.createElement('button');
  sound.type = 'button';
  sound.className = 'reklama-zvuk';
  sound.hidden = true;
  const showSound = () => {
    sound.innerHTML = advert.muted ? speaker('m16 9.500 5 5m0-5-5 5') + 'Zapnúť zvuk' : speaker('M15.500 9a4.200 4.200 0 0 1 0 6M18.300 6.500a8 8 0 0 1 0 11') + 'Vypnúť zvuk';
  };
  showSound();
  advert.after(sound);
  sound.addEventListener('click', () => { advert.muted = !advert.muted; });
  advert.addEventListener('volumechange', () => {
    showSound();
    for (const other of adverts) if (other.muted !== advert.muted) other.muted = advert.muted;
  });
  const playAdvert = advert.parentElement.querySelector('.reklama-hrat');
  // Ovládače sa ukážu až po spustení, aby neboli na obrázku dve tlačidlá.
  advert.controls = false;
  advert.addEventListener('play', () => {
    playAdvert.hidden = true;
    sound.hidden = false;
    advert.controls = true;
    // Naraz hrá iba jedna reklama.
    for (const other of adverts) if (other !== advert) other.pause();
  });
  playAdvert.addEventListener('click', () => {
    advert.play();
    advert.focus();
  });
}
