from flask import Blueprint, request, jsonify
import jwt
import datetime
from werkzeug.security import generate_password_hash, check_password_hash

# For demo (replace with DB later)
users = []

auth_bp = Blueprint("auth", __name__)

SECRET_KEY = "your_secret_key"


# ---------------- SIGNUP ----------------
@auth_bp.route("/signup", methods=["POST"])
def signup():
    data = request.json

    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    # Validation
    if not name or not email or not password:
        return jsonify({"msg": "All fields are required"}), 400

    # Check existing user
    for user in users:
        if user["email"] == email:
            return jsonify({"msg": "User already exists"}), 400

    # Hash password
    hashed_password = generate_password_hash(password)

    # Save user
    users.append({
        "name": name,
        "email": email,
        "password": hashed_password
    })

    return jsonify({"msg": "User registered successfully"}), 201


# ---------------- LOGIN ----------------
@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.json

    email = data.get("email")
    password = data.get("password")

    # Find user
    for user in users:
        if user["email"] == email:

            # Check password
            if check_password_hash(user["password"], password):

                token = jwt.encode({
                    "user": email,
                    "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=2)
                }, SECRET_KEY, algorithm="HS256")

                return jsonify({
                    "token": token,
                    "user": {
                        "name": user["name"],
                        "email": user["email"]
                    }
                })

            else:
                return jsonify({"msg": "Invalid password"}), 401

    return jsonify({"msg": "User not found"}), 404


# ---------------- GET CURRENT USER ----------------
@auth_bp.route("/me", methods=["GET"])
def get_current_user():
    token = request.headers.get("Authorization")

    if not token:
        return jsonify({"msg": "Token missing"}), 401

    try:
        token = token.split(" ")[1]

        decoded = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])

        return jsonify({
            "user": decoded["user"]
        })

    except jwt.ExpiredSignatureError:
        return jsonify({"msg": "Token expired"}), 401

    except jwt.InvalidTokenError:
        return jsonify({"msg": "Invalid token"}), 401


# ---------------- LOGOUT (OPTIONAL) ----------------
@auth_bp.route("/logout", methods=["POST"])
def logout():
    # JWT logout handled client-side
    return jsonify({"msg": "Logged out successfully"})