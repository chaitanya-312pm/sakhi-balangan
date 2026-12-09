import sqlite3
from werkzeug.security import generate_password_hash

db = sqlite3.connect("instance/smart_anganwadi.db")
db.execute("UPDATE users SET password_hash=?, status='active', must_change=0 WHERE username='admin'",
           (generate_password_hash("Admin@123"),))
db.commit()
print("rows updated:", db.total_changes)