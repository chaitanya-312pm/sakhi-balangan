import secrets
from datetime import date, timedelta
from flask import Blueprint, request, redirect, url_for, flash, abort, render_template
from werkzeug.security import generate_password_hash
import core
from core import (q, ex, scalar, login_required, audit, notify, notify_many, audience_ids, validate, handle_form,
                  list_page, paged, opts, centre_opts, tx)

bp = Blueprint("admin", __name__, url_prefix="/admin")
G, Y, B = "#2e8b57", "#f4c542", "#7ec8e3"


def like():
    return f"%{request.args.get('q', '').strip()}%"


@bp.route("/")
@login_required("admin")
def dashboard():
    today = date.today().isoformat()
    tot = scalar("SELECT COUNT(*) FROM attendance")
    s = dict(
        centres=scalar("SELECT COUNT(*) FROM anganwadi_centres WHERE status='active'"),
        children=scalar("SELECT COUNT(*) FROM children WHERE status='active'"),
        workers=scalar("SELECT COUNT(*) FROM users u JOIN roles r ON r.id=u.role_id WHERE r.name='worker' AND u.status='active'"),
        parents=scalar("SELECT COUNT(*) FROM users u JOIN roles r ON r.id=u.role_id WHERE r.name='parent' AND u.status='active'"),
        community=scalar("SELECT COUNT(*) FROM users u JOIN roles r ON r.id=u.role_id WHERE r.name='community'"),
        present=scalar("SELECT COUNT(*) FROM attendance WHERE date=? AND status='present'", (today,)),
        marked=scalar("SELECT COUNT(*) FROM attendance WHERE date=?", (today,)),
        pct=round(100 * scalar("SELECT COUNT(*) FROM attendance WHERE status='present'") / tot, 1) if tot else 0,
        served30=scalar("SELECT COALESCE(SUM(children_served),0) FROM food_distribution WHERE date>=?", ((date.today() - timedelta(days=30)).isoformat(),)),
        low=scalar("SELECT COUNT(DISTINCT centre_id) FROM inventory_items WHERE quantity<=min_level"),
        pending=scalar("SELECT COUNT(*) FROM stock_requests WHERE status='pending'"),
        pend_vol=scalar("SELECT COUNT(*) FROM volunteers WHERE status='pending'"),
        pend_don=scalar("SELECT COUNT(*) FROM donations WHERE status='pending'"))
    att = list(reversed(q("SELECT date, SUM(status='present') p, SUM(status='absent') a FROM attendance GROUP BY date ORDER BY date DESC LIMIT 7")))
    enr = q("""SELECT ce.name, COUNT(c.id) n, (SELECT COALESCE(SUM(children_served),0) FROM food_distribution f WHERE f.centre_id=ce.id AND f.date>=?) served
               FROM anganwadi_centres ce LEFT JOIN children c ON c.centre_id=ce.id AND c.status='active' GROUP BY ce.id""",
            ((date.today() - timedelta(days=30)).isoformat(),))
    low = q("""SELECT ce.name centre, i.name item, i.quantity, i.min_level, i.unit FROM inventory_items i
               JOIN anganwadi_centres ce ON ce.id=i.centre_id WHERE i.quantity<=i.min_level ORDER BY ce.name LIMIT 8""")
    recent = q("SELECT a.created_at, COALESCE(u.username,'system') who, a.action FROM audit_logs a LEFT JOIN users u ON u.id=a.user_id ORDER BY a.id DESC LIMIT 8")
    charts = dict(att_labels=[r["date"][5:] for r in att],
                  att_sets=[dict(label="Present", data=[r["p"] for r in att], backgroundColor=G),
                            dict(label="Absent", data=[r["a"] for r in att], backgroundColor=Y)],
                  enr_labels=[r["name"].split(" (")[0] for r in enr], enr_sets=[dict(label="Children", data=[r["n"] for r in enr], backgroundColor=[G, Y, B])],
                  nut_sets=[dict(label="Children served (30 days)", data=[r["served"] for r in enr], backgroundColor=B)])
    return render_template("admin/dashboard.html", s=s, low=low, recent=recent, **charts)

