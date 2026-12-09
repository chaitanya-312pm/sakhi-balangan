import io
from datetime import date, timedelta, datetime
from flask import Blueprint, request, abort, render_template, send_file, session
import core
from core import q, login_required, audit, own_child, worker_centre, GROWTH_SQL, add_flags

bp = Blueprint("reports", __name__, url_prefix="/reports")

STAFF = {  # kind -> label
    "attendance": "Attendance summary per child", "attendance_daily": "Daily attendance", "monthly_summary": "Monthly attendance summary",
    "yearly_summary": "Yearly attendance summary", "children": "Child enrollment", "nutrition": "Nutrition distribution",
    "growth": "Growth monitoring", "inventory": "Inventory / stock availability & consumption", "activities": "Learning activities",
}
ADMIN_ONLY = {"volunteers": "Volunteer participation"}
PARENT = {"parent_attendance": "Attendance", "parent_growth": "Growth"}


def pdate(v, default):
    v = v or default
    try:
        datetime.strptime(v, "%Y-%m-%d")
    except ValueError:
        abort(400, "Invalid date")
    return v


def dataset(kind, role, a):
    d1 = pdate(a.get("date_from"), (date.today() - timedelta(days=30)).isoformat())
    d2 = pdate(a.get("date_to"), date.today().isoformat())
    if role == "parent":
        if kind not in PARENT:
            abort(403)
        c = own_child(int(a.get("child_id", 0) or 0))  # privacy check on every parent download
        if kind == "parent_attendance":
            rows = q("SELECT date, status FROM attendance WHERE child_id=? AND date BETWEEN ? AND ? ORDER BY date", (c["id"], d1, d2))
            return f"Attendance - {c['name']}", ["Date", "Status"], [list(r) for r in rows]
        rows = add_flags(q(GROWTH_SQL.format(where="child_id=? AND date BETWEEN ? AND ?").replace("ORDER BY date DESC", "ORDER BY date"), (c["id"], d1, d2)))
        return f"Growth - {c['name']}", ["Date", "Height (cm)", "Weight (kg)", "Flag"], [[r["date"], r["height_cm"], r["weight_kg"], r["flag"]] for r in rows]
    if kind not in STAFF and not (kind in ADMIN_ONLY and role == "admin"):
        abort(404)
    cid = worker_centre() if role == "worker" else (int(a["centre_id"]) if a.get("centre_id", "").isdigit() else None)
    cc, ca = (" AND {c}=?", [cid]) if cid else ("", [])
    rng = [d1, d2]

    def S(sql, params):
        return [list(r) for r in q(sql, params)]
    if kind == "attendance":
        return "Attendance summary", ["Centre", "Child", "Present", "Absent", "Attendance %"], S(f"""SELECT ce.name, c.name, SUM(a.status='present'), SUM(a.status='absent'), ROUND(100.0*SUM(a.status='present')/COUNT(*),1)
            FROM attendance a JOIN children c ON c.id=a.child_id JOIN anganwadi_centres ce ON ce.id=a.centre_id WHERE a.date BETWEEN ? AND ?{cc.format(c='a.centre_id')} GROUP BY c.id ORDER BY ce.name, c.name""", rng + ca)
    if kind == "attendance_daily":
        return "Daily attendance", ["Date", "Centre", "Present", "Absent"], S(f"""SELECT a.date, ce.name, SUM(a.status='present'), SUM(a.status='absent') FROM attendance a
            JOIN anganwadi_centres ce ON ce.id=a.centre_id WHERE a.date BETWEEN ? AND ?{cc.format(c='a.centre_id')} GROUP BY a.date, ce.id ORDER BY a.date, ce.name""", rng + ca)
    if kind in ("monthly_summary", "yearly_summary"):
        n = 7 if kind == "monthly_summary" else 4
        return kind.replace("_", " ").title(), ["Period", "Centre", "Present", "Absent", "Attendance %"], S(f"""SELECT substr(a.date,1,{n}), ce.name, SUM(a.status='present'), SUM(a.status='absent'), ROUND(100.0*SUM(a.status='present')/COUNT(*),1)
            FROM attendance a JOIN anganwadi_centres ce ON ce.id=a.centre_id WHERE a.date BETWEEN ? AND ?{cc.format(c='a.centre_id')} GROUP BY 1, ce.id ORDER BY 1, ce.name""", rng + ca)
    if kind == "children":
        return "Child enrollment", ["Child ID", "Name", "Gender", "Centre", "Enrolled on", "Status"], S(f"""SELECT c.child_code, c.name, c.gender, ce.name, c.enrollment_date, c.status FROM children c
            JOIN anganwadi_centres ce ON ce.id=c.centre_id WHERE 1=1{cc.format(c='c.centre_id')} ORDER BY ce.name, c.name""", ca)
    if kind == "nutrition":
        return "Nutrition distribution", ["Date", "Centre", "Food item", "Available", "Distributed", "Children served"], S(f"""SELECT f.date, ce.name, f.food_item, f.qty_available, f.qty_distributed, f.children_served
            FROM food_distribution f JOIN anganwadi_centres ce ON ce.id=f.centre_id WHERE f.date BETWEEN ? AND ?{cc.format(c='f.centre_id')} ORDER BY f.date""", rng + ca)
    if kind == "growth":
        rows = add_flags(q(GROWTH_SQL.format(where="date BETWEEN ? AND ?" + cc.format(c="centre_id")), rng + ca))
        return "Growth monitoring summary", ["Date", "Child", "Height (cm)", "Weight (kg)", "Follow-up flag"], [[r["date"], r["child"], r["height_cm"], r["weight_kg"], r["flag"]] for r in rows]
    if kind == "inventory":
        return "Inventory report", ["Centre", "Category", "Item", "In stock", "Minimum", "Received", "Consumed", "Level"], S(f"""SELECT ce.name, i.category, i.name, i.quantity, i.min_level,
            (SELECT COALESCE(SUM(quantity),0) FROM stock_transactions t WHERE t.item_id=i.id AND t.type='received' AND t.date BETWEEN ? AND ?),
            (SELECT COALESCE(SUM(quantity),0) FROM stock_transactions t WHERE t.item_id=i.id AND t.type='consumed' AND t.date BETWEEN ? AND ?),
            CASE WHEN i.quantity<=i.min_level THEN 'LOW' ELSE 'OK' END FROM inventory_items i JOIN anganwadi_centres ce ON ce.id=i.centre_id WHERE 1=1{cc.format(c='i.centre_id')} ORDER BY ce.name, i.category""", rng + rng + ca)
    if kind == "activities":
        return "Learning activities", ["Date", "Centre", "Category", "Title", "Children completed"], S(f"""SELECT a.activity_date, ce.name, a.category, a.title, (SELECT COUNT(*) FROM activity_completions ac WHERE ac.activity_id=a.id)
            FROM learning_activities a JOIN anganwadi_centres ce ON ce.id=a.centre_id WHERE a.activity_date BETWEEN ? AND ?{cc.format(c='a.centre_id')} ORDER BY a.activity_date""", rng + ca)
    return "Volunteer participation", ["Volunteer", "Status", "Events joined"], S("SELECT u.full_name, v.status, (SELECT COUNT(*) FROM event_registrations r WHERE r.user_id=v.user_id) FROM volunteers v JOIN users u ON u.id=v.user_id ORDER BY u.full_name", [])


