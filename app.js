function getPath(object, path) {
  return path.split('.').reduce((value, key) => value?.[key], object);
}

function bindContent(content) {
  document.querySelectorAll('[data-bind]').forEach((element) => {
    const value = getPath(content, element.dataset.bind);
    if (value !== undefined && value !== null) element.textContent = String(value);
  });
  document.querySelectorAll('[data-link]').forEach((element) => {
    const value = getPath(content, element.dataset.link);
    if (value) element.setAttribute('href', value);
  });
}

function renderFeatures(features = []) {
  const grid = document.getElementById('feature-grid');
  if (!grid) return;
  grid.replaceChildren();
  features.forEach((feature, index) => {
    const card = document.createElement('article');
    card.className = 'feature-card reveal';
    card.style.transitionDelay = `${Math.min(index % 3, 2) * 70}ms`;

    const icon = document.createElement('span');
    icon.className = 'feature-icon';
    icon.textContent = feature.icon || '✦';
    const title = document.createElement('h3');
    title.textContent = feature.title || 'Feature';
    const description = document.createElement('p');
    description.textContent = feature.description || '';
    const tag = document.createElement('span');
    tag.className = 'feature-tag';
    tag.textContent = feature.tag || '';
    card.append(icon, title, description, tag);
    grid.append(card);
  });
}

function renderCommands(commands = []) {
  const grid = document.getElementById('command-grid');
  if (!grid) return;
  grid.replaceChildren();
  commands.forEach((item, index) => {
    const card = document.createElement('article');
    card.className = 'command-card reveal';
    card.style.transitionDelay = `${Math.min(index % 2, 1) * 70}ms`;
    const command = document.createElement('code');
    command.className = 'command-code';
    command.textContent = item.command || '/command';
    const text = document.createElement('p');
    text.textContent = item.description || '';
    card.append(command, text);
    grid.append(card);
  });
}

function setupNavigation() {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  const updateHeader = () => header?.classList.toggle('scrolled', window.scrollY > 14);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
  toggle?.addEventListener('click', () => {
    const open = nav?.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(Boolean(open)));
  });
  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  }));
}

function setupReveals() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px' });
  items.forEach((item) => observer.observe(item));
}

function init() {
  setupNavigation();
  document.querySelectorAll('#year').forEach((node) => { node.textContent = new Date().getFullYear(); });
  const content = window.STARRY_SITE_CONTENT || { general: {}, features: [], commands: [] };
  bindContent(content);
  renderFeatures(content.features);
  renderCommands(content.commands);
  setupReveals();
}

try {
  init();
} catch (error) {
  console.error(error);
  setupReveals();
}
