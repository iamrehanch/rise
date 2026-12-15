# RISE Lab website

Robotics, Imaging & Sensing with Explainable AI Lab, Dongguk University (Prof. Rehan Akram).
A plain static site (HTML, CSS, JavaScript) with no build step, ready for GitHub Pages.

## Updating content

**All text lives in `data.js`.** Open it on GitHub, click the pencil icon, edit, and commit.

| What | Where in data.js |
|---|---|
| Lab name, Korean name, welcome text, tagline, home-page numbers | `LAB` |
| Professor profile (bio, education, experience, honours, editorial work, skills, links) | `PI` |
| Students (add, move to alumni, change degree) | `PEOPLE` — `group`: `phd`, `ms`, `postdoc`, `undergrad`; `status`: `current` or `alumni` |
| Research areas | `RESEARCH` — `art` picks the illustration: `phm`, `fusion`, `efficient`, `agri`, `medical`, `vision` |
| Papers and conferences | `PUBLICATIONS` — add `doi: "10.xxxx/..."` to show a DOI button |
| News | `NEWS` (newest first) |
| "Join us" banner | `RECRUITING` (`open: false` hides it) |

Rules: change only the text between quote marks `"..."`, and don't type a plain `"` inside a text.

**Department:** `LAB.department` is empty. Type the department name there and it appears everywhere.

**Photos:** put them in the same folder as the HTML files and use the file name given in `data.js`.
A 3:4 portrait (e.g. 450×600 px) looks best.

**Justify text:** add this line at the end of `style.css`:
`.lead, .bio, .ko, .card p { text-align: justify; hyphens: auto; }`

## Publishing on GitHub Pages
1. Upload **all files** (not the folder) to the top level of the repository and commit.
2. Settings → Pages → Deploy from a branch → `main` → `/(root)` → Save.
3. After 1–2 minutes the site is live at `https://<your-id>.github.io/<repository-name>/`.
