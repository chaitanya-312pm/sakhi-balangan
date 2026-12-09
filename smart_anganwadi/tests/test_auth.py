from tests.base import Base


class AuthTests(Base):
    def test_role_redirects(self):
        for u, path in [("admin", "/admin/"), ("worker1", "/worker/"), ("parent_a", "/parent/"), ("community1", "/community/")]:
            c = self.app.test_client()
            self.c = c
            r = self.login(u)
            self.assertTrue(r.headers["Location"].endswith(path), (u, r.headers["Location"]))
            self.assertEqual(c.get(path, follow_redirects=True).status_code, 200)

    def test_bad_password_and_unknown_user(self):
        self.assertEqual(self.post("/login", {"username": "admin", "password": "wrong"}).status_code, 401)
        self.assertEqual(self.post("/login", {"username": "nobody", "password": "x"}).status_code, 401)

    def test_passwords_are_hashed(self):
        for r in self.db("SELECT password_hash FROM users"):
            self.assertNotIn("Admin@123", r["password_hash"])
            self.assertTrue(r["password_hash"].startswith(("scrypt:", "pbkdf2:")))

    def test_logout_ends_session(self):
        self.login("admin")
        self.post("/logout")
        self.assertEqual(self.c.get("/admin/").status_code, 302)

    def test_csrf_required(self):
        self.token()
        r = self.c.post("/login", data={"username": "admin", "password": "Admin@123"})
        self.assertEqual(r.status_code, 400)

    def test_inactive_account_cannot_login(self):
        self.db  # noqa
        with self.app.app_context():
            import core
            core.get_db().execute("UPDATE users SET status='inactive' WHERE username='worker1'")
            core.get_db().commit()
        r = self.post("/login", {"username": "worker1", "password": "Worker@123"})
        self.assertEqual(r.status_code, 403)

    def test_open_redirect_blocked(self):
        r = self.post("/login?next=//evil.example", {"username": "admin", "password": "Admin@123"})
        self.assertNotIn("evil", r.headers["Location"])

    def test_community_registration(self):
        r = self.post("/register", {"full_name": "New Person", "username": "newbie", "email": "n@e.example", "password": "Strong123"})
        self.assertEqual(r.status_code, 302)
        self.login("community" + "1")  # sanity: others unaffected
        self.assertEqual(self.db("SELECT r.name role FROM users u JOIN roles r ON r.id=u.role_id WHERE username='newbie'")[0]["role"], "community")
        self.assertEqual(self.post("/register", {"full_name": "x", "username": "weak", "email": "a@b.co", "password": "short"}).status_code, 200)

    def test_admin_reset_forces_password_change(self):
        self.login("admin")
        uid = self.db("SELECT id FROM users WHERE username='parent_a'")[0]["id"]
        r = self.post(f"/admin/users/{uid}/reset", follow_redirects=True)
        self.assertIn(b"Temporary password", r.data)
        self.assertEqual(self.db("SELECT must_change FROM users WHERE id=?", (uid,))[0]["must_change"], 1)
