# CV Generator

## Quick Start
- Edit CV data: modify `resume.json`
- Generate PDF: `bun generate.js`
- Output files: `output/resume.html` and `output/resume.pdf`

## How to Edit CV Content
All CV data lives in `resume.json`. To change anything, edit that file then run `bun generate.js`.

### JSON Structure
- `basics` — name, label (job title), email, phone, location, url, profiles[]
- `summary` — professional summary paragraph
- `work[]` — company, position, startDate, endDate, highlights[]
- `education[]` — institution, area, studyType, startDate, endDate, gpa
- `skills[]` — name (category), keywords[] (list of skills)
- `certifications[]` — name, issuer, date
- `projects[]` — name, description, url, highlights[]
- `languages[]` — language, fluency

### Date Format
Always use "Month YYYY" (e.g., "January 2022") or just "YYYY" for education.

## ATS Rules (DO NOT BREAK)
When modifying `template.hbs` or `style.css`, follow these rules:
- Single-column layout only — no tables, sidebars, or multi-column
- Semantic HTML — h1 for name, h2 for sections, h3 for titles, ul/li for bullets
- Standard section names — "Professional Summary", "Work Experience", "Education", "Skills"
- Contact info in document body, never in header/footer elements
- No icon fonts, SVGs, images, or decorative elements
- No ::before/::after pseudo-elements for content
- Font: Arial/Calibri, black text on white background
- All text must remain selectable in the generated PDF

## Tech
- Runtime: Bun
- Template: Handlebars (`template.hbs`)
- Styling: CSS (`style.css`)
- PDF: Puppeteer (headless Chrome)
