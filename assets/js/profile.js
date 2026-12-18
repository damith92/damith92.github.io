// All content and navigation remain available without JavaScript.
const root = document.documentElement;
const theme = document.querySelector('#theme');
function applyTheme(dark) {
  root.dataset.theme = dark ? 'dark' : 'light';
  theme.setAttribute('aria-pressed', String(dark));
  theme.querySelector('use').setAttribute('href', dark ? '#sun' : '#moon');
}
applyTheme(root.dataset.theme === 'dark');
theme.hidden = false;
theme.addEventListener('click', () => {
  applyTheme(root.dataset.theme !== 'dark');
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});

const filter = document.querySelector('.filter');
const papers = [...document.querySelectorAll('#publications article')];
function showPapers(choice) {
  let count = 0;
  for (const paper of papers) {
    paper.hidden = choice === 'first' && !paper.hasAttribute('data-first');
    if (!paper.hidden) count++;
  }
  for (const button of filter.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === choice));
  }
  document.querySelector('#paper-count').textContent = count + ' publications shown';
}
filter.hidden = false;
filter.addEventListener('click', event => {
  if (event.target.dataset.filter) showPapers(event.target.dataset.filter);
});
window.addEventListener('hashchange', () => {
  const paper = papers.find(item => '#' + item.id === location.hash);
  if (paper?.hidden) {
    showPapers('all');
    paper.scrollIntoView();
  }
});

const nav = document.querySelector('#navigation');
const menu = document.querySelector('#nav-toggle');
const header = document.querySelector('.masthead');
function openMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.querySelector('use').setAttribute('href', open ? '#close' : '#menu');
}
menu.hidden = false;
header.classList.add('menu-ready');
menu.addEventListener('click', () => {
  const open = !nav.classList.contains('open');
  openMenu(open);
  if (open) nav.querySelector('a').focus({ preventScroll: true });
});
document.addEventListener('click', event => {
  if (nav.classList.contains('open') && !menu.contains(event.target)) openMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    openMenu(false);
    menu.focus();
  }
});

const links = [...nav.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));
function highlightSection() {
  const threshold = header.offsetHeight + window.innerHeight * 0.18;
  let current = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= threshold) current = i;
  });
  // On tall screens the last section can never reach the top of the viewport.
  if (Math.ceil(window.scrollY + window.innerHeight) >= root.scrollHeight) current = sections.length - 1;
  if (links[current].hasAttribute('aria-current')) return;
  links.forEach((link, i) => {
    if (i === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
highlightSection();
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);

// A direct link to the image still works when a browser lacks dialog support.
const viewer = document.querySelector('#figure-viewer');
if (viewer?.showModal) {
  for (const link of document.querySelectorAll('.paper-figure')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = link.querySelector('img').cloneNode();
      image.loading = 'eager';
      image.removeAttribute('width');
      image.removeAttribute('height');
      viewer.querySelector('.figure-content').replaceChildren(image);
      viewer.querySelector('h2').textContent = link.querySelector('span').textContent;
      viewer.querySelector('.original').href = link.href;
      viewer.querySelector('.source').href = link.dataset.source;
      viewer.showModal();
    });
  }
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}
