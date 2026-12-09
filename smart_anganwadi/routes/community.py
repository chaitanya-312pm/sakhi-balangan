from datetime import date
from flask import Blueprint, request, redirect, url_for, flash, abort, render_template, session
import core
from core import q, ex, scalar, login_required, audit, notify_many, admin_ids, handle_form, list_page, paged

bp = Blueprint("community", __name__, url_prefix="/community")
C = login_required("community")
CATS = ["Educational materials", "Toys and activity kits", "Hygiene supplies", "Nutrition support", "Other approved essentials"]


@bp.route("/")
@C
def dashboard():
    uid = session["uid"]
    vol = q("SELECT status FROM volunteers WHERE user_id=? ORDER BY id DESC LIMIT 1", (uid,), one=True)
    return render_template("community/dashboard.html", vol=vol,
        donations=scalar("SELECT COUNT(*) FROM donations WHERE user_id=?", (uid,)), joined=scalar("SELECT COUNT(*) FROM event_registrations WHERE user_id=?", (uid,)),
        events=q("SELECT id,title,event_date,description FROM events WHERE type IN ('community','event') AND event_date>=? ORDER BY event_date LIMIT 5", (date.today().isoformat(),)),
        total=scalar("SELECT COUNT(*) FROM donations WHERE status IN ('approved','received')"))


@bp.route("/volunteer", methods=["GET", "POST"])
@C
def volunteer():
    uid = session["uid"]
    cur = q("SELECT status, skills, availability, created_at FROM volunteers WHERE user_id=? ORDER BY id DESC", (uid,))
    if cur and cur[0]["status"] in ("pending", "approved"):
        return list_page("My volunteer application", [("created_at", "Applied"), ("skills", "Skills"), ("availability", "Availability"), ("status", "Status")], cur)
    spec = [dict(name="skills", label="Skills / how you can help", type="textarea"), dict(name="availability", label="Availability (days / hours)")]

    def save(d):
        ex("INSERT INTO volunteers(user_id,skills,availability) VALUES(?,?,?)", (uid, d["skills"], d["availability"]))
        notify_many(admin_ids(), "New volunteer application", "A community member applied to volunteer.")
        audit("volunteer_apply")
        return "Application submitted. An administrator will review it."
    return handle_form("Apply as a volunteer", spec, save, url_for("community.volunteer"))


@bp.route("/events")
@C
def events():
    uid = session["uid"]
    rows, page, pages = paged("""SELECT e.id, e.event_date, e.title, e.type, COALESCE(ce.name,'All centres') centre, e.description,
        CASE WHEN EXISTS(SELECT 1 FROM event_registrations r WHERE r.event_id=e.id AND r.user_id=?) THEN 'Registered' ELSE '' END joined
        FROM events e LEFT JOIN anganwadi_centres ce ON ce.id=e.centre_id WHERE e.type IN ('community','event') ORDER BY e.event_date DESC""", (uid,))
    acts = [dict(label="Register to volunteer", url="/community/events/{id}/register", method="post", cls="success", when=lambda r: not r["joined"])]
    return list_page("Events & community initiatives", [("event_date", "Date"), ("title", "Title"), ("type", "Type"), ("centre", "Centre"), ("description", "Details"), ("joined", "You")], rows, pages, page, actions=acts)


@bp.route("/events/<int:eid>/register", methods=["POST"])
@C
def event_register(eid):
    uid = session["uid"]
    if not q("SELECT 1 FROM events WHERE id=? AND type IN ('community','event')", (eid,)):
        abort(404)
    if not q("SELECT 1 FROM volunteers WHERE user_id=? AND status='approved'", (uid,)):
        flash("Your volunteer application must be approved before you can register for activities.", "warning")
    else:
        ex("INSERT OR IGNORE INTO event_registrations(event_id,user_id) VALUES(?,?)", (eid, uid))
        audit("event_register", str(eid))
        flash("You are registered. Thank you!", "success")
    return redirect(url_for("community.events"))


@bp.route("/donate", methods=["GET", "POST"])
@C
def donation_new():
    spec = [dict(name="category", label="Category", type="select", options=[(c, c) for c in CATS]),
            dict(name="description", label="What would you like to donate?", type="textarea"), dict(name="quantity", label="Quantity / amount", required=False)]

    def save(d):
        ex("INSERT INTO donations(user_id,category,description,quantity) VALUES(?,?,?,?)", (session["uid"], d["category"], d["description"], d["quantity"]))
        notify_many(admin_ids(), "New donation offered", d["category"])
        audit("donation_submit", d["category"])
        return "Thank you! Your donation offer was submitted for approval."
    return handle_form("Donate / support a programme", spec, save, url_for("community.donations"), note="Your donor details are visible only to you and the administrator.")


@bp.route("/donations")
@C
def donations():
    rows, page, pages = paged("SELECT created_at, category, description, quantity, status FROM donations WHERE user_id=? ORDER BY id DESC", (session["uid"],))
    return list_page("My donations", [("created_at", "Date"), ("category", "Category"), ("description", "Description"), ("quantity", "Quantity"), ("status", "Status")], rows, pages, page,
                     buttons=[dict(label="+ New donation", url=url_for("community.donation_new"))])


@bp.route("/history")
@C
def history():
    rows, page, pages = paged("SELECT e.event_date, e.title, e.type, r.created_at registered_on FROM event_registrations r JOIN events e ON e.id=r.event_id WHERE r.user_id=? ORDER BY e.event_date DESC", (session["uid"],))
    return list_page("Volunteer participation history", [("event_date", "Event date"), ("title", "Event"), ("type", "Type"), ("registered_on", "Registered on")], rows, pages, page)


@bp.route("/proposals", methods=["GET", "POST"])
@C
def proposal_new():
    spec = [dict(name="organisation", label="Organisation (optional)", required=False), dict(name="title", label="Proposal title"), dict(name="details", label="Details", type="textarea")]

    def save(d):
        ex("INSERT INTO proposals(user_id,organisation,title,details) VALUES(?,?,?,?)", (session["uid"], d["organisation"], d["title"], d["details"]))
        notify_many(admin_ids(), "New partnership proposal", d["title"])
        audit("proposal_submit", d["title"])
        return "Proposal submitted."
    mine = q("SELECT title, status, created_at FROM proposals WHERE user_id=? ORDER BY id DESC", (session["uid"],))
    return handle_form("Submit a partnership proposal", spec, save, url_for("community.proposal_new"), mine=mine)
