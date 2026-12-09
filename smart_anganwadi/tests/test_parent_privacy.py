from tests.base import Base


class ParentPrivacyTests(Base):
    def setUp(self):
        super().setUp()
        self.a = self.child_ids("parent_a")
        self.b = self.child_ids("parent_b")
        self.assertTrue(self.a and self.b and not set(self.a) & set(self.b))

    PAGES = ["/parent/child/{id}", "/parent/child/{id}/attendance", "/parent/child/{id}/growth", "/parent/child/{id}/nutrition", "/parent/child/{id}/activities",
             "/reports/parent_attendance.pdf?child_id={id}", "/reports/parent_growth.xlsx?child_id={id}"]

    def test_parent_a_sees_own_child_not_b(self):
        self.login("parent_a")
        for p in self.PAGES:
            self.assertEqual(self.c.get(p.format(id=self.a[0])).status_code, 200, p)
            for bid in self.b:
                self.assertIn(self.c.get(p.format(id=bid)).status_code, (403, 404), p)

    def test_parent_b_sees_own_child_not_a(self):
        self.login("parent_b")
        for p in self.PAGES:
            self.assertEqual(self.c.get(p.format(id=self.b[0])).status_code, 200, p)
            for aid in self.a:
                self.assertIn(self.c.get(p.format(id=aid)).status_code, (403, 404), p)

    def test_enumerating_child_ids_leaks_nothing(self):
        self.login("parent_a")
        allowed = set(self.a)
        for cid in range(1, 40):
            r = self.c.get(f"/parent/child/{cid}")
            self.assertEqual(r.status_code == 200, cid in allowed, cid)

    def test_pdf_content_of_own_report_only(self):
        self.login("parent_a")
        names = {r["name"] for r in self.db("SELECT name FROM children WHERE id IN (%s)" % ",".join(map(str, self.b)))}
        r = self.c.get(f"/reports/parent_attendance.pdf?child_id={self.a[0]}")
        self.assertEqual(r.mimetype, "application/pdf")
        self.assertTrue(r.data.startswith(b"%PDF"))
        for n in names:
            self.assertNotIn(n.encode(), r.data)

    def test_parent_cannot_use_staff_features(self):
        self.login("parent_a")
        for p in ["/admin/", "/admin/children", "/worker/", "/worker/children", "/community/", "/reports/", "/reports/children.pdf", "/reports/attendance.xlsx", "/admin/users"]:
            self.assertIn(self.c.get(p).status_code, (403,), p)

    def test_tampered_query_child_id_rejected(self):
        self.login("parent_a")
        r = self.post("/parent/requests/new", {"type": "Question", "child_id": self.b[0], "subject": "hi", "message": "hello"})
        self.assertIn(r.status_code, (200, 404))  # rejected by form validation (200 + error) or ownership check (404)
        self.assertEqual(self.db("SELECT COUNT(*) n FROM parent_queries WHERE subject='hi'")[0]["n"], 0)
        r = self.post("/parent/requests/new", {"type": "Question", "child_id": self.a[0], "subject": "hi", "message": "hello"})
        self.assertEqual(r.status_code, 302)

    def test_requests_list_only_own(self):
        self.login("parent_a")
        body = self.c.get("/parent/requests").data
        self.assertIn(b"Menu question", body)
        self.assertNotIn(b"Meeting about progress", body)  # Parent B's request

    def test_notifications_are_private(self):
        self.login("parent_a")
        self.assertEqual(self.c.get("/notifications").status_code, 200)
        with self.app.app_context():
            import core
            core.get_db().execute("INSERT INTO notifications(user_id,title) VALUES((SELECT id FROM users WHERE username='parent_b'),'SECRET-FOR-B')")
            core.get_db().commit()
        self.assertNotIn(b"SECRET-FOR-B", self.c.get("/notifications").data)

    def test_parent_cannot_modify_records(self):
        self.login("parent_a")
        before = self.db("SELECT COUNT(*) n FROM attendance")[0]["n"]
        for url in ["/worker/attendance", "/worker/growth/new", "/admin/children/%d/action" % self.a[0]]:
            self.assertEqual(self.post(url, {"status_1": "present"}).status_code, 403)
        self.assertEqual(self.db("SELECT COUNT(*) n FROM attendance")[0]["n"], before)

    def test_worksheet_download_scoped_to_centre(self):
        import os
        with self.app.app_context():
            import core
            db = core.get_db()
            name = "w.pdf"
            open(os.path.join(self.app.config["UPLOAD_FOLDER"], name), "wb").write(b"%PDF-1.4 test")
            c1 = db.execute("INSERT INTO learning_activities(centre_id,activity_date,category,title,file_name) VALUES(1,'2026-01-01','Worksheet','C1',?)", (name,)).lastrowid
            c3 = db.execute("INSERT INTO learning_activities(centre_id,activity_date,category,title,file_name) VALUES(3,'2026-01-01','Worksheet','C3',?)", (name,)).lastrowid
            db.commit()
        self.login("parent_a")  # children are at centre 1
        self.assertEqual(self.c.get(f"/parent/files/{c1}").status_code, 200)
        self.assertEqual(self.c.get(f"/parent/files/{c3}").status_code, 404)

    def test_unlinked_or_unverified_relationship_denied(self):
        with self.app.app_context():
            import core
            core.get_db().execute("UPDATE parent_child_relationships SET verified=0 WHERE child_id=?", (self.a[0],))
            core.get_db().commit()
        self.login("parent_a")
        self.assertEqual(self.c.get(f"/parent/child/{self.a[0]}").status_code, 404)

    def test_parent_with_multiple_children_can_switch(self):
        self.login("parent_a")
        self.assertEqual(len(self.a), 2)
        body = self.c.get(f"/parent/child/{self.a[0]}").data
        self.assertIn(f"/parent/child/{self.a[1]}".encode(), body)
        for bid in self.b:
            self.assertNotIn(f"/parent/child/{bid}".encode(), body)
