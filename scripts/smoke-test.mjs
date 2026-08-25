import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const appSource = fs.readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const styleSource = fs.readFileSync(new URL('../style.css', import.meta.url), 'utf8');
const contentSource = fs.readFileSync(new URL('../content.js', import.meta.url), 'utf8');
const contentContext = { window: {} };
vm.runInNewContext(`${contentSource}\nwindow.__portfolio = PORTFOLIO;`, contentContext);
const portfolio = contentContext.window.__portfolio;

for (const section of ['projects', 'publications', 'experience', 'service', 'about']) {
  assert.match(html, new RegExp(`id=["']${section}["']`), `missing section #${section}`);
}
assert.match(html, /href=["']#service["']/);
assert.match(html, /Teaching &amp; service|Teaching and service/);
assert.match(html, /id=["']nav-toggle["']/);
assert.match(html, /aria-controls=["']site-nav["']/);
assert.match(appSource, /nav-toggle/);
assert.match(styleSource, /\.nav-toggle\s*\{[^}]*display:\s*none/);
assert.match(html, /img\/IMP_2566\.jpg/);
assert.doesNotMatch(styleSource, /site-nav a:nth-child\(4\)\s*\{\s*display:\s*none/);
assert.match(styleSource, /min-height:\s*calc\(100svh\s*-\s*73px\)/);
assert.match(html, /content\.js/);
assert.match(html, /app\.js/);
assert.match(html, /viewport/);
assert.ok(appSource.includes('PORTFOLIO'));
assert.ok(appSource.includes('reduce-motion'));
assert.ok(portfolio.projects.every((project) => contentSource.includes(project.title)));
assert.ok(portfolio.publications.every((publication) => contentSource.includes(publication.title)));
assert.ok(!portfolio.projects.some((project) => project.title.includes('IEE1860')));
assert.equal(portfolio.projects.find((project) => project.title === 'CogniFlow®-Cyte PRO').type, 'TalTech project');
assert.equal(portfolio.projects.find((project) => project.title === 'CogniFlow®-Cyte PRO').link, 'https://taltech-droplets.notion.site/CogniFlow-Cyte-PRO-usability-enhancement-of-the-droplet-based-bioanalytical-platform-3088897c1770802eb5fdc43a54dcb9af?source=copy_link');
assert.equal(portfolio.projects.find((project) => project.title === 'CogniFlow-Cyte').link, 'https://taltech-droplets.notion.site/PRG620-CogniFlow-Cyte-Cognitronic-Lab-on-a-Chip-System-for-Highly-Automated-Flow-Cytometry-3078897c177080c98cbcf70cf33444c8?source=copy_link');
assert.equal(portfolio.projects.find((project) => project.title === '3D-BRICKS').link, 'https://3d-bricks.eu');
assert.equal(portfolio.projects.find((project) => project.title.includes('PSG897')).link, 'https://taltech-droplets.notion.site/PSG897-Cogni-E-spin-Cognitronic-Electrospinning-System-for-Automated-Quality-Control-of-Nanofiber--3078897c17708056bac3f7229cc89a0c?source=copy_link');
assert.equal(portfolio.projects.find((project) => project.title === '3D-BRICKS').period, '2023–2026');
assert.equal(portfolio.projects.find((project) => project.title === '3D-BRICKS').category, 'Droplet microfluidics');
assert.ok(portfolio.teaching.some((course) => course.title.startsWith('IEE0720')));
assert.ok(portfolio.teaching.some((course) => course.title.startsWith('VIEEM164')));
assert.ok(portfolio.supervision.length >= 3);
assert.ok(portfolio.patents.length >= 5);

console.log('Page smoke test passed: semantic sections, scripts, filters and content hooks are present.');