# ---------------------------------------------------------------- centres
CENTRE_SPEC = [dict(name="code", label="Centre ID / code"), dict(name="name", label="Centre name"),
               dict(name="address", label="Address", type="textarea"), dict(name="location", label="Location / ward", required=False),
               dict(name="contact", label="Contact (phone)", type="tel", required=False),
               dict(name="operating_hours", label="Operating hours", required=False),
               dict(name="status", label="Status", type="select", options=[("active", "Active"), ("inactive", "Inactive")])]


@bp.route("/centres")
@login_required("admin")
def centres():
    p = like()
    rows, page, pages = paged("""SELECT ce.id, ce.code, ce.name, ce.location, ce.operating_hours, ce.status,
      (SELECT group_concat(u.full_name, ', ') FROM workers w JOIN users u ON u.id=w.user_id WHERE w.centre_id=ce.id) workers,
      (SELECT COUNT(*) FROM children c WHERE c.centre_id=ce.id AND c.status='active') enrolled,
      (SELECT ROUND(100.0*SUM(a.status='present')/COUNT(*),1) FROM attendance a WHERE a.centre_id=ce.id) att_pct,
      (SELECT COALESCE(SUM(children_served),0) FROM food_distribution f WHERE f.centre_id=ce.id) served,
      (SELECT COUNT(*) FROM inventory_items i WHERE i.centre_id=ce.id AND i.quantity<=i.min_level) low_items
      FROM anganwadi_centres ce WHERE (ce.name LIKE ? OR ce.code LIKE ? OR ce.location LIKE ?) ORDER BY ce.name""", (p, p, p))
    cols = [("code", "ID"), ("name", "Centre"), ("location", "Location"), ("workers", "Workers"), ("operating_hours", "Hours"),
            ("enrolled", "Children"), ("att_pct", "Attendance %"), ("served", "Meals served"), ("low_items", "Low-stock items"), ("status", "Status")]
    acts = [dict(label="Edit", url="/admin/centres/{id}/edit", cls="outline-success"),
            dict(label="Toggle", url="/admin/centres/{id}/toggle", method="post", confirm="Change this centre's active status?", cls="outline-secondary")]
    return list_page("Anganwadi Centres (with performance comparison)", cols, rows, pages, page, search=True, actions=acts,
                     buttons=[dict(label="+ Add centre", url=url_for("admin.centre_new"))])


@bp.route("/centres/new", methods=["GET", "POST"])
@login_required("admin")
def centre_new():
    def save(d):
        i = ex("INSERT INTO anganwadi_centres(code,name,address,location,contact,operating_hours,status) VALUES(?,?,?,?,?,?,?)",
               (d["code"], d["name"], d["address"], d["location"], d["contact"], d["operating_hours"], d["status"]))
        audit("centre_create", str(i))
        return "Centre added."
    return handle_form("Add Anganwadi Centre", CENTRE_SPEC, save, url_for("admin.centres"), initial={"status": "active"})


@bp.route("/centres/<int:cid>/edit", methods=["GET", "POST"])
@login_required("admin")
def centre_edit(cid):
    c = q("SELECT * FROM anganwadi_centres WHERE id=?", (cid,), one=True) or abort(404)

    def save(d):
        ex("UPDATE anganwadi_centres SET code=?,name=?,address=?,location=?,contact=?,operating_hours=?,status=? WHERE id=?",
           (d["code"], d["name"], d["address"], d["location"], d["contact"], d["operating_hours"], d["status"], cid))
        audit("centre_edit", str(cid))
        return "Centre updated."
    return handle_form("Edit Centre", CENTRE_SPEC, save, url_for("admin.centres"), initial=dict(c))


