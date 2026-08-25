import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const contentSource = fs.readFileSync(new URL('../content.js', import.meta.url), 'utf8');
const context = { window: {} };
vm.runInNewContext(`${contentSource}\nwindow.__portfolio = PORTFOLIO;`, context);
const portfolio = context.window.__portfolio;

assert.equal(typeof portfolio, 'object');
assert.ok(portfolio.profile.name);
assert.ok(portfolio.projects.length >= 4);
assert.ok(portfolio.publications.length >= 20);
assert.ok(portfolio.experience.length >= 10);
assert.ok(portfolio.service.length >= 3);
assert.ok(portfolio.teaching.length >= 5);
assert.ok(portfolio.supervision.length >= 3);
assert.ok(portfolio.patents.length >= 5);
assert.ok(portfolio.links.linkedin.startsWith('https://www.linkedin.com/'));
assert.ok(portfolio.links.orcid.startsWith('https://orcid.org/'));
assert.ok(!contentSource.includes('app.notion.com'));
assert.ok(!/\b[\w.+-]+@(taltech|gmail|outlook|hotmail)\.[a-z.]+\b/i.test(contentSource));

const publicationKeys = portfolio.publications.map((publication) => `${publication.year}:${publication.title}`);
assert.equal(new Set(publicationKeys).size, publicationKeys.length);
assert.ok(portfolio.publications.every((publication) => publication.title && publication.type && publication.year));

console.log(`Content valid: ${portfolio.projects.length} projects, ${portfolio.publications.length} publications, ${portfolio.experience.length} experience records.`);
