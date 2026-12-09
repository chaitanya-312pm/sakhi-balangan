import os
from datetime import date, timedelta, datetime
from flask import Blueprint, request, redirect, url_for, flash, abort, render_template
import core
from core import (q, ex, scalar, login_required, audit, notify, notify_many, audience_ids, admin_ids, validate, handle_form,
                  list_page, paged, opts, tx, worker_centre, worker_child, GROWTH_SQL, add_flags)

bp = Blueprint("worker", __name__, url_prefix="/worker")
W = login_required("worker")
INV_CATS = ["Food supplies", "Educational materials", "Hygiene products", "Cleaning materials", "Other essential supplies"]
today = lambda: date.today().isoformat()


def like():
    return f"%{request.args.get('q', '').strip()}%"


def kids(active=True):
    return opts(q("SELECT id,name FROM children WHERE centre_id=?" + (" AND status='active'" if active else "") + " ORDER BY name", (worker_centre(),)))


@bp.route("/")
@W
def dashboard():
    c = worker_centre()
    ce = q("SELECT * FROM anganwadi_centres WHERE id=?", (c,), one=True)
    enrolled = scalar("SELECT COUNT(*) FROM children WHERE centre_id=? AND status='active'", (c,))
    pres = scalar("SELECT COUNT(*) FROM attendance WHERE centre_id=? AND date=? AND status='present'", (c, today()))
    absn = scalar("SELECT COUNT(*) FROM attendance WHERE centre_id=? AND date=? AND status='absent'", (c, today()))
    week = today()
    return render_template("worker/dashboard.html", centre=ce, enrolled=enrolled, pres=pres, absn=absn, unmarked=enrolled - pres - absn,
        pct=round(100 * pres / (pres + absn), 1) if pres + absn else None,
        menus=q("SELECT meal,items FROM nutrition_menus WHERE centre_id=? AND menu_type='daily' AND menu_date=?", (c, week)),
        acts=q("SELECT activity_date,category,title FROM learning_activities WHERE centre_id=? AND activity_date>=? ORDER BY activity_date LIMIT 5", (c, week)),
        low=q("SELECT name,quantity,min_level,unit FROM inventory_items WHERE centre_id=? AND quantity<=min_level", (c,)),
        open_q=scalar("SELECT COUNT(*) FROM parent_queries WHERE centre_id=? AND status='open'", (c,)),
        anns=q("SELECT title,created_at FROM announcements WHERE (centre_id=? OR centre_id IS NULL) AND audience IN ('everyone','workers') ORDER BY id DESC LIMIT 4", (c,)),
        overdue=core.overdue_growth(c)[:5])

# ---------------------------------------------------------------- children
CHILD_SPEC = [dict(name="name", label="Child name"), dict(name="dob", label="Date of birth", type="date"),
              dict(name="gender", label="Gender", type="select", options=[("Male", "Male"), ("Female", "Female"), ("Other", "Other")]),
              dict(name="address", label="Address", type="textarea"), dict(name="guardian_name", label="Parent / guardian name"),
              dict(name="guardian_contact", label="Parent contact", type="tel"), dict(name="emergency_contact", label="Emergency contact", type="tel"),
              dict(name="enrollment_date", label="Enrollment date", type="date")]
GUARD_SPEC = [dict(name="guardian_username", label="Parent login username (creates or links the parent account)", required=False),
              dict(name="guardian_password", label="Password (only for a NEW parent account)", type="password", required=False)]


def child_check(d):
    dob = datetime.strptime(d["dob"], "%Y-%m-%d").date()
    if dob > date.today():
        return ["Date of birth cannot be in the future."]
    if core.age_months(d["dob"]) > 96:
        return ["Anganwadi enrolment is for children up to about 6 years old."]


@bp.route("/children")
@W
def children():
    p = like()
    rows, page, pages = paged("SELECT id,child_code,name,dob,gender,guardian_name,guardian_contact,enrollment_date,status FROM children WHERE centre_id=? AND (name LIKE ? OR child_code LIKE ?) ORDER BY name", (worker_centre(), p, p))
    cols = [("child_code", "Child ID"), ("name", "Name"), ("dob", "DOB"), ("gender", "Gender"), ("guardian_name", "Guardian"), ("guardian_contact", "Contact"), ("status", "Status")]
    acts = [dict(label="View", url="/worker/children/{id}", cls="outline-success"), dict(label="Edit", url="/worker/children/{id}/edit", cls="outline-secondary")]
    return list_page("Children", cols, rows, pages, page, search=True, actions=acts, buttons=[dict(label="+ Register child", url=url_for("worker.child_new"))])


