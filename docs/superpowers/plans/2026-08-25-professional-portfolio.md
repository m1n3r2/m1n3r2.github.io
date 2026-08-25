# Professional Portfolio Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the existing Blocs-generated GitHub Pages landing page with a responsive, complete, searchable professional portfolio aligned with the approved Notion and LinkedIn content scope.

**Architecture:** A dependency-free static page uses semantic HTML for the section structure, `content.js` for structured portfolio records, `app.js` for rendering/filtering/progressive disclosure, and `styles.css` for the editorial technical visual system. The repository is first synchronized from the public GitHub source because the current local checkout contains only an empty Git repository.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript, GitHub Pages-compatible static assets, local browser verification.

**Spec:** `docs/superpowers/specs/2026-08-25-professional-portfolio-design.md`

## Global Constraints

- Publish the complete public-facing professional record from Notion and LinkedIn.
- Exclude private contact details, internal meeting notes, private Notion pages, unpublished project notes, and credentials.
- Use dependency-free static HTML, CSS, and JavaScript suitable for GitHub Pages.
- Preserve unique publication records and normalize only obvious duplicate rows by DOI.
- Use semantic, keyboard-operable, responsive, reduced-motion-friendly UI.
- Do not make core content depend on third-party embeds or autoplay media.

---

### Task 1: Synchronize the GitHub Pages source safely

**Files:**
- Create/modify: repository root source files from `https://github.com/m1n3r2/m1n3r2.github.io`.
- Inspect: existing `index.html`, `style.css`, `css/`, `js/`, `img/`, and `fonts/` after synchronization.

**Interfaces:**
- Produces: a local working copy containing the current GitHub Pages source and assets.
- Consumes: the public repository URL supplied by the user.

- [ ] **Step 1: Confirm the working tree is empty and preserve the existing empty Git metadata.**

Run:

```bash
git status --short --branch
git remote -v
```

Expected: no tracked source files and no configured remote; do not delete `.git`.

- [ ] **Step 2: Fetch the public repository into a temporary directory.**

Run:

```bash
tmp_dir="$(mktemp -d)"
git clone https://github.com/m1n3r2/m1n3r2.github.io "$tmp_dir/site"
```

Expected: the clone contains `index.html`, `style.css`, `css/`, `js/`, `img/`, `fonts/`, and `favicon.png`.

- [ ] **Step 3: Copy the public source into the current checkout without replacing `.git`.**

Run:

```bash
cp -R "$tmp_dir/site/." .
```

Expected: the current working tree now contains the source and assets from the public repository.

- [ ] **Step 4: Inspect the imported files and record the baseline.**

Run:

```bash
rg --files -g '!node_modules' | sort
rg -n "Tamás Pardy|CogniFlow|Projects gallery|Social Media" index.html
```

Expected: the baseline matches the public site structure described in the spec.

- [ ] **Step 5: Commit the synchronized baseline.**

Run:

```bash
git add .
git commit -m "chore: sync existing GitHub Pages source"
```

Expected: one baseline commit containing only the existing public source.

### Task 2: Add the structured portfolio content model

**Files:**
- Create: `content.js`.
- Test: `scripts/validate-content.mjs`.

**Interfaces:**
- Produces: a global `PORTFOLIO` object with `profile`, `links`, `metrics`, `projects`, `publications`, `experience`, `education`, `service`, `teaching`, `patents`, `awards`, and `skills` arrays/objects.
- Consumes: gathered public Notion and LinkedIn records.

- [ ] **Step 1: Write the content validator.**

`/scripts/validate-content.mjs` must read `content.js` in a Node VM, assert required top-level collections, assert nonempty titles for projects/publications/experience, assert DOI URLs are absolute when present, and fail if any record contains `app.notion.com` URLs or private email strings.

- [ ] **Step 2: Run the validator before adding content.**

Run:

```bash
node scripts/validate-content.mjs
```

Expected: FAIL because `content.js` does not yet exist.

- [ ] **Step 3: Add the complete public content model.**

Include the public profile statement, current roles, four Notion academic R&D project records, existing site project highlights, the normalized 15 conference and 13 journal publication records with DOI links, the 2010-present experience timeline, two degrees, IEEE service entries, teaching/course records, patents, honors, public profile links, and the public short-stories link. Keep source links as public URLs only.

- [ ] **Step 4: Run the validator and inspect counts.**

Run:

```bash
node scripts/validate-content.mjs
```

Expected: PASS and report the project, publication, experience, service, teaching, patent, and award counts.

- [ ] **Step 5: Commit the content model.**

```bash
git add content.js scripts/validate-content.mjs
git commit -m "feat: add structured portfolio content"
```

### Task 3: Build the semantic page shell and visual system

**Files:**
- Modify: `index.html`.
- Create/replace: `styles.css`.

