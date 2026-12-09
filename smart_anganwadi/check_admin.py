import sqlite3
from werkzeug.security import check_password_hash

db = sqlite3.connect("instance/smart_anganwadi.db")
db.row_factory = sqlite3.Row
for r in db.execute("SELECT u.id, u.username, u.status, u.must_change, r.name role, u.password_hash FROM users u JOIN roles r ON r.id=u.role_id ORDER BY u.id LIMIT 8"):
    print(r["id"], r["username"], r["role"], r["status"], "must_change=", r["must_change"])
a = db.execute("SELECT password_hash FROM users WHERE username='admin'").fetchone()
print("admin exists:", bool(a))
if a:
    print("Admin@123 matches:", check_password_hash(a["password_hash"], "Admin@123"))