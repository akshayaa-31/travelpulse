import jwt
import datetime
from functools import wraps
from flask import request, jsonify, current_app


# ---------------- GENERATE TOKEN ----------------
def generate_token(user_email):
    payload = {
        "user": user_email,
        "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=2)
    }

    token = jwt.encode(
        payload,
        current_app.config["SECRET_KEY"],
        algorithm="HS256"
    )

    return token


# ---------------- VERIFY TOKEN ----------------
def verify_token(token):
    try:
        decoded = jwt.decode(
            token,
            current_app.config["SECRET_KEY"],
            algorithms=["HS256"]
        )
        return {"user": decoded["user"]}

    except jwt.ExpiredSignatureError:
        return {"error": "Token expired"}

    except jwt.InvalidTokenError:
        return {"error": "Invalid token"}


# ---------------- TOKEN REQUIRED DECORATOR ----------------
def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):

        auth_header = request.headers.get("Authorization")

        if not auth_header:
            return jsonify({"msg": "Token missing"}), 401

        try:
            token = auth_header.split(" ")[1]
        except IndexError:
            return jsonify({"msg": "Invalid token format"}), 401

        result = verify_token(token)

        if "error" in result:
            return jsonify(result), 401

        # Attach user to request
        request.user_email = result["user"]

        return f(*args, **kwargs)

    return decorated


# ---------------- OPTIONAL ADMIN CHECK ----------------
def admin_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):

        if not hasattr(request, "user_email"):
            return jsonify({"msg": "Unauthorized"}), 401

        # Simple demo check (replace with DB role later)
        if request.user_email != "admin@gmail.com":
            return jsonify({"msg": "Admin access required"}), 403

        return f(*args, **kwargs)

    return decorated


# ---------------- EXTRACT USER ----------------
def get_current_user():
    auth_header = request.headers.get("Authorization")

    if not auth_header:
        return None

    try:
        token = auth_header.split(" ")[1]
        result = verify_token(token)

        if "error" in result:
            return None

        return result["user"]

    except:
        return None