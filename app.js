const { profile, links, metrics, projects, publications, experience, education, service, teaching, supervision, patents, awards, skills, fun } = window.PORTFOLIO;

const byId = (id) => document.getElementById(id);
const make = (tag, className = '', text = '') => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
};
const link = (label, href, className = 'text-link') => {
  const anchor = make('a', className, label);
  anchor.href = href;
  anchor.target = '_blank';
  anchor.rel = 'noreferrer';
  return anchor;
};
const add = (parent, ...children) => children.forEach((child) => child && parent.append(child));
const pill = (text, tone = '') => make('span', `pill ${tone}`.trim(), text);

function renderProfile() {
  byId('profile-name').textContent = profile.name;
  byId('profile-role').textContent = profile.role;
  byId('profile-location').textContent = profile.location;
  byId('profile-intro').textContent = profile.intro;
  byId('profile-quote').textContent = profile.quote;
  const focus = byId('focus-list');
  profile.focus.forEach((item) => focus.append(make('li', '', item)));
  const linkGroups = [
    ['LinkedIn', links.linkedin], ['GitHub', links.github], ['ORCID', links.orcid],
    ['ETIS profile', links.etis], ['Research group', links.research], ['CogniFlow', links.company]
  ];
  const socials = byId('social-links');
  linkGroups.forEach(([label, href]) => socials.append(link(label, href, 'social-link')));
}

function renderMetrics() {
  const target = byId('metrics');
  metrics.forEach((metric) => {
    const item = make('div', 'metric');
    add(item, make('strong', '', metric.value), make('span', '', metric.label));
    target.append(item);
  });
}

function renderProjects(filter = 'All') {
  const target = byId('project-grid');
  target.replaceChildren();
  projects.filter((project) => filter === 'All' || project.category === filter).forEach((project) => {
    const article = make('article', 'project-card');
    const header = make('div', 'card-header');
    add(header, make('span', 'kicker', project.period), pill(project.status, 'status'));
    const title = make('h3', '', project.title);
    const subtitle = make('p', 'card-subtitle', project.subtitle);
    const meta = make('div', 'card-meta');
    add(meta, pill(project.category), pill(project.type));
    const summary = make('p', '', project.summary);
    const details = make('details', 'details');
    const summaryLabel = make('summary', '', 'Project details');
    const body = make('div', 'details-body');
    add(body, make('p', '', project.role), make('p', '', project.outcomes));
    if (project.funding) body.append(make('p', 'muted', project.funding));
    if (project.link) body.append(link('Open public project link ↗', project.link));
    details.append(summaryLabel, body);
    add(article, header, title, subtitle, meta, summary, details);
    target.append(article);
  });
  byId('project-count').textContent = `${target.children.length} of ${projects.length} projects shown`;
}

function renderProjectFilters() {
  const target = byId('project-filters');
  const filters = ['All', ...new Set(projects.map((project) => project.category))];
  filters.forEach((filter, index) => {
    const button = make('button', `filter-button${index === 0 ? ' is-active' : ''}`, filter);
    button.type = 'button';
    button.addEventListener('click', () => {
      target.querySelectorAll('button').forEach((item) => item.classList.remove('is-active'));
      button.classList.add('is-active');
      renderProjects(filter);
    });
    target.append(button);
  });
}

function publicationRow(publication) {
  const item = make('article', 'publication-row');
  const year = make('span', 'publication-year', String(publication.year));
  const body = make('div', 'publication-body');
  const title = make('h3', '', publication.title);
  const meta = make('p', 'publication-meta', `${publication.venue} · ${publication.type}`);
  const authors = make('p', 'muted', publication.authors);
  body.append(title, meta, authors);
  if (publication.doi) body.append(link(`DOI ${publication.doi} ↗`, `https://doi.org/${publication.doi}`, 'doi-link'));
  add(item, year, body);
  return item;
}

