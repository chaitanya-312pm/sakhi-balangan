"""Shared helpers: DB access, auth decorators, validation, ownership checks, services."""
import re
import os
import uuid
import sqlite3
import functools
from contextlib import contextmanager
from datetime import datetime, date, timedelta

from flask import (g, session, current_app, abort, redirect, url_for, request,
                   flash, render_template)
from werkzeug.security import generate_password_hash

ROLE_HOME = {"admin": "admin.dashboard", "worker": "worker.dashboard",
             "parent": "parent.home", "community": "community.dashboard"}

NAV = {
    "admin": [("admin.dashboard", "Overview", "speedometer2"), ("admin.centres", "Centres", "building"),
              ("admin.users", "Users", "people"), ("admin.children", "Children", "emoji-smile"),
              ("admin.inventory", "Inventory", "box-seam"), ("admin.requests", "Stock Requests", "clipboard-check"),
              ("admin.announcements", "Announcements", "megaphone"), ("admin.events", "Events", "calendar-event"),
              ("admin.volunteers", "Volunteers", "hand-thumbs-up"), ("admin.donations", "Donations", "gift"),
              ("admin.proposals", "Proposals", "briefcase"), ("reports.index", "Reports", "file-earmark-bar-graph"),
              ("admin.settings", "Settings", "gear"), ("admin.audit_logs", "Audit Logs", "journal-text")],
    "worker": [("worker.dashboard", "Home", "house"), ("worker.children", "Children", "emoji-smile"),
               ("worker.attendance", "Attendance", "check2-square"), ("worker.menus", "Food Menus", "egg-fried"),
               ("worker.distribution", "Food Distribution", "basket"), ("worker.growth", "Growth", "graph-up"),
               ("worker.activities", "Learning", "palette"), ("worker.inventory", "Inventory", "box-seam"),
               ("worker.stock_requests", "Stock Requests", "clipboard-check"),
               ("worker.announcements", "Announcements", "megaphone"), ("worker.queries", "Parent Queries", "chat-dots"),
               ("worker.events", "Meetings & Events", "calendar-event"), ("reports.index", "Reports", "file-earmark-bar-graph")],
    "parent": [("parent.home", "My Children", "emoji-smile"), ("parent.queries", "My Requests", "chat-dots"),
               ("parent.query_new", "New Request", "pencil-square"), ("auth.notifications", "Notifications", "bell")],
    "community": [("community.dashboard", "Home", "house"), ("community.volunteer", "Volunteer", "hand-thumbs-up"),
                  ("community.events", "Events & Initiatives", "calendar-event"),
                  ("community.donation_new", "Donate", "gift"), ("community.donations", "My Donations", "receipt"),
                  ("community.history", "Participation", "clock-history"),
                  ("community.proposal_new", "Partnership Proposal", "briefcase")],
}
DASH_BLUEPRINTS = {"admin", "worker", "parent", "community", "reports"}

# ---------------------------------------------------------------- database
def get_db():
    if "db" not in g:
        g.db = sqlite3.connect(current_app.config["DATABASE"])
        g.db.row_factory = sqlite3.Row
        g.db.execute("PRAGMA foreign_keys=ON")
    return g.db


def close_db(e=None):
    d = g.pop("db", None)
    if d is not None:
        d.close()


def q(sql, args=(), one=False):
    rows = get_db().execute(sql, args).fetchall()
    return (rows[0] if rows else None) if one else rows


def scalar(sql, args=()):
    r = get_db().execute(sql, args).fetchone()
    return (r[0] if r and r[0] is not None else 0)


def ex(sql, args=()):
    db = get_db()
    cur = db.execute(sql, args)
    db.commit()
    return cur.lastrowid


@contextmanager
def tx():
    """Transaction: commit on success, roll back on any error."""
    db = get_db()
    try:
        yield db
        db.commit()
    except Exception:
        db.rollback()
        raise


def audit(action, detail=""):
    ex("INSERT INTO audit_logs(user_id,action,detail) VALUES(?,?,?)", (session.get("uid"), action, detail[:300]))


def notify(user_id, title, body=""):
    ex("INSERT INTO notifications(user_id,title,body) VALUES(?,?,?)", (user_id, title, body))


def notify_many(user_ids, title, body=""):
    with tx() as db:
        db.executemany("INSERT INTO notifications(user_id,title,body) VALUES(?,?,?)",
                       [(u, title, body) for u in set(user_ids)])


def audience_ids(centre_id=None, audience="everyone"):
    """User ids of workers / parents that an announcement should reach."""
    ids = []
    if audience in ("everyone", "workers"):
        sql = "SELECT user_id FROM workers" + (" WHERE centre_id=?" if centre_id else "")
        ids += [r[0] for r in q(sql, (centre_id,) if centre_id else ())]
    if audience in ("everyone", "parents"):
        sql = ("SELECT DISTINCT p.user_id FROM parents p JOIN parent_child_relationships r ON r.parent_id=p.id "
               "JOIN children c ON c.id=r.child_id WHERE r.verified=1" + (" AND c.centre_id=?" if centre_id else ""))
        ids += [r[0] for r in q(sql, (centre_id,) if centre_id else ())]
    return ids