@bp.route("/children/new", methods=["GET", "POST"])
@W
def child_new():
    c = worker_centre()

    def save(d):
        cid = core.add_child(d, c)
        audit("child_register", str(cid))
        return "Child registered."
    return handle_form("Register child", CHILD_SPEC + GUARD_SPEC, save, url_for("worker.children"), check=child_check,
                       initial={"enrollment_date": today()})


@bp.route("/children/<int:cid>/edit", methods=["GET", "POST"])
@W
def child_edit(cid):
    ch = worker_child(cid)
    spec = CHILD_SPEC + [dict(name="status", label="Enrollment status", type="select", options=[(s, s.title()) for s in ("active", "inactive", "graduated")])]

    def save(d):
        ex("UPDATE children SET name=?,dob=?,gender=?,address=?,guardian_name=?,guardian_contact=?,emergency_contact=?,enrollment_date=?,status=? WHERE id=? AND centre_id=?",
           (d["name"], d["dob"], d["gender"], d["address"], d["guardian_name"], d["guardian_contact"], d["emergency_contact"], d["enrollment_date"], d["status"], cid, worker_centre()))
        audit("child_edit", str(cid))
        return "Child updated."
    return handle_form(f"Edit {ch['name']}", spec, save, url_for("worker.children"), initial=dict(ch), check=child_check)


@bp.route("/children/<int:cid>")
@W
def child_view(cid):
    ch = worker_child(cid)
    ch = q("SELECT c.*, ce.name centre_name FROM children c JOIN anganwadi_centres ce ON ce.id=c.centre_id WHERE c.id=?", (cid,), one=True)
    guardians = q("""SELECT u.full_name, u.username, u.phone, r.relation, r.verified FROM parent_child_relationships r
                     JOIN parents p ON p.id=r.parent_id JOIN users u ON u.id=p.user_id WHERE r.child_id=?""", (cid,))
    return render_template("child_detail.html", **core.child_context(ch), guardians=guardians, enrol=[], admin_tools=False)

# ---------------------------------------------------------------- attendance
@bp.route("/attendance", methods=["GET", "POST"])
@W
def attendance():
    c = worker_centre()
    d = request.values.get("date") or today()
    try:
        dd = datetime.strptime(d, "%Y-%m-%d").date()
    except ValueError:
        abort(400, "Invalid date")
    if dd > date.today():
        abort(400, "Attendance cannot be marked for a future date.")
    locked = dd < date.today() - timedelta(days=7)  # edits to older records need administrator authorisation
    children = q("SELECT id,name,child_code FROM children WHERE centre_id=? AND status='active' ORDER BY name", (c,))
    existing = {r["child_id"]: r["status"] for r in q("SELECT child_id,status FROM attendance WHERE centre_id=? AND date=?", (c, d))}
    if request.method == "POST":
        if locked:
            abort(403, "Attendance older than 7 days can only be changed by an administrator.")
        newly_absent = []
        with tx() as db:
            for ch in children:  # only this centre's children are ever written
                s = request.form.get(f"status_{ch['id']}")
                if s not in ("present", "absent"):
                    continue
                db.execute("""INSERT INTO attendance(child_id,centre_id,date,status,marked_by) VALUES(?,?,?,?,?)
                              ON CONFLICT(child_id,date) DO UPDATE SET status=excluded.status, marked_by=excluded.marked_by""",
                           (ch["id"], c, d, s, core.current_user()["id"]))
                if s == "absent" and existing.get(ch["id"]) != "absent":
                    newly_absent.append(ch)
        for ch in newly_absent:
            for r in q("SELECT p.user_id FROM parents p JOIN parent_child_relationships r ON r.parent_id=p.id WHERE r.child_id=? AND r.verified=1", (ch["id"],)):
                notify(r["user_id"], f"{ch['name']} was marked absent on {d}", "Please contact your Anganwadi worker if this is a mistake.")
        audit("attendance_save", f"{c}:{d}")
        flash("Attendance saved.", "success")
        return redirect(url_for("worker.attendance", date=d))
    return render_template("worker/attendance.html", children=children, existing=existing, date=d, locked=locked, today=today())