@bp.route("/centres/<int:cid>/toggle", methods=["POST"])
@login_required("admin")
def centre_toggle(cid):
    ex("UPDATE anganwadi_centres SET status=CASE status WHEN 'active' THEN 'inactive' ELSE 'active' END WHERE id=?", (cid,))
    audit("centre_toggle", str(cid))
    flash("Centre status updated.", "success")
    return redirect(url_for("admin.centres"))

# ---------------------------------------------------------------- users
ROLES = [("worker", "Anganwadi Worker"), ("parent", "Parent / Guardian"), ("community", "Community Member"), ("admin", "Administrator")]


@bp.route("/users")
@login_required("admin")
def users():
    p = like()
    where, args = "(u.username LIKE ? OR u.full_name LIKE ? OR u.email LIKE ?)", [p, p, p]
    for k, col in (("role", "r.name"), ("status", "u.status")):
        if request.args.get(k):
            where += f" AND {col}=?"
            args.append(request.args[k])
    rows, page, pages = paged(f"""SELECT u.id,u.username,u.full_name,u.phone,r.name role,u.status,ce.name centre FROM users u JOIN roles r ON r.id=u.role_id
        LEFT JOIN workers w ON w.user_id=u.id LEFT JOIN anganwadi_centres ce ON ce.id=w.centre_id WHERE {where} ORDER BY u.id""", args)
    cols = [("username", "Username"), ("full_name", "Name"), ("role", "Role"), ("centre", "Centre"), ("phone", "Phone"), ("status", "Status")]
    acts = [dict(label="Edit", url="/admin/users/{id}/edit", cls="outline-success"),
            dict(label="Activity", url="/admin/users/{id}/activity", cls="outline-info"),
            dict(label="Reset password", url="/admin/users/{id}/reset", method="post", confirm="Generate a new temporary password?", cls="outline-warning"),
            dict(label="Activate/Deactivate", url="/admin/users/{id}/toggle", method="post", confirm="Change this account's status?", cls="outline-secondary")]
    filters = [dict(name="role", label="Role", type="select", options=ROLES),
               dict(name="status", label="Status", type="select", options=[("active", "Active"), ("inactive", "Inactive")])]
    return list_page("Users", cols, rows, pages, page, search=True, actions=acts, filters=filters,
                     buttons=[dict(label="+ Create user", url=url_for("admin.user_new"))])


@bp.route("/users/new", methods=["GET", "POST"])
@login_required("admin")
def user_new():
    spec = [dict(name="role", label="Role", type="select", options=ROLES), dict(name="full_name", label="Full name"),
            dict(name="username", label="Username"), dict(name="email", label="Email", type="email", required=False),
            dict(name="phone", label="Phone", type="tel", required=False),
            dict(name="password", label="Temporary password", type="password"),
            dict(name="centre_id", label="Centre (required for workers)", type="select", options=centre_opts(), required=False)]

    def check(d):
        if d["role"] == "worker" and not d["centre_id"]:
            return ["Please assign a centre to the worker."]

    def save(d):
        with tx() as db:
            uid = core.create_user(db, d["role"], d["username"], d["password"], d["full_name"], d["email"], d["phone"],
                                   int(d["centre_id"]) if d["centre_id"] else None, must_change=1)
        audit("user_create", f"{uid}:{d['role']}")
        return f"{d['role'].title()} account created. Share the temporary password securely."
    return handle_form("Create user", spec, save, url_for("admin.users"), check=check)


