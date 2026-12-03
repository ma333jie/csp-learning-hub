# CSP-AI workspace

One maintained copy of the CSP Studio teaching website, with PHP accounts and account-specific practice scores.

| Folder / file | Purpose |
| --- | --- |
| `csp-learning-hub/` | Public website: 15 English learning modules, directory, registration/login and score dashboard. Chinese word glosses are opt-in. |
| `backend/` | Private PHP account/score service, assessment manifest, administration CLI and deployment instructions. Keep outside the public web root. |
| `tests/` | Integration checks for the local account API. |
| `compose.yaml`, `Dockerfile` | Local PHP 8.3 + MariaDB environment. Production Hostinger shared hosting does not use Docker. |
| `teaching-materials/` | Unique slides, worksheets, vocabulary spreadsheet, lesson plan and course reference. |
| `student-lottery/` | Separate Flask GET/POST classroom demo, with its existing local environment. |

## Local preview

Start Docker Desktop, then run from this folder:

```sh
docker compose up -d --build
```

Open **http://127.0.0.1:8080/index.html**. Create an account at `/account.html?mode=register`; view all lesson scores at `/scores.html`.

Use this PHP preview instead of the older Python server on port 8765. Accounts and scores require the PHP API. Restarting Docker containers preserves the database volume.

```sh
python3 csp-learning-hub/tools/check-site.py
python3 tests/test_api.py
python3 tests/check_programming_path.py
```

See [local operation and Hostinger deployment](backend/DEPLOYMENT.md). The existing shared hosting plan supports this PHP/MariaDB design; deployment needs an ordinary PHP website rather than the AI Builder website. The local version is not automatically deployed or pushed to GitHub.

Email registration uses an email address as the login ID. Email verification and password recovery by email are not enabled. Teachers can be provisioned through the CLI; students cannot choose teacher privileges at registration.

## Lesson pages

Lessons now open directly as full pages, with shared left navigation and one content area. Earlier `learn.html?lab=...` links automatically redirect to the same lesson. Account-specific scores and progress use the same IDs as before. The binary entrance is compact enough to show Learn, Practice and Quiz buttons on the first screen.

## Programming pathway

The programming category now has seven sites: Units 1–2 (variables, types and expressions), 3–4 (logic and selection), 5–6 (loops), 7–9 (lists and traversal), 10 (functions), 11 (randomness and simulation) and 12 (building algorithms). All use concept explanations, AP pseudocode/Python examples, prepared traces, six multiple-choice questions per unit and saved scores. Existing programming lesson records remain available separately.

## Teaching materials

`teaching-materials/` contains the official reference, slides, editable and printable worksheets, vocabulary spreadsheet and lesson plans. They are separate classroom artifacts, not website backups. No duplicate website folders or delivery ZIPs are maintained.
