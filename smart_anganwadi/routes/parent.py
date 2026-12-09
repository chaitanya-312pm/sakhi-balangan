import os
from datetime import date, timedelta, datetime
from flask import Blueprint, request, redirect, url_for, flash, abort, render_template, send_from_directory, current_app, session
import core
from core import (q, ex, scalar, login_required, audit, notify_many, validate, handle_form, list_page, paged, opts,
                  own_child, own_children, GROWTH_SQL, add_flags)

bp = Blueprint("parent", __name__, url_prefix="/parent")
P = login_required("parent")
today = lambda: date.today().isoformat()

# PRIVACY RULES: the parent id always comes from the server-side session. Every child route re-verifies ownership
# through own_child() (verified parent_child_relationships row) and answers 404 otherwise, so IDs in URLs are never trusted.


def pr(template, child, **kw):
    return render_template(template, child=child, switch=own_children(), **kw)


@bp.route("/")
@P
def home():
    kids = own_children()
    if len(kids) == 1:
        return redirect(url_for("parent.child", cid=kids[0]["id"]))
    return render_template("parent/home.html", kids=kids)


@bp.route("/child/<int:cid>")
@P
def child(cid):
    c = own_child(cid)
    ctx = core.child_context(c)
    t = today()
    week_start = (date.today() - timedelta(days=6)).isoformat()
    return pr("parent/child.html", c, **{k: v for k, v in ctx.items() if k != "child"},
              todays=q("SELECT status FROM attendance WHERE child_id=? AND date=?", (cid, t), one=True),
              latest=(ctx["growth"][0] if ctx["growth"] else None),
              menus=q("""SELECT meal,items,menu_type FROM nutrition_menus WHERE centre_id=? AND ((menu_type='daily' AND menu_date=?) OR (menu_type='weekly' AND menu_date BETWEEN ? AND ?))""", (c["centre_id"], t, week_start, t)),
              meetings=q("SELECT event_date,title,description FROM events WHERE type='meeting' AND event_date>=? AND (centre_id=? OR centre_id IS NULL) ORDER BY event_date LIMIT 5", (t, c["centre_id"])),
              acts=q("SELECT a.id,a.activity_date,a.category,a.title,(SELECT 1 FROM activity_completions ac WHERE ac.activity_id=a.id AND ac.child_id=?) done FROM learning_activities a WHERE a.centre_id=? ORDER BY a.activity_date DESC LIMIT 5", (cid, c["centre_id"])),
              notes=q("SELECT title,body,created_at FROM notifications WHERE user_id=? ORDER BY id DESC LIMIT 5", (session["uid"],)))


@bp.route("/child/<int:cid>/attendance")
@P
def attendance(cid):
    c = own_child(cid)
    m = request.args.get("month") or today()[:7]
    try:
        datetime.strptime(m, "%Y-%m")
    except ValueError:
        abort(400, "Invalid month")
    rows = q("SELECT date, status FROM attendance WHERE child_id=? AND substr(date,1,7)=? ORDER BY date DESC", (cid, m))
    pres = sum(r["status"] == "present" for r in rows)
    notes = [f"{m}: {pres} present, {len(rows) - pres} absent" + (f" ({round(100 * pres / len(rows), 1)}% attendance)" if rows else "")]
    return pr("list.html", c, title=f"Attendance: {c['name']}", cols=[("date", "Date"), ("status", "Status")], rows=[dict(r) for r in rows], pages=1, page=1, notes=notes,
              filters=[dict(name="month", label="Month", type="month")],
              buttons=[dict(label="Download PDF", url=url_for("reports.download", kind="parent_attendance", fmt="pdf", child_id=cid), cls="outline-success")])


@bp.route("/child/<int:cid>/growth")
@P
def growth(cid):
    c = own_child(cid)
    ctx = core.child_context(c)
    return pr("parent/growth.html", c, growth=ctx["growth"], g_labels=ctx["g_labels"], g_weight=ctx["g_weight"], g_height=ctx["g_height"])


