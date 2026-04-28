import jwt
import datetime
import os

from app.models.user_model import (
    create_user,
    find_user_by_email,
    verify_password
)

# 🔐 Secret Key (use environment variable in production)
SECRET_KEY = os.getenv("SECRET_KEY", "your_secret_key")


# ---------------- REGISTER USER ----------------
def register_user(data):
    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    if not name or not email or not password:
        return {"error": "All fields are required"}

    if find_user_by_email(email):
        return {"error": "User already exists"}

    user = create_user(name, email, password)

    if not user:
        return {"error": "Registration failed"}

    return {
        "msg": "User registered successfully",
        "user": {
            "name": user["name"],
            "email": user["email"]
        }
    }


# ---------------- LOGIN USER ----------------
def login_user(data):
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return {"error": "Email and password required"}

    user = find_user_by_email(email)

    if not user:
        return {"error": "User not found"}

    if not verify_password(user, password):
        return {"error": "Invalid password"}

    token = generate_token(user)

    return {
        "msg": "Login successful",
        "token": token,
        "user": {
            "name": user["name"],
            "email": user["email"]
        }
    }


# ---------------- GENERATE TOKEN ----------------
def generate_token(user):
    payload = {
        "user": user["email"],
        "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=2)
    }

    token = jwt.encode(payload, SECRET_KEY, algorithm="HS256")

    return token


# ---------------- VERIFY TOKEN ----------------
def verify_token(token):
    try:
        decoded = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
        return {"user": decoded["user"]}

    except jwt.ExpiredSignatureError:
        return {"error": "Token expired"}

    except jwt.InvalidTokenError:
        return {"error": "Invalid token"}


# ---------------- EXTRACT USER FROM HEADER ----------------
def get_user_from_header(request):
    auth_header = request.headers.get("Authorization")

    if not auth_header:
        return None

    try:
        token = auth_header.split(" ")[1]
        result = verify_token(token)

        if "error" in result:
            return None

        return result["user"]

    except Exception:
        return None