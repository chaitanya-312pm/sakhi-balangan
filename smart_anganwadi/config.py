import os
from datetime import timedelta

BASE = os.path.abspath(os.path.dirname(__file__))


class Config:
    SECRET_KEY = os.environ.get("SECRET_KEY", "dev-only-change-this-in-production")
    DATABASE = os.path.join(BASE, "instance", "smart_anganwadi.db")
    UPLOAD_FOLDER = os.path.join(BASE, "instance", "uploads")  # NOT in /static -> private
    MAX_CONTENT_LENGTH = 4 * 1024 * 1024
    PERMANENT_SESSION_LIFETIME = timedelta(minutes=30)  # idle timeout
    SESSION_COOKIE_HTTPONLY = True
    SESSION_COOKIE_SAMESITE = "Lax"
    SESSION_COOKIE_SECURE = os.environ.get("COOKIE_SECURE", "0") == "1"
    ALLOWED_EXT = {"pdf", "png", "jpg", "jpeg"}
    DEMO_MODE = os.environ.get("DEMO_MODE", "1") == "1"  # shows /demo credentials page
