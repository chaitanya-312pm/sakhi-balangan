import time
import secrets
from flask import Blueprint, render_template, request, redirect, url_for, flash, session
from werkzeug.security import check_password_hash, generate_password_hash
import core
from core import q, ex, validate, login_required, audit, handle_form, list_page, paged

bp = Blueprint("auth", __name__)
_fails = {}  # username -> (count, first_fail_time): simple brute-force throttle


@bp.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        name = (request.form.get("username") or "").strip()
        pw = request.form.get("password") or ""
        cnt, t0 = _fails.get(name.lower(), (0, 0))
        if cnt >= 5 and time.time() - t0 < 300:
            flash("Too many failed attempts. Try again in a few minutes.", "danger")
            return render_template("login.html"), 429
        u = q("SELECT u.*, r.name role FROM users u JOIN roles r ON r.id=u.role_id WHERE u.username=?", (name,), one=True)
        if u and check_password_hash(u["password_hash"], pw):
            if u["status"] != "active":
                flash("This account is not active. Please contact the administrator.", "warning")
                return render_template("login.html"), 403
            _fails.pop(name.lower(), None)
            session.clear()
            session["uid"] = u["id"]
            session["csrf"] = secrets.token_hex(16)  # rotate on login
            audit("login", u["username"])
            return redirect(core.safe_next(request.args.get("next")) or url_for(core.ROLE_HOME[u["role"]]))
        _fails[name.lower()] = (cnt + 1 if time.time() - t0 < 300 else 1, t0 if cnt and time.time() - t0 < 300 else time.time())
        flash("Invalid username or password.", "danger")
        return render_template("login.html"), 401
    u = core.current_user()
    if u:
        return redirect(url_for(core.ROLE_HOME[u["role"]]))
    return render_template("login.html")


@bp.route("/logout", methods=["POST"])
def logout():
    if session.get("uid"):
        audit("logout")
    session.clear()
    flash("You have been logged out.", "info")
    return redirect(url_for("public.home"))


@bp.route("/register", methods=["GET", "POST"])
def register():
    """Self-registration is for community members only. Parents are registered by centre staff (verified link)."""
    spec = [dict(name="full_name", label="Full name"), dict(name="username", label="Username"),
            dict(name="email", label="Email", type="email"), dict(name="phone", label="Phone", type="tel", required=False),
            dict(name="password", label="Password", type="password")]

    def save(d):
        with core.tx() as db:
            core.create_user(db, "community", d["username"], d["password"], d["full_name"], d["email"], d["phone"])
        return "Account created. Please log in."
    return handle_form("Community Member Registration", spec, save, url_for("auth.login"), submit="Create account",
                       note="Parents and guardians are registered by their Anganwadi centre. Please ask your worker.")


@bp.route("/forgot-password")
def forgot():
    return render_template("page.html", title="Forgot password?", sections=[
        ("Administrator-assisted reset", "For security, passwords are reset by an administrator. Contact your Anganwadi worker or the platform administrator. "
                                         "They will give you a temporary password, and you will be asked to choose a new one at your next login.")])


@bp.route("/account/password", methods=["GET", "POST"])
@login_required()
def change_password():
    spec = [dict(name="current", label="Current password", type="password"),
            dict(name="new", label="New password", type="password")]
    u = core.current_user()

    def check(d):
        if not check_password_hash(u["password_hash"], d["current"]):
            return ["Current password is incorrect."]

    def save(d):
        ex("UPDATE users SET password_hash=?, must_change=0 WHERE id=?", (generate_password_hash(d["new"]), u["id"]))
        audit("password_change")
        return "Password updated."
    return handle_form("Change password", spec, save, url_for(core.ROLE_HOME[u["role"]]), check=check)


@bp.route("/notifications", methods=["GET", "POST"])
@login_required()
def notifications():
    uid = session["uid"]
    if request.method == "POST":  # only marks the caller's own notifications
        ex("UPDATE notifications SET is_read=1 WHERE user_id=?", (uid,))
        return redirect(url_for("auth.notifications"))
    rows, page, pages = paged("SELECT title, body, created_at, CASE is_read WHEN 0 THEN 'new' ELSE 'read' END state FROM notifications "
                              f"WHERE user_id={int(uid)} ORDER BY id DESC")
    return render_template("notifications.html", rows=rows, page=page, pages=pages)
