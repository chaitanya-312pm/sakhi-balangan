from flask import Blueprint, render_template, request, flash, redirect, url_for, current_app, abort
import core
from core import q, ex, scalar, validate, form_page

bp = Blueprint("public", __name__)

NOTE = "Smart Anganwadi is an independent project. It is not an official government application and claims no government affiliation or approval."

PAGES = {
    "about": ("About Us", [
        ("What do Anganwadis do?", "Anganwadi centres are community childcare centres that support young children (0-6 years) with early learning, supplementary nutrition, health awareness and parent outreach."),
        ("Purpose of this platform", "Smart Anganwadi gives workers, parents, administrators and community supporters one secure place to manage daily operations and communicate."),
        ("Problems we address", ["Paper registers that are slow to maintain and easy to lose", "Hard-to-monitor attendance and food distribution", "Limited communication with parents", "Inventory shortages found too late", "Time-consuming monthly reports"]),
        ("Our mission", "To reduce paperwork so workers can spend more time with children, and to keep families informed."),
        ("Our vision", "Every Anganwadi centre supported by simple, secure and affordable digital tools."),
        ("Important", NOTE)]),
    "services": ("Our Services", [
        ("Child management", "Register children, maintain profiles and guardian details, manage enrolment and centre transfers."),
        ("Attendance management", "One-tap daily attendance with duplicate protection, history and monthly summaries."),
        ("Nutrition management", "Daily and weekly menus, food distribution records and nutrition reports."),
        ("Growth monitoring", "Record height and weight, view charts, and get follow-up flags (screening only, never a diagnosis)."),
        ("Early learning activities", "Plan activities, share worksheets and record which children completed them."),
        ("Parent communication", "Announcements, meeting reminders and a private query channel. Parents only ever see their own child's data."),
        ("Inventory management", "Track stock received/consumed, low-stock alerts and stock requests to administrators.")]),
    "nutrition": ("Nutrition and Health Awareness", [
        ("Why balanced nutrition matters", "The first years of life shape growth, learning and immunity. A mix of cereals, pulses, vegetables, fruits, milk/eggs and healthy fats supports healthy development."),
        ("Locally available nutritious foods", ["Millets (ragi, jowar, bajra)", "Lentils, chickpeas and groundnuts", "Seasonal vegetables and leafy greens", "Seasonal local fruits such as banana, guava, papaya", "Milk, curd and eggs (where culturally appropriate)"]),
        ("Healthy food habits", ["Wash hands before eating", "Offer small, frequent, colourful meals", "Limit sugary and packaged snacks", "Encourage clean drinking water"]),
        ("Hygiene awareness", ["Hand washing with soap at key times", "Clean toilets and play areas", "Keep nails short and clothes clean", "Safe food storage and covered water"]),
        ("Sample weekly menu (fictional example)", ["Mon: Vegetable khichdi + banana", "Tue: Ragi porridge + boiled egg / sprouts", "Wed: Dal rice + seasonal vegetable", "Thu: Vegetable upma + milk", "Fri: Chapati, dal and greens", "Sat: Poha with peanuts + fruit"])]),
    "learning": ("Early Childhood Learning", [
        ("Alphabet activities", "Letter songs, tracing in sand or on slates, picture-letter matching."),
        ("Counting games", "Counting seeds, stones and leaves; simple sorting and number rhymes."),
        ("Drawing", "Free drawing, finger painting and colouring to build fine motor skills."),
        ("Storytelling", "Picture stories, folk tales and role play to grow vocabulary and imagination."),
        ("Colour recognition", "Colour hunts around the centre and colour-sorting games."),
        ("Rhymes", "Action rhymes and songs in the local language."),
        ("Worksheets", "Workers can upload simple worksheets; parents of enrolled children can download them from their dashboard.")]),
    "parent-resources": ("Parent Resources", [
        ("Child development awareness", "Children grow at different speeds. Talk, sing and play daily; discuss any concern with your Anganwadi worker or a doctor."),
        ("Nutrition tips", ["Include a pulse/grain combination in meals", "Add vegetables or greens daily", "Avoid forcing food; offer again calmly", "Continue breastfeeding as advised by health workers"]),
        ("Hygiene tips", ["Hand washing before meals and after toilet", "Boiled or filtered drinking water", "Keep immunisation records up to date"]),
        ("Activities at home", ["Read or tell a story every day", "Count steps, fruits and toys together", "Draw with chalk or a stick on the ground", "Sing rhymes during chores"])]),
    "community-support": ("Community Support", [
        ("Volunteer", "Register a free community account, then apply as a volunteer. Administrators review each application."),
        ("Donations", "Donate educational materials, toys and activity kits, hygiene supplies or nutrition support. Donation details stay private."),
        ("Community partnerships", "Local organisations can submit partnership proposals from their dashboard."),
        ("CSR support", "Companies can sponsor learning kits and training. Core child welfare information always remains free to families.")]),
}

