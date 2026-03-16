# CV Generator

Generate an ATS-optimized PDF resume from structured JSON data using Handlebars templates and Puppeteer.

## Prerequisites

- [Bun](https://bun.sh/) runtime

## Setup

```bash
bun install
```

## Usage

1. Edit your CV data in `resume.json`
2. Generate the PDF:

```bash
bun generate.js
```

Output files are saved to the `output/` directory:
- `output/resume.html` — HTML version
- `output/resume.pdf` — PDF version (Letter size, ATS-friendly)

## Editing Your CV

All content lives in `resume.json`. The structure follows this schema:

| Section          | Fields                                                  |
| ---------------- | ------------------------------------------------------- |
| `basics`         | name, label, email, phone, location, profiles[]         |
| `summary`        | Professional summary paragraph                          |
| `work[]`         | company, position, type, mode, location, dates, highlights[] |
| `education[]`    | institution, area, studyType, dates, gpa                |
| `skills[]`       | name (category), keywords[]                             |
| `certifications[]` | name, issuer, date                                   |

Dates should use the format `"Month YYYY"` (e.g., `"January 2022"`).

## Tech Stack

- **Runtime:** Bun
- **Templating:** Handlebars (`template.hbs`)
- **Styling:** CSS (`style.css`)
- **PDF Generation:** Puppeteer (headless Chrome)
