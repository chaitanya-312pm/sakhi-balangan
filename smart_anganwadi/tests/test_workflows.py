import io
from datetime import date, timedelta
from tests.base import Base

T = date.today().isoformat()


class AdminFlows(Base):
    def test_admin_end_to_end(self):
        self.login("admin")
        # dashboard numbers come from the DB
        body = self.c.get("/admin/").data.decode()
        self.assertIn("Administrator overview", body)
        # add centre
        r = self.post("/admin/centres/new", {"code": "AWC-009", "name": "Test Centre", "address": "1 Test Rd", "status": "active"})
        self.assertEqual(r.status_code, 302)
        cid = self.db("SELECT id FROM anganwadi_centres WHERE code='AWC-009'")[0]["id"]
        self.assertEqual(self.post("/admin/centres/new", {"code": "AWC-009", "name": "Dup", "address": "x", "status": "active"}).status_code, 200)  # duplicate code
        # create worker + parent
        self.post("/admin/users/new", {"role": "worker", "full_name": "T Worker", "username": "tworker", "password": "Temp1234", "centre_id": cid})
        self.assertEqual(self.db("SELECT centre_id FROM workers w JOIN users u ON u.id=w.user_id WHERE u.username='tworker'")[0]["centre_id"], cid)
        self.post("/admin/users/new", {"role": "parent", "full_name": "T Parent", "username": "tparent", "password": "Temp1234"})
        self.assertTrue(self.db("SELECT 1 FROM parents p JOIN users u ON u.id=p.user_id WHERE u.username='tparent'"))
        self.assertEqual(self.post("/admin/users/new", {"role": "worker", "full_name": "No Centre", "username": "nc", "password": "Temp1234"}).status_code, 200)
        # new users must change their temporary password
        self.c = self.app.test_client()
        self.post("/login", {"username": "tworker", "password": "Temp1234"})
        self.assertIn("/account/password", self.c.get("/worker/").headers["Location"])
        # view children, link guardian, transfer
        self.c = self.app.test_client()
        self.login("admin")
        child = self.db("SELECT id FROM children ORDER BY id")[0]["id"]
        self.assertEqual(self.c.get(f"/admin/children/{child}").status_code, 200)
        pid = self.db("SELECT p.id FROM parents p JOIN users u ON u.id=p.user_id WHERE u.username='tparent'")[0]["id"]
        self.post(f"/admin/children/{child}/action", {"action": "link", "parent_id": pid, "relation": "Aunt"})
        self.assertEqual(self.db("SELECT verified FROM parent_child_relationships WHERE parent_id=? AND child_id=?", (pid, child))[0]["verified"], 1)
        self.post(f"/admin/children/{child}/action", {"action": "transfer", "centre_id": cid})
        self.assertEqual(self.db("SELECT centre_id FROM children WHERE id=?", (child,))[0]["centre_id"], cid)
        self.assertEqual(len(self.db("SELECT 1 FROM enrollments WHERE child_id=?", (child,))), 2)
        # approve stock request -> requester notified
        rid = self.db("SELECT id FROM stock_requests WHERE status='pending'")[0]["id"]
        self.post(f"/admin/decide/request/{rid}/approved")
        self.assertEqual(self.db("SELECT status FROM stock_requests WHERE id=?", (rid,))[0]["status"], "approved")
        self.assertTrue(self.db("SELECT 1 FROM notifications WHERE title LIKE 'Stock request approved'"))
        # announcement reaches parents
        before = self.db("SELECT COUNT(*) n FROM notifications")[0]["n"]
        self.post("/admin/announcements/new", {"title": "Holiday", "body": "Closed Monday", "audience": "parents"})
        self.assertGreater(self.db("SELECT COUNT(*) n FROM notifications")[0]["n"], before)
        # every admin page renders
        for p in ["/admin/centres", "/admin/users", "/admin/children", "/admin/inventory", "/admin/requests", "/admin/announcements", "/admin/events", "/admin/volunteers",
                  "/admin/donations", "/admin/proposals", "/admin/settings", "/admin/audit", "/admin/permissions", "/reports/", "/admin/users/1/activity", "/admin/inventory?low=1"]:
            self.assertEqual(self.c.get(p).status_code, 200, p)

    def test_all_reports_download(self):
        self.login("admin")
        from routes.reports import STAFF, ADMIN_ONLY
        for k in list(STAFF) + list(ADMIN_ONLY):
            r = self.c.get(f"/reports/{k}.pdf")
            self.assertTrue(r.status_code == 200 and r.data.startswith(b"%PDF"), k)
            r = self.c.get(f"/reports/{k}.xlsx")
            self.assertTrue(r.status_code == 200 and r.data[:2] == b"PK", k)
        self.assertEqual(self.c.get("/reports/attendance.pdf?date_from=bad").status_code, 400)