@bp.route("/users/<int:uid>/edit", methods=["GET", "POST"])
@login_required("admin")
def user_edit(uid):
    u = q("SELECT u.*, r.name role, w.centre_id FROM users u JOIN roles r ON r.id=u.role_id LEFT JOIN workers w ON w.user_id=u.id WHERE u.id=?", (uid,), one=True) or abort(404)
    spec = [dict(name="full_name", label="Full name"), dict(name="email", label="Email", type="email", required=False),
            dict(name="phone", label="Phone", type="tel", required=False),
            dict(name="status", label="Status", type="select", options=[("active", "Active"), ("inactive", "Inactive"), ("pending", "Pending")])]
    if u["role"] == "worker":
        spec.append(dict(name="centre_id", label="Assigned centre", type="select", options=centre_opts()))

    def save(d):
        with tx() as db:
            db.execute("UPDATE users SET full_name=?,email=?,phone=?,status=? WHERE id=?", (d["full_name"], d["email"], d["phone"], d["status"], uid))
            if u["role"] == "worker":
                db.execute("UPDATE workers SET centre_id=? WHERE user_id=?", (d["centre_id"], uid))
        audit("user_edit", str(uid))
        return "User updated."
    return handle_form(f"Edit user: {u['username']}", spec, save, url_for("admin.users"), initial=dict(u))


@bp.route("/users/<int:uid>/reset", methods=["POST"])
@login_required("admin")
def user_reset(uid):
    u = q("SELECT username FROM users WHERE id=?", (uid,), one=True) or abort(404)
    tmp = secrets.token_urlsafe(8) + "a1"
    ex("UPDATE users SET password_hash=?, must_change=1 WHERE id=?", (generate_password_hash(tmp), uid))
    audit("password_reset", str(uid))
    flash(f"Temporary password for {u['username']}: {tmp}  (shown once; user must change it at next login)", "warning")
    return redirect(url_for("admin.users"))


@bp.route("/users/<int:uid>/toggle", methods=["POST"])
@login_required("admin")
def user_toggle(uid):
    if uid == core.current_user()["id"]:
        flash("You cannot deactivate your own account.", "danger")
    else:
        ex("UPDATE users SET status=CASE status WHEN 'active' THEN 'inactive' ELSE 'active' END WHERE id=?", (uid,))
        audit("user_toggle", str(uid))
        flash("Account status updated.", "success")
    return redirect(url_for("admin.users"))


@bp.route("/users/<int:uid>/activity")
@login_required("admin")
def user_activity(uid):
    rows, page, pages = paged("SELECT created_at, action, detail FROM audit_logs WHERE user_id=? ORDER BY id DESC", (uid,))
    return list_page("User activity", [("created_at", "Time"), ("action", "Action"), ("detail", "Detail")], rows, pages, page)

# ---------------------------------------------------------------- children
@bp.route("/children")
@login_required("admin")
def children():
    p = like()
    where, args = "(c.name LIKE ? OR c.child_code LIKE ?)", [p, p]
    for k, col in (("centre", "c.centre_id"), ("status", "c.status")):
        if request.args.get(k):
            where += f" AND {col}=?"
            args.append(request.args[k])
    rows, page, pages = paged(f"SELECT c.id,c.child_code,c.name,c.gender,c.dob,ce.name centre,c.status,c.enrollment_date FROM children c JOIN anganwadi_centres ce ON ce.id=c.centre_id WHERE {where} ORDER BY c.name", args)
    cols = [("child_code", "Child ID"), ("name", "Name"), ("gender", "Gender"), ("dob", "DOB"), ("centre", "Centre"), ("enrollment_date", "Enrolled"), ("status", "Status")]
    filters = [dict(name="centre", label="Centre", type="select", options=centre_opts()),
               dict(name="status", label="Status", type="select", options=[(s, s.title()) for s in ("active", "inactive", "graduated", "transferred")])]
    return list_page("Children (all centres)", cols, rows, pages, page, search=True, filters=filters,
                     actions=[dict(label="View", url="/admin/children/{id}", cls="outline-success")])