@bp.route("/attendance/history")
@W
def attendance_history():
    c, p = worker_centre(), like()
    where, args = "a.centre_id=? AND c.name LIKE ?", [c, p]
    for k, op in (("date_from", ">="), ("date_to", "<=")):
        if request.args.get(k):
            where += f" AND a.date{op}?"
            args.append(request.args[k])
    rows, page, pages = paged(f"SELECT a.date, c.name child, a.status FROM attendance a JOIN children c ON c.id=a.child_id WHERE {where} ORDER BY a.date DESC, c.name", args, per=20)
    filters = [dict(name="date_from", label="From", type="date"), dict(name="date_to", label="To", type="date")]
    return list_page("Attendance history", [("date", "Date"), ("child", "Child"), ("status", "Status")], rows, pages, page, search=True, filters=filters,
                     buttons=[dict(label="Monthly summary", url=url_for("worker.attendance_monthly"), cls="outline-success")])


@bp.route("/attendance/monthly")
@W
def attendance_monthly():
    m = request.args.get("month") or today()[:7]
    try:
        datetime.strptime(m, "%Y-%m")
    except ValueError:
        abort(400, "Invalid month")
    rows = q("""SELECT c.name child, SUM(a.status='present') present, SUM(a.status='absent') absent,
                ROUND(100.0*SUM(a.status='present')/COUNT(*),1) pct FROM attendance a JOIN children c ON c.id=a.child_id
                WHERE a.centre_id=? AND substr(a.date,1,7)=? GROUP BY c.id ORDER BY c.name""", (worker_centre(), m))
    return list_page(f"Monthly attendance summary: {m}", [("child", "Child"), ("present", "Present"), ("absent", "Absent"), ("pct", "Attendance %")], rows,
                     filters=[dict(name="month", label="Month", type="month")])

# ---------------------------------------------------------------- nutrition
@bp.route("/menus")
@W
def menus():
    rows, page, pages = paged("SELECT menu_date, menu_type, meal, items FROM nutrition_menus WHERE centre_id=? ORDER BY menu_date DESC, id DESC", (worker_centre(),))
    return list_page("Food menus (history)", [("menu_date", "Date"), ("menu_type", "Type"), ("meal", "Meal"), ("items", "Items")], rows, pages, page,
                     buttons=[dict(label="+ Add menu", url=url_for("worker.menu_new"))])


@bp.route("/menus/new", methods=["GET", "POST"])
@W
def menu_new():
    c = worker_centre()
    spec = [dict(name="menu_type", label="Menu type", type="select", options=[("daily", "Daily menu"), ("weekly", "Weekly menu (date = week start)")]),
            dict(name="menu_date", label="Date", type="date"),
            dict(name="meal", label="Meal", type="select", options=[(m, m) for m in ("Breakfast", "Morning snack", "Hot cooked meal", "Take-home ration", "Weekly plan")]),
            dict(name="items", label="Items (one per line)", type="textarea")]

    def save(d):
        ex("INSERT INTO nutrition_menus(centre_id,menu_date,menu_type,meal,items,created_by) VALUES(?,?,?,?,?,?)",
           (c, d["menu_date"], d["menu_type"], d["meal"], d["items"], core.current_user()["id"]))
        audit("menu_add", str(c))
        return "Menu saved. Parents can see it on their dashboard."
    return handle_form("Add food menu", spec, save, url_for("worker.menus"), initial={"menu_date": today(), "menu_type": "daily"})


@bp.route("/distribution")
@W
def distribution():
    rows, page, pages = paged("SELECT date, food_item, qty_available, qty_distributed, children_served, remarks FROM food_distribution WHERE centre_id=? ORDER BY date DESC, id DESC", (worker_centre(),))
    cols = [("date", "Date"), ("food_item", "Food item"), ("qty_available", "Available"), ("qty_distributed", "Distributed"), ("children_served", "Children served"), ("remarks", "Remarks")]
    return list_page("Food distribution history", cols, rows, pages, page, buttons=[dict(label="+ Record distribution", url=url_for("worker.distribution_new")),
                     dict(label="Reports", url=url_for("reports.index"), cls="outline-success")])


