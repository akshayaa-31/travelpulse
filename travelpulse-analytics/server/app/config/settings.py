import os
from dotenv import load_dotenv

# Load .env file
load_dotenv()


# ---------------- BASE CONFIG ----------------
class Config:
    SECRET_KEY = os.getenv("SECRET_KEY", "your_secret_key")

    # Debug
    DEBUG = os.getenv("DEBUG", "True") == "True"

    # Database (default → MySQL from db_config)
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # JWT
    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", SECRET_KEY)
    JWT_EXPIRATION_HOURS = 2

    # App Info
    APP_NAME = "TravelPulse"
    VERSION = "1.0.0"


# ---------------- DEVELOPMENT CONFIG ----------------
class DevelopmentConfig(Config):
    DEBUG = True


# ---------------- PRODUCTION CONFIG ----------------
class ProductionConfig(Config):
    DEBUG = False


# ---------------- SELECT CONFIG ----------------
def get_config():
    env = os.getenv("FLASK_ENV", "development")

    if env == "production":
        return ProductionConfig
    return DevelopmentConfig