@bp.route("/children/<int:cid>")
@login_required("admin")
def child_view(cid):
    c = q("SELECT c.*, ce.name centre_name FROM children c JOIN anganwadi_centres ce ON ce.id=c.centre_id WHERE c.id=?", (cid,), one=True) or abort(404)
    ctx = core.child_context(c)
    guardians = q("""SELECT r.id rid, u.full_name, u.username, u.phone, r.relation, r.verified FROM parent_child_relationships r
                     JOIN parents p ON p.id=r.parent_id JOIN users u ON u.id=p.user_id WHERE r.child_id=?""", (cid,))
    parents = q("SELECT p.id, u.full_name || ' (' || u.username || ')' name FROM parents p JOIN users u ON u.id=p.user_id ORDER BY u.full_name")
    enrol = q("SELECT e.start_date, e.end_date, ce.name centre, e.status FROM enrollments e JOIN anganwadi_centres ce ON ce.id=e.centre_id WHERE e.child_id=? ORDER BY e.id", (cid,))
    return render_template("child_detail.html", **ctx, guardians=guardians, enrol=enrol, admin_tools=True,
                           centres=centre_opts(), parents=opts(parents), action_url=url_for("admin.child_action", cid=cid))


@bp.route("/children/<int:cid>/action", methods=["POST"])
@login_required("admin")
def child_action(cid):
    c = q("SELECT * FROM children WHERE id=?", (cid,), one=True) or abort(404)
    act, f = request.form.get("action"), request.form
    if act == "status" and f.get("status") in ("active", "inactive", "graduated", "transferred"):
        ex("UPDATE children SET status=? WHERE id=?", (f["status"], cid))
        flash("Enrollment status updated.", "success")
    elif act == "transfer" and f.get("centre_id", "").isdigit() and q("SELECT 1 FROM anganwadi_centres WHERE id=?", (f["centre_id"],)):
        with tx() as db:
            db.execute("UPDATE enrollments SET end_date=?, status='ended' WHERE child_id=? AND end_date IS NULL", (date.today().isoformat(), cid))
            db.execute("UPDATE children SET centre_id=? WHERE id=?", (f["centre_id"], cid))
            db.execute("INSERT INTO enrollments(child_id,centre_id,start_date,status) VALUES(?,?,?, 'active')", (cid, f["centre_id"], date.today().isoformat()))
        flash("Child transferred to the new centre.", "success")
    elif act == "link" and f.get("parent_id", "").isdigit() and q("SELECT 1 FROM parents WHERE id=?", (f["parent_id"],)):
        ex("INSERT OR IGNORE INTO parent_child_relationships(parent_id,child_id,relation,verified,verified_by) VALUES(?,?,?,1,?)",
           (f["parent_id"], cid, (f.get("relation") or "Parent")[:30], core.current_user()["id"]))
        flash("Guardian linked and verified.", "success")
    elif act == "unlink" and f.get("rid", "").isdigit():
        ex("DELETE FROM parent_child_relationships WHERE id=? AND child_id=?", (f["rid"], cid))
        flash("Guardian link removed.", "success")
    else:
        flash("Invalid action.", "danger")
    audit("child_" + str(act), str(cid))
    return redirect(url_for("admin.child_view", cid=cid))

# ---------------------------------------------------------------- inventory & requests
@bp.route("/inventory")
@login_required("admin")
def inventory():
    where, args = "1=1", []
    if request.args.get("centre"):
        where += " AND i.centre_id=?"
        args.append(request.args["centre"])
    if request.args.get("category"):
        where += " AND i.category=?"
        args.append(request.args["category"])
    if request.args.get("low"):
        where += " AND i.quantity<=i.min_level"
    rows, page, pages = paged(f"""SELECT ce.name centre, i.category, i.name, i.unit, i.quantity, i.min_level,
      (SELECT COALESCE(SUM(quantity),0) FROM stock_transactions t WHERE t.item_id=i.id AND t.type='received') received,
      (SELECT COALESCE(SUM(quantity),0) FROM stock_transactions t WHERE t.item_id=i.id AND t.type='consumed') consumed,
      CASE WHEN i.quantity<=i.min_level THEN 'Low' ELSE 'OK' END state
      FROM inventory_items i JOIN anganwadi_centres ce ON ce.id=i.centre_id WHERE {where} ORDER BY ce.name, i.category, i.name""", args)
    cols = [("centre", "Centre"), ("category", "Category"), ("name", "Item"), ("unit", "Unit"), ("quantity", "In stock"), ("min_level", "Minimum"),
            ("received", "Received"), ("consumed", "Consumed"), ("state", "Level")]
    filters = [dict(name="centre", label="Centre", type="select", options=centre_opts()),
               dict(name="category", label="Category", type="select", options=[(c, c) for c in INV_CATS]),
               dict(name="low", label="Low only", type="select", options=[("1", "Low stock only")])]
    return list_page("Inventory (all centres)", cols, rows, pages, page, filters=filters)