class WorkerFlows(Base):
    def test_worker_end_to_end(self):
        self.login("worker1")
        self.assertEqual(self.c.get("/worker/").status_code, 200)
        # register child + create parent account
        r = self.post("/worker/children/new", {"name": "Test Child", "dob": (date.today() - timedelta(days=900)).isoformat(), "gender": "Female", "address": "Somewhere",
                      "guardian_name": "Test Guardian", "guardian_contact": "9876543210", "emergency_contact": "9876543211", "enrollment_date": T,
                      "guardian_username": "newparent", "guardian_password": "Parent123"})
        self.assertEqual(r.status_code, 302)
        cid = self.db("SELECT id FROM children WHERE name='Test Child'")[0]["id"]
        self.assertTrue(self.db("SELECT 1 FROM parent_child_relationships r JOIN parents p ON p.id=r.parent_id JOIN users u ON u.id=p.user_id WHERE u.username='newparent' AND r.child_id=?", (cid,)))
        self.assertEqual(self.post("/worker/children/new", {"name": "Future", "dob": (date.today() + timedelta(days=5)).isoformat(), "gender": "Male", "address": "x", "guardian_name": "g",
                         "guardian_contact": "9876543210", "emergency_contact": "9876543211", "enrollment_date": T}).status_code, 200)
        # edit
        self.post(f"/worker/children/{cid}/edit", {"name": "Test Child 2", "dob": (date.today() - timedelta(days=900)).isoformat(), "gender": "Female", "address": "x", "guardian_name": "g",
                  "guardian_contact": "9876543210", "emergency_contact": "9876543211", "enrollment_date": T, "status": "active"})
        self.assertEqual(self.db("SELECT name FROM children WHERE id=?", (cid,))[0]["name"], "Test Child 2")
        # attendance: save, re-save (no duplicates), absent notifies parent
        kids = [r["id"] for r in self.db("SELECT id FROM children WHERE centre_id=1 AND status='active'")]
        form = {"date": T, **{f"status_{k}": "present" for k in kids}, f"status_{kids[0]}": "absent"}
        self.post("/worker/attendance", form)
        self.post("/worker/attendance", form)
        self.assertEqual(self.db("SELECT COUNT(*) n FROM attendance WHERE child_id=? AND date=?", (kids[0], T))[0]["n"], 1)
        self.assertEqual(self.db("SELECT status FROM attendance WHERE child_id=? AND date=?", (kids[0], T))[0]["status"], "absent")
        self.assertEqual(self.post("/worker/attendance", {"date": (date.today() - timedelta(days=30)).isoformat(), f"status_{kids[0]}": "present"}).status_code, 403)
        self.assertEqual(self.c.get("/worker/attendance?date=2999-01-01").status_code, 400)
        # menu, distribution
        self.post("/worker/menus/new", {"menu_type": "daily", "menu_date": T, "meal": "Breakfast", "items": "Upma"})
        self.assertTrue(self.db("SELECT 1 FROM nutrition_menus WHERE items='Upma'"))
        self.assertEqual(self.post("/worker/distribution/new", {"date": T, "food_item": "Rice", "qty_available": 5, "qty_distributed": 9, "children_served": 3}).status_code, 200)
        self.post("/worker/distribution/new", {"date": T, "food_item": "Rice", "qty_available": 10, "qty_distributed": 9, "children_served": 3})
        self.assertTrue(self.db("SELECT 1 FROM food_distribution WHERE food_item='Rice' AND qty_distributed=9"))
        # growth + flag
        self.post("/worker/growth/new", {"child_id": cid, "date": T, "height_cm": 80, "weight_kg": 6.0})
        self.assertIn(b"below reference", self.c.get("/worker/growth").data.lower() if False else self.c.get("/worker/growth").data.replace(b"Below", b"below"))
        self.assertEqual(self.post("/worker/growth/new", {"child_id": cid, "date": T, "height_cm": 500, "weight_kg": 6.0}).status_code, 200)
        # other centre's child cannot be measured
        other = self.db("SELECT id FROM children WHERE centre_id=2")[0]["id"]
        self.assertEqual(self.post("/worker/growth/new", {"child_id": other, "date": T, "height_cm": 80, "weight_kg": 10}).status_code, 200)
        self.assertFalse(self.db("SELECT 1 FROM growth_records WHERE child_id=? AND date=?", (other, T)))
        # activity with real PDF + completion
        pdf = (io.BytesIO(b"%PDF-1.4 hello"), "ws.pdf")
        r = self.c.post("/worker/activities/new", data={"csrf_token": self.token(), "activity_date": T, "category": "Worksheet", "title": "WS1", "file": pdf}, content_type="multipart/form-data")
        self.assertEqual(r.status_code, 302)
        aid = self.db("SELECT id FROM learning_activities WHERE title='WS1'")[0]["id"]
        self.post(f"/worker/activities/{aid}/complete", {"child": kids[:2]})
        self.assertEqual(self.db("SELECT COUNT(*) n FROM activity_completions WHERE activity_id=?", (aid,))[0]["n"], 2)
        # inventory: add, receive, consume, overdraw refused, ledger consistent
        self.post("/worker/inventory/new", {"category": "Food supplies", "name": "Jaggery", "unit": "kg", "min_level": 2, "quantity": 5})
        iid = self.db("SELECT id FROM inventory_items WHERE name='Jaggery'")[0]["id"]
        self.post("/worker/inventory/move", {"item_id": iid, "type": "received", "quantity": 5, "date": T})
        self.post("/worker/inventory/move", {"item_id": iid, "type": "consumed", "quantity": 3, "date": T})
        self.assertEqual(self.db("SELECT quantity FROM inventory_items WHERE id=?", (iid,))[0]["quantity"], 7)
        self.assertEqual(self.post("/worker/inventory/move", {"item_id": iid, "type": "consumed", "quantity": 100, "date": T}).status_code, 200)
        self.assertEqual(self.db("SELECT quantity FROM inventory_items WHERE id=?", (iid,))[0]["quantity"], 7)
        self.assertEqual(self.db("SELECT COUNT(*) n FROM stock_transactions WHERE item_id=?", (iid,))[0]["n"], 2)
        other_item = self.db("SELECT id FROM inventory_items WHERE centre_id=2")[0]["id"]
        self.post("/worker/inventory/move", {"item_id": other_item, "type": "received", "quantity": 1, "date": T})
        self.assertEqual(self.db("SELECT COUNT(*) n FROM stock_transactions WHERE item_id=?", (other_item,))[0]["n"], 2)  # only seed rows
        # stock request notifies admin
        self.post("/worker/stock-requests/new", {"item_name": "Slates", "quantity": 20, "reason": "Needed"})
        self.assertTrue(self.db("SELECT 1 FROM notifications n JOIN users u ON u.id=n.user_id WHERE u.username='admin' AND n.title='New stock request'"))
        # respond to parent query -> parent notified; announcement + meeting
        qid = self.db("SELECT id FROM parent_queries WHERE centre_id=1")[0]["id"]
        self.post(f"/worker/queries/{qid}/respond", {"response": "Shared!"})
        self.assertEqual(self.db("SELECT status FROM parent_queries WHERE id=?", (qid,))[0]["status"], "answered")
        self.post("/worker/announcements/new", {"title": "Hello", "body": "Parents"})
        self.post("/worker/events/new", {"title": "PTM", "event_date": T, "type": "meeting"})
        other_q = self.db("SELECT id FROM parent_queries WHERE centre_id=2")
        self.assertEqual(self.c.get("/worker/queries/9999/respond").status_code, 404)
        # every worker page renders
        for p in ["/worker/children", f"/worker/children/{cid}", "/worker/attendance", "/worker/attendance/history", "/worker/attendance/monthly", "/worker/menus", "/worker/distribution",
                  "/worker/growth", "/worker/activities", "/worker/inventory", "/worker/inventory/transactions", "/worker/stock-requests", "/worker/announcements", "/worker/queries",
                  "/worker/events", "/worker/children/new", "/worker/menus/new", "/worker/activities/new", "/worker/inventory/move", "/reports/"]:
            self.assertEqual(self.c.get(p).status_code, 200, p)
        for k in ("attendance", "monthly_summary", "nutrition", "growth", "inventory"):
            self.assertEqual(self.c.get(f"/reports/{k}.pdf").status_code, 200, k)
            self.assertEqual(self.c.get(f"/reports/{k}.xlsx").status_code, 200, k)


