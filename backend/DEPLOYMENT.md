# Run locally and deploy to Hostinger

## Local preview

From the workspace root, with Docker Desktop running:

```sh
docker compose up -d --build
```

Open **http://127.0.0.1:8080/index.html**. Registration is at `/account.html?mode=register`, and scores are at `/scores.html`.

This runs PHP 8.3 and MariaDB 11.4. The database is in the Docker volume `csp-ai_csp_database`; restarting containers preserves accounts and scores. `docker compose stop` stops the preview. Do not remove the database volume unless you intend to erase local data. The development passwords in `compose.yaml` are for this loopback-only local environment.

A Python static server or GitHub Pages cannot provide the account API. Use the PHP preview for all current site testing. Python editors download code; they do not execute it.

## Verify

```sh
python3 csp-learning-hub/tools/check-site.py
python3 tests/test_api.py
```

The API integration test requires the local Docker stack. It creates synthetic `csp-test-…@example.test` users, tests registration, authentication, CSRF, account isolation, score validation, all assessment denominators, progress recovery, password change and teacher class scope, then removes only those synthetic users. Never run it against a production database. `tests/cleanup.php` explicitly refuses production configuration.

## Hostinger shared hosting

Use the existing **Unlimited Web Hosting** plan. No VPS, Docker or background worker is needed in production.

1. In hPanel, add an **ordinary PHP website** in the same plan. The existing AI Builder Manual mode website cannot run uploaded PHP. Choose PHP 8.3, or a supported later version with PDO MySQL and sessions enabled.
2. Connect the domain/subdomain, enable free SSL and HTTPS redirection.
3. Create a MariaDB database and database user in hPanel. Use the actual host, database name, username and password shown there. Note any Hostinger prefixes.
4. Place the files using this layout. Copy the **contents** of `csp-learning-hub/` into `public_html/` (including `api/` and `.htaccess`). Place `backend/` beside `public_html/`, outside the public web root:

```text
website-directory/
├── backend/
│   ├── bootstrap.php
│   ├── assessments.json
│   ├── manage.php
│   ├── config.php           # private, not committed
│   └── var/sessions/        # writable by PHP, not public
└── public_html/
    ├── index.html
    ├── account.html
    ├── scores.html
    ├── api/index.php
    ├── assets/
    └── lessons/
```

5. Copy `backend/config.example.php` to `backend/config.php` **on the server**. Set `environment` to `production`, fill the PDO MySQL DSN and credentials, and keep `secure_cookies` set to `true`. Never upload credentials to GitHub. The `backend/var/` directory and configured session folder must be writable by the PHP user; use the narrowest permissions supported by the account.
6. Over SSH, from `website-directory/`, initialize the tables:

```sh
php backend/manage.php init
```

7. Visit the HTTPS site, register a test account, complete a practice activity, check My scores, sign out, sign in again and verify restoration. Confirm `/backend/config.php` is inaccessible from the public domain. The backend belongs outside `public_html` even though it also contains a deny-access `.htaccess`.
8. Provision a teacher account only from the server CLI:

```sh
php backend/manage.php teacher teacher@example.com 'Teacher name' CLASS_CODE
```

This promotes an existing account or creates a teacher with a generated temporary password. Change the temporary password on the Account page. Students can enter that class code when registering; the form explains that the teacher can view their name, email and scores. Teachers see only the assigned class. Treat the class code as an invitation code and share it only with the intended students.

For an account that cannot sign in, an administrator can generate a temporary password:

```sh
php backend/manage.php reset-password student@example.com
```

Communicate that temporary password privately. Password reset emails are not implemented.

9. Keep Hostinger’s daily **website and database** backups enabled. Download a database export and website files before deployment changes and test restore through hPanel. Database backups, session files and credentials must stay private. Verify the actual retention and per-database limits in hPanel.

Do not upload Docker files, `tests/`, teaching materials, the separate lottery demo, local database files or private configuration into `public_html`. GitHub stores source code; the live PHP application runs on Hostinger.

## Current behavior and boundaries

- Email is a unique sign-in identifier. Registration does not send email, verify mailbox ownership or recover passwords by email. Add an SMTP provider and verification/reset flows before advertising those features.
- Passwords use PHP’s password hashing and verification functions. Sessions use HttpOnly, SameSite=Lax cookies, CSRF checks and 12-hour inactivity expiration. HTTPS and secure cookies are mandatory in production.
- Students’ scores and progress are selected by authenticated user ID. Anonymous historical localStorage scores are not silently imported into an account. Guest work stays separate; sign in before starting to save account records.
- The programming directory has seven new sites grouping Units 1–2, 3–4, 5–6, 7–9, 10, 11 and 12. These use new `path-*` lesson IDs with one quiz component per unit. Earlier programming IDs remain accepted and their records appear separately in My scores; no automatic score conversion is performed.
- Each lesson has declared assessment components. Latest score combines their latest results; best score combines completed attempts. Optional vocabulary modes are shown separately and do not inflate required lesson totals. Unstarted lessons show a dash and are excluded from the overall average; submitted zero scores are included.
- Lesson drafts and pending grades also use account-scoped browser storage. Failed saves display an error and retry when online. Wait for **Saved to your account** before closing a device; unsent drafts cannot appear on a second device. A simultaneous edit of the same lesson on two devices uses the most recently saved snapshot.
- Practice grading happens in the browser. The API validates component identifiers, maximum scores, ranges and ownership, but these are learning records, not tamper-proof examination results. Logic’s “Show all solutions” enters unscored review until reset.
- Lesson content is English. Chinese term glosses are off by default and controlled by the existing hints switch.
