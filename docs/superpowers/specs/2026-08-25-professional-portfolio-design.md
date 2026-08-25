# Tamás Pardy Professional Portfolio Design

**Date:** 2026-08-25

## Goal

Rebuild `m1n3r2.github.io` as a stylish, streamlined, accessible professional portfolio that publishes the complete public-facing record from the Notion portfolio and LinkedIn profile, while excluding private contact details and internal-only notes.

## Content scope

The public site will include:

- Current positioning and mission aligned with LinkedIn: biomedical engineer/researcher/educator, deeptech founder, IEEE EMBS YPC, and MedTech/BioTech instrumentation.
- Current and historical experience, education, volunteering, teaching, supervision, patents, honors, and relevant capabilities.
- Projects spanning droplet microfluidics, electrospinning, medical diagnostics, BioMEMS, and related instrumentation, including Notion project records and current site highlights.
- Unique publications from the Notion publication database, grouped into journal papers and conference papers, with year, authors, venue, and DOI links.
- Links to public professional profiles and project pages, including LinkedIn, ORCID, ETIS, GitHub, TalTech, and CogniFlow.
- A small, clearly separated “Just for fun” link to the public AI short-stories page.

The site will not publish private email/contact details beyond a user-approved public contact route, internal meeting notes, private Notion pages, unpublished project notes, or credentials.

## Information architecture

The site is a single responsive page with anchor navigation:

1. Hero and positioning.
2. Snapshot of current roles, themes, and selected credibility metrics.
3. Projects with featured cards, full-record browsing, category filters, and expandable metadata.
4. Publications with journal/conference grouping, year filters, and DOI links.
5. Experience and education timeline.
6. Teaching, supervision, and professional service.
7. Patents, awards, and capabilities.
8. Lightweight “Just for fun” section.
9. Footer with public profile links.

## Visual direction

Use an editorial technical style: warm light background, deep ink text, restrained teal and coral accents, strong typographic hierarchy, generous spacing, compact metadata chips, subtle borders, and limited motion. Desktop uses a sticky side navigation; mobile uses a compact top navigation. Cards and timelines should remain readable without relying on color alone.

## Technical architecture

Use dependency-free static HTML, CSS, and JavaScript suitable for GitHub Pages. Keep portfolio content in `content.js` as structured arrays/objects and keep rendering/interaction behavior in `app.js`; `index.html` provides semantic section scaffolding and `styles.css` provides the visual system. Reuse compatible existing image assets when present, but do not make the page depend on third-party embeds for core content.

The data model should preserve source URLs and public provenance fields. Publications should be normalized by DOI where the Notion database contains obvious duplicate rows; no unique publication should be silently dropped.

## Accessibility and performance

- Use semantic headings, landmarks, lists, buttons, and links.
- Provide visible focus states, keyboard-operable filters/accordions, sufficient contrast, and reduced-motion support.
- Keep the initial page usable without JavaScript; JavaScript enhances filtering and progressive disclosure.
- Use responsive layout, lazy-loaded nonessential images, descriptive alternative text, and no autoplay media.

## Verification

Verify the rendered site at desktop and mobile widths, test keyboard navigation and reduced-motion behavior, confirm all internal anchors and external links, confirm the publication/project counts against the gathered source records, and check that no private contact details or internal-only Notion URLs appear in the public HTML.