def admin_ids():
    return [r[0] for r in q("SELECT u.id FROM users u JOIN roles r ON r.id=u.role_id WHERE r.name='admin' AND u.status='active'")]

# ---------------------------------------------------------------- auth
def current_user():
    if "_user" not in g:
        g._user = None
        uid = session.get("uid")
        if uid:
            g._user = q("SELECT u.*, r.name role FROM users u JOIN roles r ON r.id=u.role_id WHERE u.id=?", (uid,), one=True)
    return g._user


def login_required(*roles):
    def deco(f):
        @functools.wraps(f)
        def wrapper(*a, **k):
            u = current_user()
            if not u or u["status"] != "active":
                session.clear()
                return redirect(url_for("auth.login", next=request.path))
            if roles and u["role"] not in roles:
                abort(403)
            if u["must_change"] and request.endpoint not in ("auth.change_password", "auth.logout"):
                flash("Please set a new password to continue.", "warning")
                return redirect(url_for("auth.change_password"))
            return f(*a, **k)
        return wrapper
    return deco


def safe_next(url):
    return url if url and url.startswith("/") and not url.startswith("//") else None

# ---------------------------------------------------------------- ownership / scoping (the privacy core)
def own_child(cid):
    """Return the child ONLY if verified-linked to the logged-in parent (from server session). Else 404."""
    p = q("SELECT id FROM parents WHERE user_id=?", (session.get("uid"),), one=True)
    if not p:
        abort(403)
    c = q("""SELECT c.*, ce.name centre_name, ce.address centre_address, ce.contact centre_contact
             FROM children c JOIN parent_child_relationships r ON r.child_id=c.id
             JOIN anganwadi_centres ce ON ce.id=c.centre_id
             WHERE c.id=? AND r.parent_id=? AND r.verified=1""", (cid, p["id"]), one=True)
    if not c:
        abort(404)
    return c


def own_children():
    return q("""SELECT c.id, c.name, c.centre_id FROM children c JOIN parent_child_relationships r ON r.child_id=c.id
                JOIN parents p ON p.id=r.parent_id WHERE p.user_id=? AND r.verified=1 ORDER BY c.name""", (session.get("uid"),))


def worker_centre():
    w = q("SELECT centre_id FROM workers WHERE user_id=?", (session.get("uid"),), one=True)
    if not w or not w["centre_id"]:
        abort(403, "No Anganwadi centre is assigned to your account. Please contact the administrator.")
    return w["centre_id"]


def worker_child(cid):
    c = q("SELECT * FROM children WHERE id=? AND centre_id=?", (cid, worker_centre()), one=True)
    if not c:
        abort(404)
    return c

# ---------------------------------------------------------------- validation & rendering
_EMAIL = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
_TEL = re.compile(r"^[0-9+\- ]{7,15}$")


def validate(spec, form):
    data, errs = {}, []
    for f in spec:
        n, lab, t = f["name"], f["label"], f.get("type", "text")
        if t == "file":
            continue
        v = (form.get(n) or "").strip()
        if not v:
            if f.get("required", True):
                errs.append(f"{lab} is required.")
            data[n] = None
            continue
        if len(v) > (2000 if t == "textarea" else 200):
            errs.append(f"{lab} is too long.")
        elif t == "date":
            try:
                datetime.strptime(v, "%Y-%m-%d")
            except ValueError:
                errs.append(f"{lab} must be a valid date.")
        elif t in ("number", "int"):
            try:
                x = float(v) if t == "number" else int(v)
                if "min" in f and x < f["min"] or "max" in f and x > f["max"]:
                    errs.append(f"{lab} must be between {f.get('min', '-')} and {f.get('max', '-')}.")
                v = x
            except ValueError:
                errs.append(f"{lab} must be a number.")
        elif t == "select":
            if v not in [str(o[0]) for o in f["options"]]:
                errs.append(f"Invalid choice for {lab}.")
        elif t == "email" and not _EMAIL.match(v):
            errs.append("Enter a valid email address.")
        elif t == "tel" and not _TEL.match(v):
            errs.append(f"{lab} must be a valid phone number.")
        elif t == "password" and not (len(v) >= 8 and re.search(r"[A-Za-z]", v) and re.search(r"\d", v)):
            errs.append("Password must be at least 8 characters with letters and digits.")
        data[n] = v
    return data, errs