@bp.route("/distribution/new", methods=["GET", "POST"])
@W
def distribution_new():
    c = worker_centre()
    spec = [dict(name="date", label="Date", type="date"), dict(name="food_item", label="Food item"),
            dict(name="qty_available", label="Quantity available", type="number", min=0), dict(name="qty_distributed", label="Quantity distributed", type="number", min=0),
            dict(name="children_served", label="Children served", type="int", min=0), dict(name="remarks", label="Remarks", type="textarea", required=False)]

    def check(d):
        if d["qty_distributed"] > d["qty_available"]:
            return ["Distributed quantity cannot exceed the quantity available."]
        if d["children_served"] > scalar("SELECT COUNT(*) FROM children WHERE centre_id=? AND status='active'", (c,)):
            return ["Children served cannot exceed the number of enrolled children."]

    def save(d):
        ex("INSERT INTO food_distribution(centre_id,date,food_item,qty_available,qty_distributed,children_served,remarks,recorded_by) VALUES(?,?,?,?,?,?,?,?)",
           (c, d["date"], d["food_item"], d["qty_available"], d["qty_distributed"], d["children_served"], d["remarks"], core.current_user()["id"]))
        audit("distribution_add", str(c))
        return "Food distribution recorded."
    return handle_form("Record food distribution", spec, save, url_for("worker.distribution"), check=check, initial={"date": today()})

# ---------------------------------------------------------------- growth
@bp.route("/growth")
@W
def growth():
    c = worker_centre()
    rows, page, pages = paged(GROWTH_SQL.format(where="centre_id=?"), (c,), per=15)
    od = core.overdue_growth(c)
    notes = [f"Measurement overdue (30+ days): {', '.join(r['name'] for r in od[:8])}{'...' if len(od) > 8 else ''}"] if od else []
    notes.append("Flags are screening indicators based on approximate WHO weight-for-age references. They are NOT a diagnosis; refer to health staff for follow-up.")
    cols = [("date", "Date"), ("child", "Child"), ("height_cm", "Height (cm)"), ("weight_kg", "Weight (kg)"), ("change", "Change vs previous (kg)"), ("flag", "Follow-up flag"), ("remarks", "Remarks")]
    return list_page("Growth monitoring", cols, add_flags(rows), pages, page, notes=notes, buttons=[dict(label="+ Add measurement", url=url_for("worker.growth_new"))])


@bp.route("/growth/new", methods=["GET", "POST"])
@W
def growth_new():
    spec = [dict(name="child_id", label="Child", type="select", options=kids()), dict(name="date", label="Measurement date", type="date"),
            dict(name="height_cm", label="Height (cm)", type="number", min=30, max=140), dict(name="weight_kg", label="Weight (kg)", type="number", min=2, max=40),
            dict(name="remarks", label="Remarks", type="textarea", required=False)]

    def check(d):
        if d["date"] > today():
            return ["Measurement date cannot be in the future."]

    def save(d):
        worker_child(int(d["child_id"]))
        ex("INSERT INTO growth_records(child_id,date,height_cm,weight_kg,remarks,recorded_by) VALUES(?,?,?,?,?,?)",
           (d["child_id"], d["date"], d["height_cm"], d["weight_kg"], d["remarks"], core.current_user()["id"]))
        audit("growth_add", d["child_id"])
        return "Measurement saved."
    return handle_form("Add growth measurement", spec, save, url_for("worker.growth"), check=check, initial={"date": today(), "child_id": request.args.get("child_id", "")})

# ---------------------------------------------------------------- learning activities
@bp.route("/activities")
@W
def activities():
    rows, page, pages = paged("""SELECT a.id, a.activity_date, a.category, a.title, a.description, CASE WHEN a.file_name IS NULL THEN '' ELSE 'Yes' END worksheet,
        (SELECT COUNT(*) FROM activity_completions ac WHERE ac.activity_id=a.id) completed FROM learning_activities a WHERE a.centre_id=? ORDER BY a.activity_date DESC, a.id DESC""", (worker_centre(),))
    cols = [("activity_date", "Date"), ("category", "Category"), ("title", "Title"), ("description", "Description"), ("worksheet", "Worksheet"), ("completed", "Children completed")]
    return list_page("Learning activities", cols, rows, pages, page, actions=[dict(label="Record completion", url="/worker/activities/{id}/complete", cls="outline-success")],
                     buttons=[dict(label="+ Add activity", url=url_for("worker.activity_new"))])


