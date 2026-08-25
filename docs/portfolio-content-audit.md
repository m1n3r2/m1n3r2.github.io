# Portfolio content audit

Updated: 2026-08-25

## Included

- Public GitHub Pages source and existing project highlights.
- Public Notion portfolio content: projects, publications, work history, education, volunteering and the light creative section.
- Public LinkedIn profile alignment: headline, biography, CogniFlow leadership, TalTech roles, teaching, supervision, patents and recognition.
- Attached ETIS CV (`tulemus_2026-08-25_18.35.12.pdf`): courses, guest lectures, committee/reviewer service, awards, current supervision and industrial property.
- Public links to LinkedIn, GitHub, ORCID, ETIS, TalTech research, CogniFlow, Selfdiagnostics and Google Patents.

## Normalization

- Publications: 15 conference rows and 13 journal rows were present in the source record. Two duplicate rows were removed, producing 26 unique records on the page.
- Project metadata is presented in compact cards with status, period, category, role and funding where available.
- Career history is represented as ten readable records, preserving overlapping university, company and visiting-researcher roles.
- IEE1860 BioMEMS and the other courses are represented under Teaching and service, not Projects.
- Patent entries are grouped by invention family where the ETIS priority record and a published patent identifier describe the same work.

## Excluded from the public page

- Private Notion app URLs and internal-only page links.
- Direct email addresses and private contact details.
- Private Notion sections that were empty in the reviewed source.
- LinkedIn analytics and other account-only interface details.
- Personal phone number and email address present in the attached CV.

## Verification boundary

- Node syntax checks passed for `content.js` and `app.js`.
- Content validator passed: 7 projects, 26 publications and 10 experience records.
- Page smoke test passed: semantic sections, script hooks, filters and content hooks are present.
- A temporary local HTTP server served `index.html` successfully.
- Responsive check passed at 1280×720: the hero ends at the viewport bottom without overflow; at 390×844 the hero stacks vertically and all four navigation links remain visible.
- At widths where the full navigation no longer fits, the header switches to an accessible hamburger menu with `aria-expanded` state and closes after selecting a destination.
- The in-app browser preview was used for desktop and phone viewport checks; standalone headless rendering was not used.
