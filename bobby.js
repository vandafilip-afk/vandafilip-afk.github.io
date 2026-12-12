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

const screens = [...document.querySelectorAll('.view-link')];
const shot = document.querySelector('.shot');
const caption = document.querySelector('.caption p');
const dialog = document.querySelector('dialog');
const zoomArea = dialog.querySelector('.zoom-area');
let position = 0;

function showScreen(index) {
  position = (index + screens.length) % screens.length;
  const screen = screens[position];
  screens.forEach(link => link.removeAttribute('aria-current'));
  screen.setAttribute('aria-current', 'true');
  shot.href = screen.href;
  shot.firstElementChild.src = screen.href;
  shot.firstElementChild.alt = 'Bobby pre Windows – ' + screen.textContent;
  caption.textContent = screen.dataset.caption;
  if (dialog.open) {
    dialog.querySelector('strong').textContent = screen.textContent;
    dialog.querySelector('.pager span').textContent = (position + 1) + ' / ' + screens.length;
    zoomArea.classList.remove('full');
    zoomArea.querySelector('img').src = screen.href;
    zoomArea.scrollTo(0, 0);
  }
}

screens.forEach((link, index) => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    showScreen(index);
  });
});

function openGallery(event) {
  if (typeof dialog.showModal !== 'function') return;
  event.preventDefault();
  dialog.showModal();
  showScreen(position);
}
shot.addEventListener('click', openGallery);
document.querySelector('.expand').addEventListener('click', openGallery);
dialog.querySelector('.prev').addEventListener('click', () => showScreen(position - 1));
dialog.querySelector('.next').addEventListener('click', () => showScreen(position + 1));
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showScreen(position - 1);
  if (event.key === 'ArrowRight') showScreen(position + 1);
});
zoomArea.addEventListener('click', event => {
  const x = event.offsetX / event.target.clientWidth;
  const y = event.offsetY / event.target.clientHeight;
  zoomArea.classList.toggle('full');
  zoomArea.scrollTo(x * zoomArea.scrollWidth - zoomArea.clientWidth / 2,
                    y * zoomArea.scrollHeight - zoomArea.clientHeight / 2);
});

const phone = document.querySelector('.phone-body');
const description = document.querySelector('.example-info');
const examples = {
  invoice: {
    html: phone.innerHTML,
    copy: description.textContent
  },
  receipt: {
    html: document.querySelector('#receipt').innerHTML,
    copy: 'Z bločka Bobby prečíta napríklad predajcu, dátum nákupu a celkovú sumu. Údaje tak nemusíte prepisovať ručne.'
  },
  photo: {
    html: document.querySelector('#photo').innerHTML,
    copy: 'Náčrt z porady alebo poznámku na tabuli zachytíte fotoaparátom. Už odfotenú snímku vyberiete z galérie a uložíte na neskoršie použitie.'
  }
};
const choices = document.querySelectorAll('[data-example]');
choices.forEach(button => button.addEventListener('click', () => {
  const example = examples[button.dataset.example];
  phone.innerHTML = example.html;
  description.textContent = example.copy;
  choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
}));
