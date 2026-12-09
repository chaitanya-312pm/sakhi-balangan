"""Creates the SQLite database and fills it with FICTIONAL demo data.  Run:  python database/seed.py"""
import os
import sys
import random
from datetime import date, timedelta

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
from werkzeug.security import generate_password_hash as gph  # noqa: E402

CENTRES = [("AWC-001", "Sunrise Anganwadi Centre (Demo)", "12 Demo Street, Fictional Nagar, Bengaluru", "Ward 1", "080-0000-0001", "9:00 AM - 1:00 PM"),
           ("AWC-002", "Rainbow Anganwadi Centre (Demo)", "34 Sample Road, Imaginary Colony, Bengaluru", "Ward 2", "080-0000-0002", "9:00 AM - 1:00 PM"),
           ("AWC-003", "Little Stars Anganwadi Centre (Demo)", "56 Example Lane, Pretend Layout, Bengaluru", "Ward 3", "080-0000-0003", "9:30 AM - 1:30 PM")]
WORKERS = [("worker1", "Lakshmi Devi", 1), ("worker2", "Savitha Rao", 1), ("worker3", "Meena Kumari", 2), ("worker4", "Radha Nair", 2), ("worker5", "Fatima Begum", 3)]
PARENT_NAMES = ["Rahul Kumar", "Priya Singh", "Anil Gowda", "Sunita Patil", "Vikram Reddy", "Kavya Menon", "Suresh Naik", "Deepa Joshi", "Imran Khan", "Geeta Shetty"]
PARENT_USERS = ["parent_a", "parent_b"] + [f"parent{i}" for i in range(3, 11)]
CHILD_NAMES = [("Aarav", "Male"), ("Diya", "Female"), ("Vihaan", "Male"), ("Ananya", "Female"), ("Arjun", "Male"), ("Ishita", "Female"), ("Kabir", "Male"), ("Myra", "Female"),
               ("Reyansh", "Male"), ("Saanvi", "Female"), ("Advait", "Male"), ("Navya", "Female"), ("Rohan", "Male"), ("Tara", "Female"), ("Yash", "Male"),
               ("Zoya", "Female"), ("Dev", "Male"), ("Meera", "Female"), ("Nikhil", "Male"), ("Pooja", "Female")]