INV_CATS = ["Food supplies", "Educational materials", "Hygiene products", "Cleaning materials", "Other essential supplies"]


@bp.route("/requests")
@login_required("admin")
def requests():
    rows, page, pages = paged("""SELECT r.id, ce.name centre, r.item_name, r.quantity, r.reason, u.full_name requested_by, r.created_at, r.status
        FROM stock_requests r JOIN anganwadi_centres ce ON ce.id=r.centre_id LEFT JOIN users u ON u.id=r.requested_by ORDER BY (r.status='pending') DESC, r.id DESC""")
    cols = [("created_at", "Requested"), ("centre", "Centre"), ("item_name", "Item"), ("quantity", "Qty"), ("reason", "Reason"), ("requested_by", "By"), ("status", "Status")]
    acts = [dict(label="Approve", url="/admin/decide/request/{id}/approved", method="post", cls="success", when=lambda r: r["status"] == "pending"),
            dict(label="Reject", url="/admin/decide/request/{id}/rejected", method="post", confirm="Reject this request?", cls="danger", when=lambda r: r["status"] == "pending")]
    return list_page("Stock Requests", cols, rows, pages, page, actions=acts)


@bp.route("/volunteers")
@login_required("admin")
def volunteers():
    rows, page, pages = paged("""SELECT v.id, u.full_name, v.skills, v.availability, v.created_at, v.status,
        (SELECT COUNT(*) FROM event_registrations er WHERE er.user_id=v.user_id) events_joined FROM volunteers v JOIN users u ON u.id=v.user_id ORDER BY (v.status='pending') DESC, v.id DESC""")
    cols = [("full_name", "Volunteer"), ("skills", "Skills"), ("availability", "Availability"), ("events_joined", "Events joined"), ("created_at", "Applied"), ("status", "Status")]
    return list_page("Volunteer Applications", cols, rows, pages, page, actions=decide_actions("volunteer"))


@bp.route("/donations")
@login_required("admin")
def donations():
    rows, page, pages = paged("""SELECT d.id, u.full_name, d.category, d.description, d.quantity, d.created_at, d.status
        FROM donations d JOIN users u ON u.id=d.user_id ORDER BY (d.status='pending') DESC, d.id DESC""")
    cols = [("full_name", "Donor (admin view only)"), ("category", "Category"), ("description", "Description"), ("quantity", "Qty"), ("created_at", "Date"), ("status", "Status")]
    acts = decide_actions("donation") + [dict(label="Mark received", url="/admin/decide/donation/{id}/received", method="post", cls="info", when=lambda r: r["status"] == "approved")]
    return list_page("Donations", cols, rows, pages, page, actions=acts)


@bp.route("/proposals")
@login_required("admin")
def proposals():
    rows, page, pages = paged("""SELECT p.id, u.full_name, p.organisation, p.title, p.details, p.created_at, p.status
        FROM proposals p JOIN users u ON u.id=p.user_id ORDER BY (p.status='pending') DESC, p.id DESC""")
    cols = [("full_name", "From"), ("organisation", "Organisation"), ("title", "Title"), ("details", "Details"), ("created_at", "Date"), ("status", "Status")]
    return list_page("Partnership Proposals", cols, rows, pages, page, actions=decide_actions("proposal"))


