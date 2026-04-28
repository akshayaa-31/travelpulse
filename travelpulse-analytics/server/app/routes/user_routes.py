from flask import Blueprint, request, jsonify
import jwt
from werkzeug.security import generate_password_hash, check_password_hash

# Demo storage (replace with DB later)
users = []

user_bp = Blueprint("user", __name__)

SECRET_KEY = "your_secret_key"


# ---------------- AUTH DECORATOR ----------------
def token_required(func):
    def wrapper(*args, **kwargs):
        token = request.headers.get("Authorization")

        if not token:
            return jsonify({"msg": "Token missing"}), 401

        try:
            token = token.split(" ")[1]
            decoded = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
            request.user_email = decoded["user"]

        except jwt.ExpiredSignatureError:
            return jsonify({"msg": "Token expired"}), 401

        except jwt.InvalidTokenError:
            return jsonify({"msg": "Invalid token"}), 401

        return func(*args, **kwargs)

    wrapper.__name__ = func.__name__
    return wrapper


# ---------------- GET PROFILE ----------------
@user_bp.route("/user/profile", methods=["GET"])
@token_required
def get_profile():
    for user in users:
        if user["email"] == request.user_email:
            return jsonify({
                "name": user["name"],
                "email": user["email"]
            })

    return jsonify({"msg": "User not found"}), 404


# ---------------- UPDATE PROFILE ----------------
@user_bp.route("/user/profile", methods=["PUT"])
@token_required
def update_profile():
    data = request.json

    for user in users:
        if user["email"] == request.user_email:

            user["name"] = data.get("name", user["name"])
            user["email"] = data.get("email", user["email"])

            return jsonify({
                "msg": "Profile updated",
                "user": user
            })

    return jsonify({"msg": "User not found"}), 404


# ---------------- CHANGE PASSWORD ----------------
@user_bp.route("/user/change-password", methods=["PUT"])
@token_required
def change_password():
    data = request.json

    current = data.get("currentPassword")
    new = data.get("newPassword")

    if not current or not new:
        return jsonify({"msg": "All fields required"}), 400

    for user in users:
        if user["email"] == request.user_email:

            if not check_password_hash(user["password"], current):
                return jsonify({"msg": "Current password incorrect"}), 401

            user["password"] = generate_password_hash(new)

            return jsonify({"msg": "Password changed successfully"})

    return jsonify({"msg": "User not found"}), 404


# ---------------- DELETE ACCOUNT ----------------
@user_bp.route("/user/delete", methods=["DELETE"])
@token_required
def delete_account():
    global users

    users = [u for u in users if u["email"] != request.user_email]

    return jsonify({"msg": "Account deleted successfully"})