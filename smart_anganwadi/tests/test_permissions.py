from tests.base import Base


class PermissionTests(Base):
    def test_anonymous_redirected(self):
        for p in ["/admin/", "/worker/", "/parent/", "/community/", "/reports/", "/notifications", "/reports/children.pdf"]:
            r = self.c.get(p)
            self.assertEqual(r.status_code, 302, p)
            self.assertIn("/login", r.headers["Location"])

    def test_role_walls(self):
        walls = {"worker1": ["/admin/", "/admin/users", "/parent/", "/community/"], "community1": ["/admin/", "/worker/", "/parent/", "/reports/"],
                 "admin": ["/worker/", "/parent/", "/community/"]}
        for u, paths in walls.items():
            self.c = self.app.test_client()
            self.login(u)
            for p in paths:
                self.assertEqual(self.c.get(p).status_code, 403, (u, p))

    def test_worker_centre_restriction(self):
        c1 = self.db("SELECT id FROM children WHERE centre_id=1 ORDER BY id")[0]["id"]
        c2 = self.db("SELECT id FROM children WHERE centre_id=2 ORDER BY id")[0]["id"]
        self.login("worker3")  # centre 2
        self.assertEqual(self.c.get(f"/worker/children/{c2}").status_code, 200)
        self.assertEqual(self.c.get(f"/worker/children/{c1}").status_code, 404)
        self.assertEqual(self.c.get(f"/worker/children/{c1}/edit").status_code, 404)
        body = self.c.get("/worker/children").data.decode()
        self.assertNotIn(self.db("SELECT name FROM children WHERE id=?", (c1,))[0]["name"], body)

    def test_worker_cannot_write_other_centre_attendance(self):
        c1 = self.db("SELECT id FROM children WHERE centre_id=1 ORDER BY id")[0]["id"]
        self.login("worker3")
        self.post("/worker/attendance", {"date": __import__("datetime").date.today().isoformat(), f"status_{c1}": "absent"})
        self.assertEqual(self.db("SELECT COUNT(*) n FROM attendance WHERE child_id=? AND date=date('now')", (c1,))[0]["n"] <= 1, True)
        row = self.db("SELECT marked_by FROM attendance WHERE child_id=? AND date=date('now')", (c1,))
        self.assertTrue(all(r["marked_by"] != self.db("SELECT id FROM users WHERE username='worker3'")[0]["id"] for r in row))

    def test_worker_reports_scoped_to_own_centre(self):
        self.login("worker3")
        r = self.c.get("/reports/children.xlsx?centre_id=1")  # tampering with centre_id must be ignored
        import io, openpyxl
        ws = openpyxl.load_workbook(io.BytesIO(r.data)).active
        centres = {row[3] for row in ws.iter_rows(min_row=2, values_only=True)}
        self.assertEqual(centres, {"Rainbow Anganwadi Centre (Demo)"})

    def test_admin_reports_all_centres(self):
        self.login("admin")
        import io, openpyxl
        ws = openpyxl.load_workbook(io.BytesIO(self.c.get("/reports/children.xlsx").data)).active
        self.assertEqual(len({r[3] for r in ws.iter_rows(min_row=2, values_only=True)}), 3)

    def test_post_without_csrf_blocked(self):
        self.login("admin")
        r = self.c.post("/admin/centres/1/toggle")
        self.assertEqual(r.status_code, 400)

    def test_sql_injection_in_search_is_harmless(self):
        self.login("admin")
        r = self.c.get("/admin/children?q=' OR 1=1 --")
        self.assertEqual(r.status_code, 200)
        self.assertNotIn(b"Traceback", r.data)

    def test_upload_validation(self):
        import io
        self.login("worker1")
        data = {"csrf_token": self.token(), "activity_date": "2026-01-01", "category": "Worksheet", "title": "Bad", "description": "",
                "file": (io.BytesIO(b"MZ not a pdf"), "evil.pdf")}
        r = self.c.post("/worker/activities/new", data=data, content_type="multipart/form-data")
        self.assertEqual(r.status_code, 200)
        self.assertIn(b"does not match", r.data)
        data["file"] = (io.BytesIO(b"x"), "evil.exe")
        r = self.c.post("/worker/activities/new", data=data, content_type="multipart/form-data")
        self.assertIn(b"Only PDF", r.data)

    def test_security_headers_and_cookie_flags(self):
        r = self.c.get("/")
        self.assertEqual(r.headers["X-Frame-Options"], "DENY")
        self.assertIn("HttpOnly", "; ".join(self.c.post("/login", data={"username": "admin", "password": "Admin@123", "csrf_token": self.token()}).headers.getlist("Set-Cookie")))