@bp.route("/child/<int:cid>/nutrition")
@P
def nutrition(cid):
    c = own_child(cid)
    t = today()
    daily = q("SELECT menu_date,meal,items FROM nutrition_menus WHERE centre_id=? AND menu_type='daily' AND menu_date>=? ORDER BY menu_date LIMIT 12", (c["centre_id"], (date.today() - timedelta(days=1)).isoformat()))
    weekly = q("SELECT menu_date,meal,items FROM nutrition_menus WHERE centre_id=? AND menu_type='weekly' ORDER BY menu_date DESC LIMIT 2", (c["centre_id"],))
    served = q("SELECT date, food_item, children_served FROM food_distribution WHERE centre_id=? ORDER BY date DESC LIMIT 7", (c["centre_id"],))
    return pr("parent/nutrition.html", c, daily=daily, weekly=weekly, served=served)


@bp.route("/child/<int:cid>/activities")
@P
def activities(cid):
    c = own_child(cid)
    rows, page, pages = paged("""SELECT a.id, a.activity_date, a.category, a.title, a.description, CASE WHEN a.file_name IS NULL THEN '' ELSE 'Download' END worksheet,
        CASE WHEN EXISTS(SELECT 1 FROM activity_completions ac WHERE ac.activity_id=a.id AND ac.child_id=?) THEN 'Completed' ELSE '' END done
        FROM learning_activities a WHERE a.centre_id=? ORDER BY a.activity_date DESC""", (cid, c["centre_id"]))
    cols = [("activity_date", "Date"), ("category", "Category"), ("title", "Title"), ("description", "Description"), ("done", f"{c['name']} completed")]
    acts = [dict(label="Worksheet", url="/parent/files/{id}", cls="outline-success", when=lambda r: r["worksheet"] == "Download")]
    return pr("list.html", c, title="Learning activities", cols=cols, rows=[dict(r) for r in rows], pages=pages, page=page, actions=acts)


@bp.route("/files/<int:aid>")
@P
def file(aid):
    """Worksheet download, only for activities of a centre where the parent has a verified child."""
    a = q("""SELECT a.file_name FROM learning_activities a WHERE a.id=? AND a.file_name IS NOT NULL AND a.centre_id IN
             (SELECT c.centre_id FROM children c JOIN parent_child_relationships r ON r.child_id=c.id JOIN parents p ON p.id=r.parent_id
              WHERE p.user_id=? AND r.verified=1)""", (aid, session["uid"]), one=True) or abort(404)
    return send_from_directory(current_app.config["UPLOAD_FOLDER"], a["file_name"], as_attachment=True)


@bp.route("/requests")
@P
def queries():
    rows, page, pages = paged("""SELECT pq.created_at, pq.type, c.name child, pq.subject, pq.message, pq.status, pq.response FROM parent_queries pq
        JOIN parents p ON p.id=pq.parent_id LEFT JOIN children c ON c.id=pq.child_id WHERE p.user_id=? ORDER BY pq.id DESC""", (session["uid"],))
    cols = [("created_at", "Date"), ("type", "Type"), ("child", "Child"), ("subject", "Subject"), ("message", "Message"), ("status", "Status"), ("response", "Reply from centre")]
    return list_page("My requests", cols, rows, pages, page, buttons=[dict(label="+ New request", url=url_for("parent.query_new"))])


@bp.route("/requests/new", methods=["GET", "POST"])
@P
def query_new():
    kids = own_children()
    if not kids:
        abort(403, "No child is linked to your account yet. Please contact your Anganwadi worker.")
    spec = [dict(name="type", label="Type", type="select", options=[(t, t) for t in ("Question", "Meeting request", "Suggestion", "Feedback")]),
            dict(name="child_id", label="Regarding child", type="select", options=opts(kids)),
            dict(name="subject", label="Subject"), dict(name="message", label="Message", type="textarea")]

    def save(d):
        c = own_child(int(d["child_id"]))  # ownership re-verified: a tampered child_id gives 404
        pid = q("SELECT id FROM parents WHERE user_id=?", (session["uid"],), one=True)["id"]
        ex("INSERT INTO parent_queries(parent_id,child_id,centre_id,type,subject,message) VALUES(?,?,?,?,?,?)", (pid, c["id"], c["centre_id"], d["type"], d["subject"], d["message"]))
        notify_many([r[0] for r in q("SELECT user_id FROM workers WHERE centre_id=?", (c["centre_id"],))], f"New parent {d['type'].lower()}", d["subject"])
        audit("parent_query", str(c["id"]))
        return "Your request has been sent to the centre."
    return handle_form("New request to the Anganwadi centre", spec, save, url_for("parent.queries"))