**Interfaces:**
- Consumes: `PORTFOLIO` data shape from Task 2.
- Produces: semantic, responsive section scaffolding with stable IDs used by navigation and `app.js`.

- [ ] **Step 1: Add the semantic shell.**

Create landmarks for `header`, `nav`, `main`, `section`, and `footer`; add sections with IDs `top`, `projects`, `publications`, `experience`, `service`, `teaching`, `recognition`, and `contact`; load `content.js` before `app.js`.

- [ ] **Step 2: Implement the visual system.**

Define CSS custom properties for the warm background, ink, teal, coral, borders, radii, shadows, readable content width, desktop rail width, and responsive breakpoints. Add styles for hero, metadata chips, cards, timelines, filters, accordions, focus states, sticky navigation, and print-friendly output.

- [ ] **Step 3: Add responsive and reduced-motion behavior.**

At mobile widths, collapse the side rail into a top navigation; make card grids one column; preserve readable line length; and disable nonessential transitions under `prefers-reduced-motion: reduce`.

- [ ] **Step 4: Validate the shell without JavaScript.**

Open `index.html` locally in a browser and confirm headings, section labels, fallback text, and footer links are present even before scripts render records.

- [ ] **Step 5: Commit the shell and visual system.**

```bash
git add index.html styles.css
git commit -m "feat: add portfolio page shell and visual system"
```

### Task 4: Implement rendering, filtering, and progressive disclosure

**Files:**
- Create: `app.js`.
- Modify: `index.html` only if small hook adjustments are needed.
- Test: `scripts/smoke-test.mjs`.

**Interfaces:**
- Consumes: `PORTFOLIO` from `content.js` and section hooks from `index.html`.
- Produces: rendered project/publication/experience/service/teaching/recognition content, project category filters, publication type/year filters, accordions, and accessible status text.

- [ ] **Step 1: Write the smoke test.**

`/scripts/smoke-test.mjs` must read `content.js` and `index.html`, assert every required section ID exists, assert every project/publication title appears in the data, and assert the page loads `content.js` before `app.js`.

- [ ] **Step 2: Run the smoke test before implementation.**

Run:

```bash
node scripts/smoke-test.mjs
```

Expected: FAIL because `app.js` and the final hooks do not yet exist.

- [ ] **Step 3: Implement rendering helpers and safe text insertion.**

Use `textContent` for user-authored copy, create DOM nodes for links with explicit `href`/`target`/`rel`, and render all record sections from data rather than duplicating content in HTML.

- [ ] **Step 4: Implement accessible filters and accordions.**

Use buttons with `aria-expanded`, `aria-controls`, and live status text. Filters must update visible counts and preserve keyboard focus. Empty results must show a readable empty state.

- [ ] **Step 5: Run the smoke test and content validator.**

Run:

```bash
node scripts/validate-content.mjs
node scripts/smoke-test.mjs
```

Expected: both PASS.

- [ ] **Step 6: Commit the interaction layer.**

```bash
git add index.html app.js scripts/smoke-test.mjs
git commit -m "feat: render and filter portfolio records"
```

### Task 5: Verify content, links, accessibility, and visual layout

**Files:**
- Modify: any of `index.html`, `styles.css`, `app.js`, or `content.js` only when verification identifies a concrete issue.
- Create: `docs/portfolio-content-audit.md`.

**Interfaces:**
- Consumes: completed static site and source records.
- Produces: verified site and a short audit documenting counts, exclusions, and checks.

- [ ] **Step 1: Run the content and smoke checks.**

Run:

```bash
node scripts/validate-content.mjs
node scripts/smoke-test.mjs
```

Expected: PASS with no private URLs or contact details detected.

- [ ] **Step 2: Serve the site locally.**

Run:

```bash
python3 -m http.server 8000
```

Open `http://127.0.0.1:8000/` in a browser and confirm the page renders without console errors.

- [ ] **Step 3: Check desktop and mobile layout.**

Inspect at approximately 1440px and 390px widths. Confirm the navigation, hero, project cards, publication controls, timelines, footer, and long titles remain readable and do not overflow.

- [ ] **Step 4: Check keyboard and reduced-motion behavior.**

Tab through navigation, filters, and accordions; activate controls with Enter/Space; confirm focus remains visible; enable reduced motion and confirm there are no essential animated transitions.

- [ ] **Step 5: Audit public content and links.**

Confirm links resolve to public LinkedIn, ORCID, ETIS, GitHub, TalTech, CogniFlow, DOI, and public Notion pages. Confirm private Notion URLs, private contact details, credentials, and internal-only notes are absent.

- [ ] **Step 6: Write the audit and commit final verification fixes.**

Record the verified counts and checks in `docs/portfolio-content-audit.md`, then run:

```bash
git add .
git commit -m "test: verify portfolio content and responsive layout"
```