function renderPublications() {
  const type = byId('publication-type').value;
  const year = byId('publication-year').value;
  const filtered = publications.filter((publication) => (type === 'All' || publication.type === type) && (year === 'All' || String(publication.year) === year));
  const target = byId('publication-list');
  target.replaceChildren(...filtered.map(publicationRow));
  byId('publication-count').textContent = `${filtered.length} records shown · ${window.PORTFOLIO.publicationSourceCounts.normalizedUniqueRecords} unique records normalized from the source databases`;
}

function renderPublicationControls() {
  const years = [...new Set(publications.map((publication) => publication.year))].sort((a, b) => b - a);
  const select = byId('publication-year');
  years.forEach((year) => {
    const option = make('option', '', String(year));
    option.value = String(year);
    select.append(option);
  });
  byId('publication-type').addEventListener('change', renderPublications);
  select.addEventListener('change', renderPublications);
}

function renderExperience() {
  const target = byId('experience-list');
  experience.forEach((record) => {
    const item = make('li', 'timeline-item');
    add(item, make('span', 'timeline-period', record.period), make('div', 'timeline-copy', ''));
    const copy = item.lastElementChild;
    add(copy, make('h3', '', record.title), make('p', 'timeline-org', record.organization), make('p', 'muted', record.detail));
    target.append(item);
  });
}

function renderEducation() {
  const target = byId('education-list');
  education.forEach((record) => {
    const item = make('article', 'education-card');
    add(item, make('span', 'kicker', record.period), make('h3', '', record.degree), make('p', 'timeline-org', record.organization), make('p', 'muted', record.detail));
    target.append(item);
  });
}

function renderService() {
  const target = byId('service-list');
  service.forEach((record) => {
    const item = make('li', 'service-item');
    add(item, make('span', 'kicker', record.period), make('div', '', ''));
    const copy = item.lastElementChild;
    add(copy, make('h3', '', record.role), make('p', 'muted', record.organization));
    target.append(item);
  });
}

function renderTeaching() {
  const target = byId('teaching-grid');
  teaching.forEach((record) => {
    const item = make('article', 'compact-card');
    add(item, make('h3', '', record.title), make('p', 'timeline-org', record.organization), make('p', 'muted', record.detail));
    target.append(item);
  });
}

function renderSupervision() {
  const target = byId('supervision-grid');
  supervision.forEach((record) => {
    const item = make('article', 'compact-card supervision-card');
    add(item, make('p', 'kicker', record.status), make('h3', '', record.name), make('p', 'muted', record.detail));
    target.append(item);
  });
}

function renderPatentsAwards() {
  const patentTarget = byId('patent-list');
  patents.forEach((patent) => {
    const item = make('li', 'simple-item');
    add(item, make('h3', '', patent.title), make('p', 'muted', `${patent.identifier} · ${patent.date}`), link('Patent record ↗', patent.link));
    patentTarget.append(item);
  });
  const awardTarget = byId('award-list');
  awards.forEach((award) => {
    const item = make('li', 'simple-item');
    add(item, make('h3', '', award.title), make('p', 'muted', `${award.issuer} · ${award.date}`), make('p', '', award.detail));
    awardTarget.append(item);
  });
}

function renderSkills() {
  const target = byId('skills');
  skills.forEach((skill) => target.append(pill(skill)));
}

function renderFun() {
  byId('fun-title').textContent = fun.title;
  byId('fun-detail').textContent = fun.detail;
  byId('fun-link').replaceWith(link('Visit the lighter corner ↗', fun.link, 'text-link'));
}

function initMenu() {
  const header = document.querySelector('.site-header');
  const toggle = byId('nav-toggle');
  const nav = byId('site-nav');
  const setMenuState = (open) => {
    header.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setMenuState(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuState(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 920) setMenuState(false);
  });
}

function init() {
  initMenu();
  renderProfile();
  renderMetrics();
  renderProjectFilters();
  renderProjects();
  renderPublicationControls();
  renderPublications();
  renderExperience();
  renderEducation();
  renderService();
  renderTeaching();
  renderSupervision();
  renderPatentsAwards();
  renderSkills();
  renderFun();
  byId('year').textContent = new Date().getFullYear();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('reduce-motion');
}

document.addEventListener('DOMContentLoaded', init);