@bp.route("/")
@login_required("admin", "worker")
def index():
    kinds = dict(STAFF)
    if core.current_user()["role"] == "admin":
        kinds.update(ADMIN_ONLY)
    return render_template("reports_index.html", kinds=kinds, centres=core.centre_opts(), today=date.today().isoformat(), month_ago=(date.today() - timedelta(days=30)).isoformat())


def safe_cell(v):
    if isinstance(v, str) and v[:1] in ("=", "+", "-", "@"):
        return "'" + v  # neutralise spreadsheet formula injection
    return "" if v is None else v


@bp.route("/<kind>.<fmt>")
@login_required("admin", "worker", "parent")
def download(kind, fmt):
    if fmt not in ("pdf", "xlsx"):
        abort(404)
    u = core.current_user()
    title, headers, rows = dataset(kind, u["role"], request.args)
    audit("report_download", f"{kind}.{fmt}")
    name = f"{kind}_{date.today().isoformat()}.{fmt}"
    buf = io.BytesIO()
    if fmt == "xlsx":
        from openpyxl import Workbook
        from openpyxl.styles import Font, PatternFill
        wb = Workbook()
        ws = wb.active
        ws.title = title[:31]
        ws.append(headers)
        for c in ws[1]:
            c.font, c.fill = Font(bold=True, color="FFFFFF"), PatternFill("solid", fgColor="2E8B57")
        for r in rows:
            ws.append([safe_cell(x) for x in r])
        for col in ws.columns:
            ws.column_dimensions[col[0].column_letter].width = min(40, max(12, max(len(str(c.value or "")) for c in col) + 2))
        wb.save(buf)
        mime = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    else:
        from reportlab.lib.pagesizes import A4, landscape
        from reportlab.lib import colors
        from reportlab.lib.styles import getSampleStyleSheet
        from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer
        st = getSampleStyleSheet()
        doc = SimpleDocTemplate(buf, pagesize=landscape(A4), title=title, leftMargin=24, rightMargin=24)
        data = [headers] + [[("" if x is None else str(x))[:60] for x in r] for r in rows] if rows else [headers, ["No records for the selected filters"] + [""] * (len(headers) - 1)]
        t = Table(data, repeatRows=1)
        t.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#2E8B57")), ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                               ("GRID", (0, 0), (-1, -1), 0.25, colors.grey), ("FONTSIZE", (0, 0), (-1, -1), 8),
                               ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#FFF8E1")])]))
        doc.build([Paragraph(f"Smart Anganwadi - {title}", st["Title"]), Paragraph(f"Generated {datetime.now():%Y-%m-%d %H:%M} | Confidential: contains children's data, handle responsibly | Demo/sample data", st["Normal"]), Spacer(1, 10), t])
        mime = "application/pdf"
    buf.seek(0)
    return send_file(buf, mimetype=mime, as_attachment=True, download_name=name)
