const BODY_ATTR = 'data-mobile-menu-expanded';

function isOpen() {
  return document.body.hasAttribute(BODY_ATTR);
}

function setExpanded(open) {
  document.body.toggleAttribute(BODY_ATTR, open);
  document.querySelectorAll('.menu-toggle').forEach((button) => {
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  });
  const scrim = document.querySelector('.nav-scrim');
  if (scrim) scrim.toggleAttribute('data-visible', open);
  const mainFrame = document.querySelector('.main-frame');
  if (mainFrame) mainFrame.toggleAttribute('inert', open);
}

function ensureScrim() {
  if (document.querySelector('.nav-scrim')) return;
  const scrim = document.createElement('div');
  scrim.className = 'nav-scrim';
  scrim.setAttribute('aria-hidden', 'true');
  scrim.addEventListener('click', () => setExpanded(false));
  document.body.appendChild(scrim);
}

function bindSidebarLinks() {
  document.querySelectorAll('#starlight__sidebar a').forEach((link) => {
    if (link.dataset.navBound === 'true') return;
    link.dataset.navBound = 'true';
    link.addEventListener('click', () => setExpanded(false));
  });
}

function enhanceNav() {
  ensureScrim();
  bindSidebarLinks();

  const toggle = document.querySelector('.menu-toggle');
  if (toggle && toggle.dataset.navBound !== 'true') {
    toggle.dataset.navBound = 'true';
    toggle.addEventListener('click', () => setExpanded(!isOpen()));
  }

  if (document.body.dataset.navKeysBound !== 'true') {
    document.body.dataset.navKeysBound = 'true';
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) {
        setExpanded(false);
        document.querySelector('.menu-toggle')?.focus();
      }
    });
  }

  setExpanded(isOpen());
}

document.addEventListener('DOMContentLoaded', enhanceNav);
document.addEventListener('astro:page-load', () => {
  setExpanded(false);
  enhanceNav();
});
enhanceNav();
