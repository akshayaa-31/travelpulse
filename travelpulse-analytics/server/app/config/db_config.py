import os
from flask_sqlalchemy import SQLAlchemy

# Initialize DB
db = SQLAlchemy()


# ---------------- CONFIG CLASS ----------------
class DBConfig:

    # MySQL Configuration (Primary)
    MYSQL_HOST = os.getenv("MYSQL_HOST", "localhost")
    MYSQL_USER = os.getenv("MYSQL_USER", "root")
    MYSQL_PASSWORD = os.getenv("MYSQL_PASSWORD", "password")
    MYSQL_DB = os.getenv("MYSQL_DB", "travelpulse")

    # SQLAlchemy URI (MySQL)
    SQLALCHEMY_DATABASE_URI = (
        f"mysql+pymysql://{MYSQL_USER}:{MYSQL_PASSWORD}@{MYSQL_HOST}/{MYSQL_DB}"
    )

    SQLALCHEMY_TRACK_MODIFICATIONS = False


# ---------------- SQLITE FALLBACK ----------------
class SQLiteConfig:
    SQLALCHEMY_DATABASE_URI = "sqlite:///travelpulse.db"
    SQLALCHEMY_TRACK_MODIFICATIONS = False


# ---------------- INIT FUNCTION ----------------
def init_db(app, use_sqlite=False):
    """
    Initialize database with Flask app
    """

    if use_sqlite:
        app.config.from_object(SQLiteConfig)
    else:
        app.config.from_object(DBConfig)

    db.init_app(app)

    # Create tables
    with app.app_context():
        db.create_all()