@bp.route("/activities/new", methods=["GET", "POST"])
@W
def activity_new():
    c = worker_centre()
    cats = ["Storytelling", "Drawing", "Counting", "Alphabet", "Rhymes and songs", "Indoor activity", "Outdoor activity", "Worksheet"]
    spec = [dict(name="activity_date", label="Date", type="date"), dict(name="category", label="Category", type="select", options=[(x, x) for x in cats]),
            dict(name="title", label="Title"), dict(name="description", label="Description", type="textarea", required=False),
            dict(name="file", label="Worksheet (PDF/PNG/JPG, max 4 MB)", type="file", required=False)]

    def save(d):
        fn = core.save_upload(request.files.get("file"))
        ex("INSERT INTO learning_activities(centre_id,activity_date,category,title,description,file_name,created_by) VALUES(?,?,?,?,?,?,?)",
           (c, d["activity_date"], d["category"], d["title"], d["description"], fn, core.current_user()["id"]))
        audit("activity_add", d["title"])
        return "Activity added."
    return handle_form("Add learning activity", spec, save, url_for("worker.activities"), initial={"activity_date": today()})


@bp.route("/activities/<int:aid>/complete", methods=["GET", "POST"])
@W
def activity_complete(aid):
    c = worker_centre()
    a = q("SELECT * FROM learning_activities WHERE id=? AND centre_id=?", (aid, c), one=True) or abort(404)
    children = q("SELECT id,name FROM children WHERE centre_id=? AND status='active' ORDER BY name", (c,))
    if request.method == "POST":
        chosen = {int(x) for x in request.form.getlist("child") if x.isdigit()}
        with tx() as db:
            for ch in children:
                if ch["id"] in chosen:
                    db.execute("INSERT OR IGNORE INTO activity_completions(activity_id,child_id,completed_on) VALUES(?,?,?)", (aid, ch["id"], today()))
                else:
                    db.execute("DELETE FROM activity_completions WHERE activity_id=? AND child_id=?", (aid, ch["id"]))
        audit("activity_complete", str(aid))
        flash("Completion recorded.", "success")
        return redirect(url_for("worker.activities"))
    done = {r[0] for r in q("SELECT child_id FROM activity_completions WHERE activity_id=?", (aid,))}
    return render_template("worker/completion.html", a=a, children=children, done=done)

# ---------------------------------------------------------------- inventory
@bp.route("/inventory")
@W
def inventory():
    rows, page, pages = paged("""SELECT id, category, name, unit, quantity, min_level, CASE WHEN quantity<=min_level THEN 'Low' ELSE 'OK' END state
        FROM inventory_items WHERE centre_id=? ORDER BY category, name""", (worker_centre(),))
    cols = [("category", "Category"), ("name", "Item"), ("unit", "Unit"), ("quantity", "Available"), ("min_level", "Minimum"), ("state", "Level")]
    return list_page("Inventory", cols, rows, pages, page, actions=[dict(label="Edit / set minimum", url="/worker/inventory/{id}/edit", cls="outline-secondary")],
                     buttons=[dict(label="+ New item", url=url_for("worker.item_new")), dict(label="Stock in / out", url=url_for("worker.stock_move")),
                              dict(label="Transactions", url=url_for("worker.transactions"), cls="outline-success")])


def item_spec():
    return [dict(name="category", label="Category", type="select", options=[(x, x) for x in INV_CATS]), dict(name="name", label="Item name"),
            dict(name="unit", label="Unit (kg, packs, pieces...)"), dict(name="min_level", label="Minimum stock level", type="number", min=0)]


@bp.route("/inventory/new", methods=["GET", "POST"])
@W
def item_new():
    c = worker_centre()
    spec = item_spec() + [dict(name="quantity", label="Opening quantity", type="number", min=0)]

    def save(d):
        ex("INSERT INTO inventory_items(centre_id,category,name,unit,quantity,min_level) VALUES(?,?,?,?,?,?)", (c, d["category"], d["name"], d["unit"], d["quantity"], d["min_level"]))
        audit("item_add", d["name"])
        return "Item added."
    return handle_form("New inventory item", spec, save, url_for("worker.inventory"), initial={"min_level": 0, "quantity": 0})


