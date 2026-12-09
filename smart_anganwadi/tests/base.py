import os
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from app import create_app  # noqa: E402
from database.seed import seed  # noqa: E402
import core  # noqa: E402

_TMP = tempfile.mkdtemp()
_APP = create_app({"TESTING": True, "DATABASE": os.path.join(_TMP, "t.db"), "UPLOAD_FOLDER": os.path.join(_TMP, "up"), "SECRET_KEY": "test"})
os.makedirs(_APP.config["UPLOAD_FOLDER"], exist_ok=True)
seed(_APP)

PASSWORDS = {"admin": "Admin@123", "worker": "Worker@123", "parent": "Parent@123", "community": "Comm@123"}


class Base(unittest.TestCase):
    app = _APP

    def setUp(self):
        seed(self.app)  # fresh data for every test
        self.c = self.app.test_client()

    def token(self):
        with self.c.session_transaction() as s:
            s.setdefault("csrf", "tok")
            return s["csrf"]

    def post(self, url, data=None, **kw):
        d = dict(data or {})
        d["csrf_token"] = self.token()
        return self.c.post(url, data=d, **kw)

    def login(self, username, password=None):
        role = "admin" if username == "admin" else "worker" if username.startswith("worker") else "community" if username.startswith("community") else "parent"
        r = self.post("/login", {"username": username, "password": password or PASSWORDS[role]})
        self.assertEqual(r.status_code, 302, f"login failed for {username}")
        return r

    def db(self, sql, args=()):
        with self.app.app_context():
            return [dict(r) for r in core.get_db().execute(sql, args).fetchall()]

    def child_ids(self, username):
        return [r["id"] for r in self.db("""SELECT c.id FROM children c JOIN parent_child_relationships r ON r.child_id=c.id JOIN parents p ON p.id=r.parent_id
                                           JOIN users u ON u.id=p.user_id WHERE u.username=? ORDER BY c.id""", (username,))]