class ParentAndCommunityFlows(Base):
    def test_parent_pages_and_query(self):
        self.login("parent_a")
        self.assertEqual(self.c.get("/parent/", follow_redirects=False).status_code, 200)  # two children -> chooser
        cid = self.child_ids("parent_a")[0]
        for p in [f"/parent/child/{cid}", f"/parent/child/{cid}/attendance?month={T[:7]}", f"/parent/child/{cid}/growth", f"/parent/child/{cid}/nutrition", f"/parent/child/{cid}/activities",
                  "/parent/requests", "/parent/requests/new", "/notifications"]:
            self.assertEqual(self.c.get(p).status_code, 200, p)
        r = self.post("/parent/requests/new", {"type": "Feedback", "child_id": cid, "subject": "Thanks", "message": "Great work"})
        self.assertEqual(r.status_code, 302)
        self.assertIn(b"Thanks", self.c.get("/parent/requests").data)
        self.assertTrue(self.db("SELECT 1 FROM notifications n JOIN workers w ON w.user_id=n.user_id WHERE w.centre_id=1 AND n.title LIKE 'New parent%'"))
        self.assertEqual(self.c.get(f"/parent/child/{cid}/attendance?month=garbage").status_code, 400)
        self.post("/notifications")
        self.assertEqual(self.db("SELECT COUNT(*) n FROM notifications n JOIN users u ON u.id=n.user_id WHERE u.username='parent_a' AND is_read=0")[0]["n"], 0)
        self.assertEqual(self.db("SELECT COUNT(*) n FROM notifications n JOIN users u ON u.id=n.user_id WHERE u.username='parent_b' AND is_read=0")[0]["n"], 1)  # B unaffected

    def test_community_flow(self):
        self.post("/register", {"full_name": "Vol Unteer", "username": "vol1", "email": "v@e.example", "password": "Volunteer1"})
        self.login("vol1", "Volunteer1")
        self.assertEqual(self.c.get("/community/").status_code, 200)
        ev = self.db("SELECT id FROM events WHERE type='community' AND event_date>=date('now') LIMIT 1")[0]["id"]
        self.post(f"/community/events/{ev}/register")  # not approved yet
        self.assertFalse(self.db("SELECT 1 FROM event_registrations er JOIN users u ON u.id=er.user_id WHERE u.username='vol1'"))
        self.post("/community/volunteer", {"skills": "Drawing", "availability": "Weekends"})
        self.post("/community/donate", {"category": "Toys and activity kits", "description": "Blocks", "quantity": "2 boxes"})
        self.post("/community/proposals", {"organisation": "Org", "title": "Garden", "details": "Details"})
        # admin approves volunteer + donation
        admin = self.app.test_client()
        self.c, mine = admin, self.c
        self.login("admin")
        vid = self.db("SELECT v.id FROM volunteers v JOIN users u ON u.id=v.user_id WHERE u.username='vol1'")[0]["id"]
        did = self.db("SELECT d.id FROM donations d JOIN users u ON u.id=d.user_id WHERE u.username='vol1'")[0]["id"]
        self.post(f"/admin/decide/volunteer/{vid}/approved")
        self.post(f"/admin/decide/donation/{did}/approved")
        self.assertEqual(self.db("SELECT status FROM donations WHERE id=?", (did,))[0]["status"], "approved")
        self.assertEqual(self.post(f"/admin/decide/donation/{did}/rejected").status_code, 302)  # already decided: unchanged
        self.assertEqual(self.db("SELECT status FROM donations WHERE id=?", (did,))[0]["status"], "approved")
        self.c = mine
        self.post(f"/community/events/{ev}/register")
        self.assertIn(b"Registered", self.c.get("/community/events").data)
        for p in ["/community/volunteer", "/community/events", "/community/donations", "/community/history", "/community/proposals", "/community/donate", "/notifications"]:
            self.assertEqual(self.c.get(p).status_code, 200, p)
        self.assertIn(b"Blocks", self.c.get("/community/donations").data)
        # donor details are never exposed to other community members
        self.c = self.app.test_client()
        self.login("community1")
        self.assertNotIn(b"Blocks", self.c.get("/community/donations").data)
