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

This is a static HTML/CSS/JavaScript site. No dependency installation or build is required.

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/`. GitHub Pages can publish the root of the `main` branch. The repository has been created, but online publication must be verified after the files are uploaded.

Bookmarks and progress stay in the current browser. English vocabulary and HTML practice use separate storage keys, preserving earlier records. The Python editors save `.py` source files; they do not execute Python.

## Maintenance

- `catalog.js`: resource metadata and subject organization.
- `index.html`, `learn.html`, `app.js`, `site.css`: directory and learning shell.
- `lessons/`: maintained English lesson sources.
- `assets/lesson-theme.css`: shared classroom theme.
- `assets/hint-terms.js`, `word-hints.js`, `word-hints.css`: optional Chinese term glosses, off by default.
- `assets/vocabulary-practice.js`: English definition matching, reverse matching, word-bank gaps and scenario practice.
- `assets/python-lessons.js`, `python-practice.js`: Python concepts, demos, quizzes and source downloads.
- `tools/check-site.py`: resource, catalog and JavaScript syntax validation. Requires Python 3 and Node.js.
- `tools/build-lessons.py`: validation entry point; it does not overwrite translations with the old Chinese material.

```sh
python3 tools/check-site.py
```

Core lesson scripts, styles and question diagrams are local. Some HTML sample photographs and external reference links require a connection. Media photo credits and licenses remain in the transmission-media exercise. This site contains teaching exercises rather than official AP answer keys. Source network answers are inferred from the questions and diagrams.