def decide_actions(kind):
    return [dict(label="Approve", url=f"/admin/decide/{kind}/{{id}}/approved", method="post", cls="success", when=lambda r: r["status"] == "pending"),
            dict(label="Reject", url=f"/admin/decide/{kind}/{{id}}/rejected", method="post", confirm="Reject this item?", cls="danger", when=lambda r: r["status"] == "pending")]


DECIDE = {"request": ("stock_requests", "requested_by", "Stock request"), "volunteer": ("volunteers", "user_id", "Volunteer application"),
          "donation": ("donations", "user_id", "Donation"), "proposal": ("proposals", "user_id", "Partnership proposal")}


@bp.route("/decide/<kind>/<int:rid>/<action>", methods=["POST"])
@login_required("admin")
def decide(kind, rid, action):
    if kind not in DECIDE or action not in ("approved", "rejected", "received"):
        abort(404)
    table, owner, label = DECIDE[kind]  # table names come from a fixed whitelist, never from user input
    row = q(f"SELECT {owner} owner, status FROM {table} WHERE id=?", (rid,), one=True) or abort(404)
    allowed = {"received": ("approved",)}.get(action, ("pending",))
    if row["status"] not in allowed:
        flash("This item has already been decided.", "warning")
    else:
        if kind == "request":
            ex("UPDATE stock_requests SET status=?, decided_by=? WHERE id=?", (action, core.current_user()["id"], rid))
        else:
            ex(f"UPDATE {table} SET status=? WHERE id=?", (action, rid))
        if row["owner"]:
            notify(row["owner"], f"{label} {action}", f"Your {label.lower()} has been {action}.")
        audit(f"{kind}_{action}", str(rid))
        flash(f"{label} {action}.", "success")
    return redirect(request.referrer or url_for("admin.dashboard"))

# ---------------------------------------------------------------- announcements & events
@bp.route("/announcements")
@login_required("admin")
def announcements():
    rows, page, pages = paged("SELECT a.created_at, a.title, a.body, COALESCE(ce.name,'All centres') scope, a.audience FROM announcements a LEFT JOIN anganwadi_centres ce ON ce.id=a.centre_id ORDER BY a.id DESC")
    return list_page("Announcements", [("created_at", "Date"), ("title", "Title"), ("body", "Message"), ("scope", "Centre"), ("audience", "Audience")], rows, pages, page,
                     buttons=[dict(label="+ New announcement", url=url_for("admin.announcement_new"))])


@bp.route("/announcements/new", methods=["GET", "POST"])
@login_required("admin")
def announcement_new():
    spec = [dict(name="title", label="Title"), dict(name="body", label="Message", type="textarea"),
            dict(name="centre_id", label="Centre (leave blank for all centres)", type="select", options=centre_opts(), required=False),
            dict(name="audience", label="Audience", type="select", options=[("everyone", "Workers and parents"), ("workers", "Workers only"), ("parents", "Parents only")])]

    def save(d):
        cid = int(d["centre_id"]) if d["centre_id"] else None
        ex("INSERT INTO announcements(title,body,centre_id,audience,created_by) VALUES(?,?,?,?,?)", (d["title"], d["body"], cid, d["audience"], core.current_user()["id"]))
        notify_many(audience_ids(cid, d["audience"]), d["title"], d["body"])
        audit("announcement", d["title"])
        return "Announcement published and notifications sent."
    return handle_form("New announcement", spec, save, url_for("admin.announcements"), initial={"audience": "everyone"})


@bp.route("/events")
@login_required("admin")
def events():
    rows, page, pages = paged("SELECT e.event_date, e.title, e.type, COALESCE(ce.name,'All centres') centre, e.description, (SELECT COUNT(*) FROM event_registrations r WHERE r.event_id=e.id) registered FROM events e LEFT JOIN anganwadi_centres ce ON ce.id=e.centre_id ORDER BY e.event_date DESC")
    return list_page("Events & Meetings", [("event_date", "Date"), ("title", "Title"), ("type", "Type"), ("centre", "Centre"), ("description", "Details"), ("registered", "Volunteers registered")], rows, pages, page,
                     buttons=[dict(label="+ Schedule event", url=url_for("admin.event_new"))])


