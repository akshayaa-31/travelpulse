from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from flask_jwt_extended import JWTManager

# ---------------- INITIALIZE EXTENSIONS ----------------

db = SQLAlchemy()
cors = CORS()
jwt = JWTManager()


# ---------------- INIT FUNCTION ----------------
def init_extensions(app):
    """
    Initialize all extensions with the Flask app
    """

    # Initialize DB
    db.init_app(app)

    # Enable CORS
    cors.init_app(app, supports_credentials=True)

    # Initialize JWT
    jwt.init_app(app)


# ---------------- OPTIONAL JWT HANDLERS ----------------

@jwt.unauthorized_loader
def unauthorized_callback(callback):
    return {"msg": "Missing Authorization Header"}, 401


@jwt.invalid_token_loader
def invalid_token_callback(callback):
    return {"msg": "Invalid token"}, 401


@jwt.expired_token_loader
def expired_token_callback(jwt_header, jwt_payload):
    return {"msg": "Token expired"}, 401