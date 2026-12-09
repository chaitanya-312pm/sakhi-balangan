import os
import secrets
from flask import Flask, session, request, abort, render_template
from config import Config
import core


def create_app(overrides=None):
    app = Flask(__name__)
    app.config.from_object(Config)
    if overrides:
        app.config.update(overrides)
    os.makedirs(os.path.dirname(app.config["DATABASE"]), exist_ok=True)
    os.makedirs(app.config["UPLOAD_FOLDER"], exist_ok=True)
    app.teardown_appcontext(core.close_db)

    from routes import public, auth, admin, worker, parent, community, reports
    for m in (public, auth, admin, worker, parent, community, reports):
        app.register_blueprint(m.bp)

    @app.before_request
    def protect():
        session.permanent = True
        if "csrf" not in session:
            session["csrf"] = secrets.token_hex(16)
        if request.method in ("POST", "PUT", "PATCH", "DELETE"):
            tok = request.form.get("csrf_token") or request.headers.get("X-CSRF-Token") or ""
            if not secrets.compare_digest(tok, session["csrf"]):
                abort(400, "Invalid or missing CSRF token. Please refresh the page and try again.")

    @app.after_request
    def headers(r):
        r.headers["X-Content-Type-Options"] = "nosniff"
        r.headers["X-Frame-Options"] = "DENY"
        r.headers["Referrer-Policy"] = "same-origin"
        if session.get("uid"):
            r.headers["Cache-Control"] = "no-store"
        return r

    @app.context_processor
    def inject():
        u = core.current_user()
        unread = core.scalar("SELECT COUNT(*) FROM notifications WHERE user_id=? AND is_read=0", (u["id"],)) if u else 0
        st = {r["key"]: r["value"] for r in core.q("SELECT key,value FROM settings")} if os.path.exists(app.config["DATABASE"]) else {}
        dash = bool(u) and request.blueprint in core.DASH_BLUEPRINTS
        return dict(user=u, nav=core.NAV.get(u["role"], []) if u else [], dash=dash, unread=unread,
                    csrf_token=session.get("csrf", ""), settings=st, demo=app.config["DEMO_MODE"])

    @app.errorhandler(400)
    @app.errorhandler(403)
    @app.errorhandler(404)
    @app.errorhandler(413)
    def err(e):
        msg = {403: "You do not have permission to view this page.", 404: "We could not find that page.",
               413: "That file is too large (max 4 MB)."}.get(e.code, getattr(e, "description", "Bad request"))
        if e.code == 403 and getattr(e, "description", "") and "permission" not in e.description and "Forbidden" not in e.description:
            msg = e.description
        return render_template("error.html", code=e.code, msg=msg), e.code

    @app.cli.command("init-db")
    def init_db_cmd():
        from database.seed import seed
        seed(app)
        print("Database created with fictional demo data.")

    return app


if __name__ == "__main__":
    application = create_app()
    if not os.path.exists(application.config["DATABASE"]):
        from database.seed import seed
        seed(application)
        print("Created database with fictional demo data.")
    application.run(debug=os.environ.get("FLASK_DEBUG", "0") == "1", port=5000)
