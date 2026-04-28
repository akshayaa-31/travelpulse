from flask import Flask, jsonify
from flask_cors import CORS

# Import Blueprints
from app.routes.auth_routes import auth_bp
from app.routes.user_routes import user_bp
from app.routes.package_routes import package_bp
from app.routes.booking_routes import booking_bp
from app.routes.payment_routes import payment_bp

# Config
from app.config.settings import Config


def create_app():
    app = Flask(__name__)

    # Load config
    app.config.from_object(Config)

    # Enable CORS
    CORS(app, supports_credentials=True)

    # ---------------- REGISTER BLUEPRINTS ----------------
    app.register_blueprint(auth_bp, url_prefix="/api")
    app.register_blueprint(user_bp, url_prefix="/api")
    app.register_blueprint(package_bp, url_prefix="/api")
    app.register_blueprint(booking_bp, url_prefix="/api")
    app.register_blueprint(payment_bp, url_prefix="/api")

    # ---------------- HEALTH CHECK ----------------
    @app.route("/")
    def home():
        return jsonify({
            "message": "🚀 TravelPulse API is running",
            "status": "OK"
        })

    # ---------------- ERROR HANDLERS ----------------
    @app.errorhandler(404)
    def not_found(error):
        return jsonify({
            "error": "Route not found"
        }), 404

    @app.errorhandler(500)
    def server_error(error):
        return jsonify({
            "error": "Internal Server Error"
        }), 500

    # ---------------- BEFORE REQUEST (OPTIONAL LOGGING) ----------------
    @app.before_request
    def log_request():
        from flask import request
        print(f"{request.method} {request.path}")

    return app