@bp.route("/inventory/<int:iid>/edit", methods=["GET", "POST"])
@W
def item_edit(iid):
    it = q("SELECT * FROM inventory_items WHERE id=? AND centre_id=?", (iid, worker_centre()), one=True) or abort(404)

    def save(d):
        ex("UPDATE inventory_items SET category=?,name=?,unit=?,min_level=? WHERE id=?", (d["category"], d["name"], d["unit"], d["min_level"], iid))
        audit("item_edit", str(iid))
        return "Item updated. (Quantity changes must be recorded as stock in/out.)"
    return handle_form(f"Edit {it['name']}", item_spec(), save, url_for("worker.inventory"), initial=dict(it))


@bp.route("/inventory/move", methods=["GET", "POST"])
@W
def stock_move():
    c = worker_centre()
    items = opts(q("SELECT id, name || ' (' || quantity || ' ' || unit || ')' name FROM inventory_items WHERE centre_id=? ORDER BY name", (c,)))
    spec = [dict(name="item_id", label="Item", type="select", options=items), dict(name="type", label="Movement", type="select", options=[("received", "Stock received"), ("consumed", "Stock consumed")]),
            dict(name="quantity", label="Quantity", type="number", min=0.01), dict(name="date", label="Date", type="date"), dict(name="note", label="Note", required=False)]

    def save(d):
        with tx() as db:  # balance check + update + ledger entry are one atomic operation
            row = db.execute("SELECT quantity FROM inventory_items WHERE id=? AND centre_id=?", (d["item_id"], c)).fetchone()
            if not row:
                raise ValueError("Unknown item.")
            delta = d["quantity"] if d["type"] == "received" else -d["quantity"]
            if row["quantity"] + delta < 0:
                raise ValueError(f"Not enough stock: only {row['quantity']} available.")
            db.execute("UPDATE inventory_items SET quantity=quantity+? WHERE id=?", (delta, d["item_id"]))
            db.execute("INSERT INTO stock_transactions(item_id,type,quantity,note,date,user_id) VALUES(?,?,?,?,?,?)", (d["item_id"], d["type"], d["quantity"], d["note"], d["date"], core.current_user()["id"]))
        audit("stock_" + d["type"], f"{d['item_id']}:{d['quantity']}")
        return "Stock updated. Remaining stock recalculated."
    return handle_form("Record stock in / out", spec, save, url_for("worker.inventory"), initial={"date": today(), "type": "received"})


@bp.route("/inventory/transactions")
@W
def transactions():
    rows, page, pages = paged("SELECT t.date, i.name item, t.type, t.quantity, i.unit, t.note FROM stock_transactions t JOIN inventory_items i ON i.id=t.item_id WHERE i.centre_id=? ORDER BY t.id DESC", (worker_centre(),))
    return list_page("Stock transactions", [("date", "Date"), ("item", "Item"), ("type", "Type"), ("quantity", "Qty"), ("unit", "Unit"), ("note", "Note")], rows, pages, page)


@bp.route("/stock-requests")
@W
def stock_requests():
    rows, page, pages = paged("SELECT created_at, item_name, quantity, reason, status FROM stock_requests WHERE centre_id=? ORDER BY id DESC", (worker_centre(),))
    return list_page("My stock requests", [("created_at", "Requested"), ("item_name", "Item"), ("quantity", "Quantity"), ("reason", "Reason"), ("status", "Status")], rows, pages, page,
                     buttons=[dict(label="+ New request", url=url_for("worker.stock_request_new"))])


@bp.route("/stock-requests/new", methods=["GET", "POST"])
@W
def stock_request_new():
    c = worker_centre()
    spec = [dict(name="item_name", label="Item needed"), dict(name="quantity", label="Quantity", type="number", min=0.01), dict(name="reason", label="Reason", type="textarea")]

    def save(d):
        ex("INSERT INTO stock_requests(centre_id,item_name,quantity,reason,requested_by) VALUES(?,?,?,?,?)", (c, d["item_name"], d["quantity"], d["reason"], core.current_user()["id"]))
        notify_many(admin_ids(), "New stock request", f"{d['item_name']} x {d['quantity']} requested.")
        audit("stock_request", d["item_name"])
        return "Request sent to the administrator."
    return handle_form("Request stock", spec, save, url_for("worker.stock_requests"))