BMC = [("Key partners", "NGOs, CSR teams, community groups, institutional partners"),
       ("Key activities", "Software development, onboarding, training, support"),
       ("Value proposition", "Less paperwork, accurate records, instant reports, better parent communication"),
       ("Customer relationships", "Onboarding workshops, helpdesk, community of practice"),
       ("Customer segments", "Anganwadi centres, NGOs, CSR programmes, institutional partners"),
       ("Key resources", "Platform, secure hosting, trainers, volunteers"),
       ("Channels", "NGO networks, workshops, partnerships, word of mouth"),
       ("Cost structure", "Hosting, development, support staff, training, security audits"),
       ("Revenue streams", "Institutional subscriptions, NGO/CSR partnerships, sponsored kits, training services")]
SWOT = {"Strengths": ["Simple, role-based design", "Strict parent-child privacy", "Low-cost web technology"],
        "Weaknesses": ["Needs internet access", "Workers need digital training", "Small initial team"],
        "Opportunities": ["CSR funding", "NGO partnerships", "Growing digital adoption"],
        "Threats": ["Data protection obligations", "Competing official systems", "Funding dependence"]}


@bp.route("/")
def home():
    stats = dict(centres=scalar("SELECT COUNT(*) FROM anganwadi_centres WHERE status='active'"),
                 children=scalar("SELECT COUNT(*) FROM children WHERE status='active'"),
                 meals=scalar("SELECT COALESCE(SUM(children_served),0) FROM food_distribution"),
                 volunteers=scalar("SELECT COUNT(*) FROM volunteers WHERE status='approved'"))
    return render_template("home.html", stats=stats, note=NOTE)


@bp.route("/<slug>")
def page(slug):
    if slug not in PAGES:
        abort(404)
    title, sections = PAGES[slug]
    return render_template("page.html", title=title, sections=sections)


@bp.route("/contact", methods=["GET", "POST"])
def contact():
    spec = [dict(name="name", label="Your name"), dict(name="email", label="Email", type="email"),
            dict(name="message", label="Message", type="textarea")]
    centres = q("SELECT name,address,contact FROM anganwadi_centres WHERE status='active'")
    if request.method == "POST":
        d, e = validate(spec, request.form)
        if not e:
            ex("INSERT INTO contact_messages(name,email,message) VALUES(?,?,?)", (d["name"], d["email"], d["message"]))
            flash("Thank you! Your message has been received.", "success")
            return redirect(url_for("public.contact"))
        return render_template("contact.html", spec=spec, data=request.form, errors=e, centres=centres)
    return render_template("contact.html", spec=spec, data={}, errors=[], centres=centres)


@bp.route("/entrepreneurship")
def entrepreneurship():
    return render_template("entrepreneurship.html", bmc=BMC, swot=SWOT)


@bp.route("/demo")
def demo():
    if not current_app.config["DEMO_MODE"]:
        abort(404)
    return render_template("demo.html")