def seed(app):
    import core
    random.seed(42)
    path = app.config["DATABASE"]
    if os.path.exists(path):
        os.remove(path)
    today = date.today()
    iso = lambda d: d.isoformat()
    with app.app_context():
        db = core.get_db()
        with open(os.path.join(ROOT, "database", "schema.sql"), encoding="utf-8") as fh:
            db.executescript(fh.read())
        for r in ("admin", "worker", "parent", "community"):
            db.execute("INSERT INTO roles(name) VALUES(?)", (r,))
        hashes = {}

        def user(username, pw, name, role, phone=None, email=None):
            hashes.setdefault(pw, gph(pw))
            rid = db.execute("SELECT id FROM roles WHERE name=?", (role,)).fetchone()[0]
            return db.execute("INSERT INTO users(username,email,phone,password_hash,full_name,role_id) VALUES(?,?,?,?,?,?)",
                              (username, email or f"{username}@demo.example", phone, hashes[pw], name, rid)).lastrowid

        for c in CENTRES:
            db.execute("INSERT INTO anganwadi_centres(code,name,address,location,contact,operating_hours) VALUES(?,?,?,?,?,?)", c)
        user("admin", "admin@123", "Demo Administrator", "admin", "9000000000")
        for i, (u, n, cid) in enumerate(WORKERS):
            uid = user(u, "Worker@123", n, "worker", f"90000001{i:02d}")
            db.execute("INSERT INTO workers(user_id,centre_id) VALUES(?,?)", (uid, cid))
        parents = []
        for i, (u, n) in enumerate(zip(PARENT_USERS, PARENT_NAMES)):
            uid = user(u, "Parent@123", n, "parent", f"90000002{i:02d}")
            parents.append((db.execute("INSERT INTO parents(user_id) VALUES(?)", (uid,)).lastrowid, uid, n))
        c1 = user("community1", "Comm@123", "Asha Volunteer", "community", "9000000301")
        c2 = user("community2", "Comm@123", "Ravi Supporter", "community", "9000000302")
        c3 = user("community3", "Comm@123", "Green Leaf Trust (Demo)", "community", "9000000303")

        centre_of_parent = [1, 1, 1, 1, 2, 2, 2, 3, 3, 3]  # parents 1-4 -> centre 1 ; 5-7 -> 2 ; 8-10 -> 3
        child_ids = []
        for i in range(20):
            p = i // 2
            name, gender = CHILD_NAMES[i]
            surname = parents[p][2].split()[1]
            months = random.randint(20, 68)
            dob = today - timedelta(days=months * 30)
            cen = centre_of_parent[p]
            cid = db.execute("""INSERT INTO children(child_code,name,dob,gender,address,centre_id,guardian_name,guardian_contact,emergency_contact,enrollment_date,status)
                VALUES(?,?,?,?,?,?,?,?,?,?, 'active')""", (f"AW{cen}-{i + 1:04d}", f"{name} {surname}", iso(dob), gender, "Fictional address, Bengaluru", cen,
                                                             parents[p][2], f"90000002{p:02d}", f"90000009{p:02d}", iso(today - timedelta(days=200)))).lastrowid
            db.execute("INSERT INTO enrollments(child_id,centre_id,start_date,status) VALUES(?,?,?, 'active')", (cid, cen, iso(today - timedelta(days=200))))
            db.execute("INSERT INTO parent_child_relationships(parent_id,child_id,relation,verified,verified_by) VALUES(?,?,?,1,1)", (parents[p][0], cid, "Parent"))
            child_ids.append((cid, cen, months, gender))
            # attendance, last 21 days (weekdays)
            for d in range(21):
                day = today - timedelta(days=d)
                if day.weekday() == 6:
                    continue
                db.execute("INSERT INTO attendance(child_id,centre_id,date,status,marked_by) VALUES(?,?,?,?,?)",
                           (cid, cen, iso(day), "present" if random.random() < 0.86 else "absent", 2))
            # growth: 3 measurements
            for k, ago in enumerate((90, 60, 28)):
                m = months - ago // 30
                w = 7.6 + (m - 12) * 0.14 + random.uniform(-.6, .8) + k * .15
                if i in (6, 13):
                    w -= 2.2  # two sample children below reference to show follow-up flags
                db.execute("INSERT INTO growth_records(child_id,date,height_cm,weight_kg,remarks,recorded_by) VALUES(?,?,?,?,?,?)",
                           (cid, iso(today - timedelta(days=ago)), round(74 + (m - 12) * 0.5 + random.uniform(-1, 1), 1), round(w, 1), "Routine check", 2))

        meals = [("Breakfast", "Ragi porridge with jaggery\nBanana"), ("Hot cooked meal", "Vegetable khichdi\nSeasonal vegetable curry\nBoiled egg / sprouts"), ("Morning snack", "Roasted peanuts and chikki")]
        for cen in (1, 2, 3):
            for m, it in meals:
                db.execute("INSERT INTO nutrition_menus(centre_id,menu_date,menu_type,meal,items,created_by) VALUES(?,?,'daily',?,?,2)", (cen, iso(today), m, it))
            db.execute("INSERT INTO nutrition_menus(centre_id,menu_date,menu_type,meal,items,created_by) VALUES(?,?,'weekly','Weekly plan',?,2)",
                       (cen, iso(today - timedelta(days=today.weekday())), "Mon: Khichdi + banana\nTue: Ragi porridge + egg\nWed: Dal rice + greens\nThu: Upma + milk\nFri: Chapati + dal\nSat: Poha + peanuts"))
            for d in range(1, 8):
                db.execute("INSERT INTO food_distribution(centre_id,date,food_item,qty_available,qty_distributed,children_served,remarks,recorded_by) VALUES(?,?,?,?,?,?,?,2)",
                           (cen, iso(today - timedelta(days=d)), "Rice and dal", 20, 14 + random.randint(0, 3), 6 + random.randint(0, 2), "Demo record"))
            for cat, nm, unit, qty, mn in [("Food supplies", "Rice", "kg", 60, 25), ("Food supplies", "Dal", "kg", 8 if cen == 2 else 30, 12), ("Food supplies", "Eggs", "pieces", 90, 40),
                                           ("Educational materials", "Crayon boxes", "boxes", 15, 6), ("Hygiene products", "Soap bars", "pieces", 4 if cen == 1 else 20, 10), ("Cleaning materials", "Floor cleaner", "bottles", 6, 2)]:
                iid = db.execute("INSERT INTO inventory_items(centre_id,category,name,unit,quantity,min_level) VALUES(?,?,?,?,?,?)", (cen, cat, nm, unit, qty, mn)).lastrowid
                db.execute("INSERT INTO stock_transactions(item_id,type,quantity,note,date,user_id) VALUES(?, 'received', ?, 'Opening / delivery', ?, 2)", (iid, qty + 10, iso(today - timedelta(days=20))))
                db.execute("INSERT INTO stock_transactions(item_id,type,quantity,note,date,user_id) VALUES(?, 'consumed', 10, 'Daily use', ?, 2)", (iid, iso(today - timedelta(days=5))))
            for k, (cat, t) in enumerate([("Alphabet", "Letter tracing A-E"), ("Counting", "Counting with seeds"), ("Rhymes and songs", "Action rhyme: Twinkle Twinkle"), ("Drawing", "Draw my family")]):
                aid = db.execute("INSERT INTO learning_activities(centre_id,activity_date,category,title,description,created_by) VALUES(?,?,?,?,?,2)",
                                 (cen, iso(today - timedelta(days=k * 2 - 1)), cat, t, "Demo activity for fictional children")).lastrowid
        for cid, cen, *_ in child_ids[:8]:
            a = db.execute("SELECT id FROM learning_activities WHERE centre_id=? ORDER BY id LIMIT 1", (cen,)).fetchone()[0]
            db.execute("INSERT OR IGNORE INTO activity_completions(activity_id,child_id,completed_on) VALUES(?,?,?)", (a, cid, iso(today)))

        db.execute("INSERT INTO stock_requests(centre_id,item_name,quantity,reason,requested_by) VALUES(1,'Soap bars',40,'Stock almost finished',1)")
        db.execute("INSERT INTO stock_requests(centre_id,item_name,quantity,reason,requested_by,status,decided_by) VALUES(2,'Dal',30,'Monthly top-up',3,'approved',1)")
        db.execute("INSERT INTO announcements(title,body,centre_id,audience,created_by) VALUES('Welcome to Smart Anganwadi','This is a demo announcement with fictional content.',NULL,'everyone',1)")
        db.execute("INSERT INTO announcements(title,body,centre_id,audience,created_by) VALUES('Health check camp','Fictional health camp next week at the centre.',1,'parents',2)")
        db.execute("INSERT INTO events(title,description,event_date,centre_id,type,created_by) VALUES('Parent meeting',?,?,1,'meeting',1)", ("Discuss nutrition and learning progress.", iso(today + timedelta(days=5))))
        db.execute("INSERT INTO events(title,description,event_date,centre_id,type,created_by) VALUES('Community clean-up & story day',?,?,NULL,'community',1)", ("Volunteers help organise stories and a clean-up.", iso(today + timedelta(days=10))))
        db.execute("INSERT INTO events(title,description,event_date,centre_id,type,created_by) VALUES('Toy donation drive',?,?,NULL,'event',1)", ("Collect clean toys and books.", iso(today + timedelta(days=20))))
        db.execute("INSERT INTO events(title,description,event_date,centre_id,type,created_by) VALUES('Past: Rhyme festival','Completed demo event.',?,2,'community',1)", (iso(today - timedelta(days=15)),))
        db.execute("INSERT INTO volunteers(user_id,skills,availability,status) VALUES(?, 'Storytelling, drawing', 'Weekends', 'approved')", (c1,))
        db.execute("INSERT INTO volunteers(user_id,skills,availability,status) VALUES(?, 'Teaching basic maths', 'Weekday evenings', 'pending')", (c2,))
        db.execute("INSERT INTO event_registrations(event_id,user_id) VALUES(4,?)", (c1,))
        db.execute("INSERT INTO donations(user_id,category,description,quantity,status) VALUES(?,?,?,?,?)", (c1, "Educational materials", "Picture books (fictional)", "20 books", "received"))
        db.execute("INSERT INTO donations(user_id,category,description,quantity,status) VALUES(?,?,?,?,?)", (c2, "Hygiene supplies", "Soap and towels (fictional)", "30 sets", "pending"))
        db.execute("INSERT INTO donations(user_id,category,description,quantity,status) VALUES(?,?,?,?,?)", (c3, "Nutrition support", "Sponsor one week of eggs (fictional)", "1 week", "approved"))
        db.execute("INSERT INTO proposals(user_id,organisation,title,details,status) VALUES(?,?,?,?, 'pending')", (c3, "Green Leaf Trust (Demo)", "Kitchen garden programme", "Help each centre start a small kitchen garden."))
        for pid, uid, n in parents:
            db.execute("INSERT INTO notifications(user_id,title,body) VALUES(?,?,?)", (uid, "Welcome to Smart Anganwadi", "You can see your child's attendance, growth, menus and activities here."))
        db.execute("INSERT INTO parent_queries(parent_id,child_id,centre_id,type,subject,message) VALUES(1,1,1,'Question','Menu question','Can you share the weekly menu?')")
        db.execute("INSERT INTO parent_queries(parent_id,child_id,centre_id,type,subject,message) VALUES(2,3,1,'Meeting request','Meeting about progress','I would like a short meeting.')")
        for k, v in (("platform_name", "Smart Anganwadi"), ("support_email", "contact@smartanganwadi.example"), ("default_min_stock", "5")):
            db.execute("INSERT INTO settings(key,value) VALUES(?,?)", (k, v))
        db.execute("INSERT INTO audit_logs(user_id,action,detail) VALUES(1,'seed','Demo data created (fictional)')")
        db.commit()


if __name__ == "__main__":
    from app import create_app
    seed(create_app())
    print("Database created at instance/smart_anganwadi.db with FICTIONAL demo data.")
