# CSP Studio

A shared learning space for AP Computer Science Principles: 15 modules, a searchable directory, bookmarks, recently opened lessons and a focus mode.

All navigation, questions, options, explanations and sample materials are in English. **Chinese word hints are off by default.** Enable “Chinese word hints” to see short term glosses. The switch controls the current lesson too; turning it off hides every gloss again. It does not translate whole pages.

## Course website design

The interface takes layout inspiration from the [CS 61A Fall 2026 course website](https://cs61a.org/fa26/): a blue course header, pale navigation column, white reading area, restrained typography and tables of lessons/resources. CSP Studio keeps its own identity, content and account system. Directory filters, bookmarks, word hints, lesson quizzes and scores remain available. Course content is not copied from the reference.

## Subjects

| Subject | Resources |
| --- | --- |
| Data & information | Binary numbers, encoding and digitization, compression |
| Networks & the internet | 26 network terms, transmission media, 75 network questions, build your first website |
| Algorithms & programming | Seven ordered sites: Units 1–2, 3–4, 5–6, 7–9, 10, 11 and 12; AP pseudocode + Python; 72 multiple-choice questions |
| CSP vocabulary | 70 core terms with English definitions and practice |

The HTML challenge belongs to Networks & the internet. Programming now follows one ordered pathway, with seven sites combining the requested units. Every site follows **Concept → AP pseudocode & Python → Prepared trace → Multiple-choice questions → Results**. Each of the 12 units has its own six-question quiz and account score.

Earlier programming lessons remain accessible through existing links and the “Earlier programming practice” section of My scores when saved records exist. Their IDs and score denominators are unchanged; they are not counted as the new pathway’s results. The current directory shows 15 active modules; the seven earlier programming entries are retained for compatibility.

## Preview and hosting

The website uses PHP 8.3 and MariaDB for email/password accounts, account-specific progress and 42 active assessment components across 15 lessons, plus 27 retained components for earlier programming records.

From the parent workspace, start `docker compose up -d --build`, then open http://127.0.0.1:8080/index.html. Use `account.html` to sign in or register and `scores.html` to see latest scores, best completed results and lesson progress. Teachers provisioned by the server CLI can view their assigned class and download CSV results.

The PHP API requires the sibling private `backend/` directory. GitHub Pages and a Python static server cannot run the account system. See `../backend/DEPLOYMENT.md` for the local workflow and Hostinger shared-hosting layout. Email verification and reset-by-email are not enabled. Python editors download source code and do not execute it.

## Lesson page layout

Every lesson is a full document with the same left navigation and account controls. There is no outer lesson iframe, duplicate page title or separate scrollable lesson window. Internal HTML preview frames remain sandboxed because they display student HTML rather than another course page. The binary lesson entrance uses a compact layout so its three Start buttons fit on desktop and mobile screens. Long explanations remain readable with normal page scrolling.

The loader executes existing lesson scripts only after account and saved state initialization, then mounts the shared navigation and form-draft restoration. Keep original source scripts marked `application/csp-lesson`; the loader runs parser scripts before deferred scripts. Do not add a second account/progress initializer.

## Maintenance

- `catalog.js`: resource metadata and subject organization.
- `index.html`, `app.js`, `site.css`: course directory.
- `learn.html`, `assets/lesson-route.js`: compatibility redirect for earlier lesson links.
- `assets/lesson-page.js`, `lesson-page.css`: direct lesson pages with shared course navigation. Account state loads before original grading scripts run; lesson styles do not alter the navigation.
- `lessons/`: maintained English lesson sources.
- `assets/lesson-theme.css`, `academic-lessons.css`: shared academic palette for existing activities.
- `assets/hint-terms.js`, `word-hints.js`, `word-hints.css`: optional Chinese term glosses, off by default.
- `assets/vocabulary-practice.js`: English definition matching, reverse matching, word-bank gaps and scenario practice.
- `assets/programming-path-content.js`: the 12 concepts, paired code examples, prepared traces and 72 questions.
- `assets/programming-path.js`, `programming-path.css`: shared lesson structure, quiz workflow and responsive styling.
- `lessons/programming-path/`: seven separate site entry pages.
- `assets/python-lessons.js`, `python-practice.js`: earlier Python lesson content retained for existing records.
- `tools/check-site.py`: resource, catalog and JavaScript syntax validation. Requires Python 3 and Node.js.

```sh
python3 tools/check-site.py
python3 ../tests/check_programming_path.py
```

Core lesson scripts, styles and question diagrams are local. Some HTML sample photographs and external reference links require a connection. Media photo credits and licenses remain in the transmission-media exercise. This site contains teaching exercises rather than official AP answer keys. Source network answers are inferred from the questions and diagrams.
