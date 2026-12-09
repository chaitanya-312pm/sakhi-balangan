# Smart Anganwadi – Management & Parent Support Portal

Flask + SQLite + Bootstrap 5 + Chart.js + ReportLab + OpenPyXL.
Four roles (Administrator, Anganwadi Worker, Parent/Guardian, Community Member) with server-side role checks.
**All data in the demo is fictional.** This is an independent project, not an official government application.

## Run locally (VS Code terminal)

Windows (PowerShell):
```
cd smart_anganwadi
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python database/seed.py
python app.py
```
macOS / Linux:
```
cd smart_anganwadi
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python database/seed.py
python app.py
```
Open http://127.0.0.1:5000  (the page loads Bootstrap/Chart.js from a CDN, so internet is needed in the browser).
`python app.py` also creates the demo database automatically if it does not exist.

## Demo logins (also shown at /demo)
| Role | Username | Password |
|---|---|---|
| Administrator | admin | Admin@123 |
| Worker (centre AWC-001) | worker1 (worker2..5 same password) | Worker@123 |
| Parent A (children A1, A2) | parent_a | Parent@123 |
| Parent B (children B1, B2) | parent_b | Parent@123 |
| Community member (approved volunteer) | community1 | Comm@123 |

## Run tests
```
python -m unittest discover -s tests -t .
```
(`pytest` also works.) Tests cover login/roles, CSRF, **parent A/B data isolation** (pages, reports, tampered IDs, queries,
notifications, worksheets), worker-centre restrictions, and all main workflows for each role.

## Security design
* Passwords hashed (Werkzeug scrypt); idle session timeout 30 min; session rotated on login; login throttling; open-redirect protection.
* CSRF token on every POST; logout is POST. Parameterised SQL everywhere (no string-built user input).
* **Parent privacy:** the parent is taken from the server session; every child route calls `core.own_child()`, which requires a *verified*
  `parent_child_relationships` row, else 404. Reports, worksheet downloads, queries and notifications are scoped the same way.
* Worker queries/writes are scoped to their own centre (`core.worker_centre()`); admin pages need role `admin`.
* Uploads: extension + magic-byte check, random file names, stored in `instance/uploads` (not public), served only through an authorised route.
* Spreadsheet formula-injection neutralised in Excel exports; audit log for key actions; security headers.

## Notes / limitations (be honest in your demo)
* Growth flags use *approximate* WHO weight-for-age reference points and are screening indicators only, never diagnoses. Replace with official
  WHO/ICDS tables before real use.
* Attendance older than 7 days is locked for workers (administrator-authorisation rule); there is no admin attendance-edit screen yet.
* Forgot password = administrator-assisted reset (temporary password, forced change at next login).
* Set `SECRET_KEY` and `COOKIE_SECURE=1` (HTTPS) and `DEMO_MODE=0` for any real deployment; SQLite is fine for a pilot, move to PostgreSQL to scale.
* Layout differs slightly from the suggested tree: shared logic lives in `core.py` instead of `models/`; templates `form.html`/`list.html` are generic.
