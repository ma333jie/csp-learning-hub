# CSP Studio

A shared learning space for AP Computer Science Principles: 15 modules, a searchable directory, bookmarks, recently opened lessons and a focus mode.

All navigation, questions, options, explanations and sample materials are in English. **Chinese word hints are off by default.** Enable “Chinese word hints” to see short term glosses. The switch controls the current lesson too; turning it off hides every gloss again. It does not translate whole pages.

## Subjects

| Subject | Resources |
| --- | --- |
| Data & information | Binary numbers, encoding and digitization, compression |
| Networks & the internet | 26 network terms, transmission media, 75 network questions, build your first website |
| Algorithms & programming | 12 review units, 21 logic questions, two list labs, Python variables, calculation and random values, conditions |
| CSP vocabulary | 70 core terms with English definitions and practice |

The HTML challenge belongs to Networks & the internet. All three Python lessons belong to Algorithms & programming.

## Preview and hosting

The website uses PHP 8.3 and MariaDB for email/password accounts, account-specific progress and 57 assessment components across 15 lessons.

From the parent workspace, start `docker compose up -d --build`, then open http://127.0.0.1:8080/index.html. Use `account.html` to sign in or register and `scores.html` to see latest scores, best completed results and lesson progress. Teachers provisioned by the server CLI can view their assigned class and download CSV results.

The PHP API requires the sibling private `backend/` directory. GitHub Pages and a Python static server cannot run the account system. See `../backend/DEPLOYMENT.md` for the local workflow and Hostinger shared-hosting layout. Email verification and reset-by-email are not enabled. Python editors download source code and do not execute it.

## Maintenance

- `catalog.js`: resource metadata and subject organization.
- `index.html`, `learn.html`, `app.js`, `site.css`: directory and learning shell.
- `lessons/`: maintained English lesson sources.
- `assets/lesson-theme.css`: shared classroom theme.
- `assets/hint-terms.js`, `word-hints.js`, `word-hints.css`: optional Chinese term glosses, off by default.
- `assets/vocabulary-practice.js`: English definition matching, reverse matching, word-bank gaps and scenario practice.
- `assets/python-lessons.js`, `python-practice.js`: Python concepts, demos, quizzes and source downloads.
- `tools/check-site.py`: resource, catalog and JavaScript syntax validation. Requires Python 3 and Node.js.

```sh
python3 tools/check-site.py
```

Core lesson scripts, styles and question diagrams are local. Some HTML sample photographs and external reference links require a connection. Media photo credits and licenses remain in the transmission-media exercise. This site contains teaching exercises rather than official AP answer keys. Source network answers are inferred from the questions and diagrams.