@bp.route("/events/new", methods=["GET", "POST"])
@login_required("admin")
def event_new():
    spec = [dict(name="title", label="Title"), dict(name="event_date", label="Date", type="date"),
            dict(name="type", label="Type", type="select", options=[("meeting", "Parent meeting"), ("event", "Centre event"), ("community", "Community initiative")]),
            dict(name="centre_id", label="Centre (blank = all)", type="select", options=centre_opts(), required=False),
            dict(name="description", label="Details", type="textarea", required=False)]

    def save(d):
        cid = int(d["centre_id"]) if d["centre_id"] else None
        ex("INSERT INTO events(title,description,event_date,centre_id,type,created_by) VALUES(?,?,?,?,?,?)", (d["title"], d["description"], d["event_date"], cid, d["type"], core.current_user()["id"]))
        if d["type"] != "community":
            notify_many(audience_ids(cid, "everyone"), f"{d['title']} on {d['event_date']}", d["description"] or "")
        audit("event_create", d["title"])
        return "Event scheduled."
    return handle_form("Schedule event / meeting", spec, save, url_for("admin.events"), initial={"event_date": date.today().isoformat()})

# ---------------------------------------------------------------- settings / audit / permissions
@bp.route("/settings", methods=["GET", "POST"])
@login_required("admin")
def settings():
    spec = [dict(name="platform_name", label="Platform name"), dict(name="support_email", label="Support email", type="email"),
            dict(name="default_min_stock", label="Default minimum stock level", type="number", min=0)]
    cur = {r["key"]: r["value"] for r in q("SELECT key,value FROM settings")}

    def save(d):
        with tx() as db:
            for k, v in d.items():
                db.execute("INSERT INTO settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value", (k, str(v)))
        audit("settings_update")
        return "Settings saved."
    return handle_form("Platform settings", spec, save, url_for("admin.settings"), initial=cur,
                       note="See also: Users (account management), Permissions matrix and Audit Logs.",
                       links=[("Permissions matrix", url_for("admin.permissions")), ("Audit logs", url_for("admin.audit_logs"))])


@bp.route("/audit")
@login_required("admin")
def audit_logs():
    p = like()
    rows, page, pages = paged("SELECT a.created_at, COALESCE(u.username,'system') user, a.action, a.detail FROM audit_logs a LEFT JOIN users u ON u.id=a.user_id WHERE (a.action LIKE ? OR u.username LIKE ? OR a.detail LIKE ?) ORDER BY a.id DESC", (p, p, p), per=20)
    return list_page("Audit logs", [("created_at", "Time (UTC)"), ("user", "User"), ("action", "Action"), ("detail", "Detail")], rows, pages, page, search=True)


@bp.route("/permissions")
@login_required("admin")
def permissions():
    m = [("Manage centres / users / settings", "Yes", "-", "-", "-"), ("Register children", "View / status", "Own centre", "-", "-"),
         ("Mark attendance", "-", "Own centre", "-", "-"), ("View child records", "All", "Own centre", "Own children only", "-"),
         ("Approve stock / donations / volunteers", "Yes", "-", "-", "-"), ("Submit stock requests", "-", "Yes", "-", "-"),
         ("Submit queries", "-", "Respond", "Yes", "-"), ("Volunteer / donate", "Approve", "-", "-", "Yes")]
    rows = [dict(zip(("perm", "admin", "worker", "parent", "community"), r)) for r in m]
    return list_page("Role permissions (enforced on the server)", [("perm", "Capability"), ("admin", "Administrator"), ("worker", "Worker"), ("parent", "Parent"), ("community", "Community")], rows)