def form_page(title, spec, data=None, errors=None, submit="Save", back=None, **kw):
    return render_template("form.html", title=title, spec=spec, data=data or {}, errors=errors or [],
                           submit=submit, back=back, **kw)


def list_page(title, cols, rows, pages=1, page=1, **kw):
    return render_template("list.html", title=title, cols=cols, rows=[dict(r) for r in rows],
                           pages=pages, page=page, **kw)


def handle_form(title, spec, save, done, initial=None, check=None, **kw):
    """GET: show form. POST: validate -> check -> save(data) -> flash -> redirect."""
    if request.method == "POST":
        d, e = validate(spec, request.form)
        if not e and check:
            e = check(d) or []
        if not e:
            try:
                flash(save(d) or "Saved.", "success")
                return redirect(done)
            except sqlite3.IntegrityError:
                e = ["That record already exists or refers to invalid data."]
            except ValueError as x:
                e = [str(x)]
        return form_page(title, spec, request.form, e, back=done, **kw)
    return form_page(title, spec, initial or {}, back=done, **kw)


def paged(sql, args=(), per=10):
    try:
        page = max(1, int(request.args.get("page", 1)))
    except ValueError:
        page = 1
    total = scalar(f"SELECT COUNT(*) FROM ({sql})", args)
    pages = max(1, -(-total // per))
    page = min(page, pages)
    return q(sql + " LIMIT ? OFFSET ?", tuple(args) + (per, (page - 1) * per)), page, pages


def opts(rows, k="id", v="name"):
    return [(r[k], r[v]) for r in rows]


def centre_opts():
    return opts(q("SELECT id,name FROM anganwadi_centres WHERE status='active' ORDER BY name"))


def save_upload(file):
    """Validate extension + magic bytes; store with random name outside /static."""
    if not file or not file.filename:
        return None
    ext = file.filename.rsplit(".", 1)[-1].lower() if "." in file.filename else ""
    if ext not in current_app.config["ALLOWED_EXT"]:
        raise ValueError("Only PDF, PNG and JPG files are allowed.")
    head = file.read(8)
    file.seek(0)
    magic = {"pdf": head.startswith(b"%PDF"), "png": head.startswith(b"\x89PNG"),
             "jpg": head.startswith(b"\xff\xd8"), "jpeg": head.startswith(b"\xff\xd8")}
    if not magic[ext]:
        raise ValueError("File content does not match its extension.")
    name = f"{uuid.uuid4().hex}.{ext}"
    file.save(os.path.join(current_app.config["UPLOAD_FOLDER"], name))
    return name

# ---------------------------------------------------------------- domain services
def age_months(dob, on=None):
    d = datetime.strptime(dob, "%Y-%m-%d").date()
    on = on or date.today()
    if isinstance(on, str):
        on = datetime.strptime(on, "%Y-%m-%d").date()
    return (on.year - d.year) * 12 + on.month - d.month - (1 if on.day < d.day else 0)


def age_text(dob):
    m = age_months(dob)
    return f"{m // 12} yr {m % 12} mo" if m >= 12 else f"{m} mo"


# Approximate WHO weight-for-age -2 SD reference points (kg) by age in months.
# Screening indicator ONLY - not a diagnosis. Verify against official WHO / ICDS growth charts.
_REF = {"Male": {12: 7.7, 24: 9.7, 36: 11.3, 48: 12.7, 60: 14.1, 72: 15.9},
        "Female": {12: 7.0, 24: 9.0, 36: 10.8, 48: 12.3, 60: 13.7, 72: 15.3}}


def growth_flag(dob, gender, mdate, weight, prev):
    msgs, m = [], age_months(dob, mdate)
    t = _REF.get(gender, _REF["Female"])
    if 12 <= m <= 72:
        lo = max(k for k in t if k <= m)
        hi = min(k for k in t if k >= m)
        thr = t[lo] if lo == hi else t[lo] + (t[hi] - t[lo]) * (m - lo) / (hi - lo)
        if weight < thr:
            msgs.append("Weight below reference range for age - follow up")
    if prev is not None and weight < prev:
        msgs.append("Weight lower than previous - follow up")
    return "; ".join(msgs)


GROWTH_SQL = """SELECT * FROM (SELECT gr.id, gr.child_id, gr.date, gr.height_cm, gr.weight_kg, gr.remarks,
  c.name child, c.dob, c.gender, c.centre_id,
  LAG(gr.weight_kg) OVER (PARTITION BY gr.child_id ORDER BY gr.date) prev_w
  FROM growth_records gr JOIN children c ON c.id=gr.child_id) WHERE {where} ORDER BY date DESC"""


def add_flags(rows):
    out = []
    for r in rows:
        r = dict(r)
        r["change"] = round(r["weight_kg"] - r["prev_w"], 2) if r["prev_w"] is not None else None
        r["flag"] = growth_flag(r["dob"], r["gender"], r["date"], r["weight_kg"], r["prev_w"])
        out.append(r)
    return out


def overdue_growth(centre_id, days=30):
    cutoff = (date.today() - timedelta(days=days)).isoformat()
    return q("""SELECT c.id, c.name, (SELECT MAX(date) FROM growth_records g WHERE g.child_id=c.id) last
                FROM children c WHERE c.centre_id=? AND c.status='active'
                AND COALESCE((SELECT MAX(date) FROM growth_records g WHERE g.child_id=c.id),'0000')<? ORDER BY c.name""",
             (centre_id, cutoff))


def child_context(c):
    cid = c["id"]
    since = (date.today() - timedelta(days=30)).isoformat()
    cnt = {r["status"]: r["n"] for r in q("SELECT status, COUNT(*) n FROM attendance WHERE child_id=? AND date>=? GROUP BY status", (cid, since))}
    pres, absn = cnt.get("present", 0), cnt.get("absent", 0)
    growth = add_flags(q(GROWTH_SQL.format(where="child_id=?"), (cid,)))
    return dict(child=c, age=age_text(c["dob"]), present=pres, absent=absn,
                pct=round(100 * pres / (pres + absn), 1) if pres + absn else None,
                recent=q("SELECT date,status FROM attendance WHERE child_id=? ORDER BY date DESC LIMIT 14", (cid,)),
                growth=growth, g_labels=[r["date"] for r in reversed(growth)],
                g_weight=[r["weight_kg"] for r in reversed(growth)], g_height=[r["height_cm"] for r in reversed(growth)])


def create_user(db, role, username, password, full_name, email=None, phone=None, centre_id=None, must_change=0):
    if db.execute("SELECT 1 FROM users WHERE username=?", (username,)).fetchone():
        raise ValueError("Username is already taken.")
    rid = db.execute("SELECT id FROM roles WHERE name=?", (role,)).fetchone()[0]
    uid = db.execute("INSERT INTO users(username,email,phone,password_hash,full_name,role_id,status,must_change) VALUES(?,?,?,?,?,?, 'active',?)",
                     (username, email, phone, generate_password_hash(password), full_name, rid, must_change)).lastrowid
    if role == "worker":
        db.execute("INSERT INTO workers(user_id,centre_id) VALUES(?,?)", (uid, centre_id))
    elif role == "parent":
        db.execute("INSERT INTO parents(user_id) VALUES(?)", (uid,))
    return uid


def link_guardian(db, child_id, centre_id, username, password, name, phone, relation="Parent"):
    """Link (or create) a parent account to a child; relationship is verified because staff created it."""
    row = db.execute("SELECT u.id, r.name role FROM users u JOIN roles r ON r.id=u.role_id WHERE u.username=?", (username,)).fetchone()
    if row:
        if row["role"] != "parent":
            raise ValueError("That username belongs to a non-parent account.")
        other = db.execute("""SELECT 1 FROM parents p JOIN parent_child_relationships r ON r.parent_id=p.id
                              JOIN children c ON c.id=r.child_id WHERE p.user_id=? AND c.centre_id!=?""", (row["id"], centre_id)).fetchone()
        if other and current_user()["role"] == "worker":
            raise ValueError("That parent is linked to a child at another centre. Ask the administrator to link them.")
        uid = row["id"]
    else:
        if not password:
            raise ValueError("Set a password for the new parent account.")
        uid = create_user(db, "parent", username, password, name, phone=phone, must_change=1)
    pid = db.execute("SELECT id FROM parents WHERE user_id=?", (uid,)).fetchone()[0]
    db.execute("INSERT OR IGNORE INTO parent_child_relationships(parent_id,child_id,relation,verified,verified_by) VALUES(?,?,?,1,?)",
               (pid, child_id, relation, session.get("uid")))


def add_child(d, centre_id):
    with tx() as db:
        cid = db.execute("""INSERT INTO children(child_code,name,dob,gender,address,centre_id,guardian_name,guardian_contact,
                            emergency_contact,enrollment_date,status) VALUES(?,?,?,?,?,?,?,?,?,?, 'active')""",
                         (uuid.uuid4().hex[:10], d["name"], d["dob"], d["gender"], d["address"], centre_id, d["guardian_name"],
                          d["guardian_contact"], d["emergency_contact"], d["enrollment_date"])).lastrowid
        db.execute("UPDATE children SET child_code=? WHERE id=?", (f"AW{centre_id}-{cid:04d}", cid))
        db.execute("INSERT INTO enrollments(child_id,centre_id,start_date,status) VALUES(?,?,?, 'active')", (cid, centre_id, d["enrollment_date"]))
        if d.get("guardian_username"):
            link_guardian(db, cid, centre_id, d["guardian_username"], d.get("guardian_password"), d["guardian_name"], d["guardian_contact"])
    return cid