# ---------------------------------------------------------------- communication
@bp.route("/announcements")
@W
def announcements():
    rows, page, pages = paged("SELECT created_at, title, body, audience FROM announcements WHERE centre_id=? OR centre_id IS NULL ORDER BY id DESC", (worker_centre(),))
    return list_page("Announcements", [("created_at", "Date"), ("title", "Title"), ("body", "Message"), ("audience", "Audience")], rows, pages, page,
                     buttons=[dict(label="+ Message parents", url=url_for("worker.announcement_new"))])


@bp.route("/announcements/new", methods=["GET", "POST"])
@W
def announcement_new():
    c = worker_centre()
    spec = [dict(name="title", label="Title"), dict(name="body", label="Message (menus, activity updates, holidays, reminders)", type="textarea")]

    def save(d):
        ex("INSERT INTO announcements(title,body,centre_id,audience,created_by) VALUES(?,?,?,'parents',?)", (d["title"], d["body"], c, core.current_user()["id"]))
        notify_many(audience_ids(c, "parents"), d["title"], d["body"])
        audit("announcement", d["title"])
        return "Message sent to parents of your centre."
    return handle_form("Message parents", spec, save, url_for("worker.announcements"))


@bp.route("/queries")
@W
def queries():
    rows, page, pages = paged("""SELECT pq.id, pq.created_at, pq.type, c.name child, u.full_name parent, pq.subject, pq.message, pq.status, pq.response
        FROM parent_queries pq JOIN parents p ON p.id=pq.parent_id JOIN users u ON u.id=p.user_id LEFT JOIN children c ON c.id=pq.child_id
        WHERE pq.centre_id=? ORDER BY (pq.status='open') DESC, pq.id DESC""", (worker_centre(),))
    cols = [("created_at", "Date"), ("type", "Type"), ("child", "Child"), ("parent", "Parent"), ("subject", "Subject"), ("message", "Message"), ("status", "Status"), ("response", "Response")]
    return list_page("Parent queries & requests", cols, rows, pages, page, actions=[dict(label="Respond", url="/worker/queries/{id}/respond", cls="success")])


@bp.route("/queries/<int:qid>/respond", methods=["GET", "POST"])
@W
def query_respond(qid):
    pq = q("""SELECT pq.*, p.user_id parent_user FROM parent_queries pq JOIN parents p ON p.id=pq.parent_id WHERE pq.id=? AND pq.centre_id=?""", (qid, worker_centre()), one=True) or abort(404)
    spec = [dict(name="response", label=f"Reply to: {pq['subject']}", type="textarea")]

    def save(d):
        ex("UPDATE parent_queries SET response=?, status='answered', responded_by=? WHERE id=?", (d["response"], core.current_user()["id"], qid))
        notify(pq["parent_user"], "Your request has a reply", pq["subject"])
        audit("query_respond", str(qid))
        return "Reply sent."
    return handle_form("Respond to parent", spec, save, url_for("worker.queries"), initial={"response": pq["response"] or ""}, note=f"Message: {pq['message']}")


@bp.route("/events")
@W
def events():
    rows, page, pages = paged("SELECT event_date,title,type,description FROM events WHERE centre_id=? OR centre_id IS NULL ORDER BY event_date DESC", (worker_centre(),))
    return list_page("Meetings & events", [("event_date", "Date"), ("title", "Title"), ("type", "Type"), ("description", "Details")], rows, pages, page,
                     buttons=[dict(label="+ Schedule meeting", url=url_for("worker.event_new"))])


@bp.route("/events/new", methods=["GET", "POST"])
@W
def event_new():
    c = worker_centre()
    spec = [dict(name="title", label="Title"), dict(name="event_date", label="Date", type="date"),
            dict(name="type", label="Type", type="select", options=[("meeting", "Parent meeting"), ("event", "Centre event")]), dict(name="description", label="Details", type="textarea", required=False)]

    def save(d):
        ex("INSERT INTO events(title,description,event_date,centre_id,type,created_by) VALUES(?,?,?,?,?,?)", (d["title"], d["description"], d["event_date"], c, d["type"], core.current_user()["id"]))
        notify_many(audience_ids(c, "parents"), f"{d['title']} on {d['event_date']}", d["description"] or "")
        audit("event_create", d["title"])
        return "Scheduled and parents notified."
    return handle_form("Schedule meeting / event", spec, save, url_for("worker.events"), initial={"event_date": today(), "type": "meeting"})
