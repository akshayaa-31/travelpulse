from flask import Blueprint, request, jsonify
import jwt
import datetime

booking_bp = Blueprint("booking", __name__)

SECRET_KEY = "your_secret_key"

# Demo storage (replace with DB later)
bookings = []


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


# ---------------- CREATE BOOKING ----------------
@booking_bp.route("/bookings", methods=["POST"])
@token_required
def create_booking():
    data = request.json

    if not data.get("package") or not data.get("date"):
        return jsonify({"msg": "Invalid booking data"}), 400

    booking = {
        "id": len(bookings) + 1,
        "user": request.user_email,
        "package": data["package"],
        "transport": data.get("transport"),
        "bus": data.get("bus"),
        "date": data["date"],
        "totalPrice": data.get("totalPrice", 0),
        "status": "CONFIRMED",
        "created_at": datetime.datetime.utcnow().isoformat()
    }

    bookings.append(booking)

    return jsonify({
        "msg": "Booking successful",
        "booking": booking
    }), 201


# ---------------- GET USER BOOKINGS ----------------
@booking_bp.route("/bookings", methods=["GET"])
@token_required
def get_bookings():
    user_bookings = [b for b in bookings if b["user"] == request.user_email]

    return jsonify(user_bookings)


# ---------------- GET SINGLE BOOKING ----------------
@booking_bp.route("/bookings/<int:id>", methods=["GET"])
@token_required
def get_booking(id):
    for booking in bookings:
        if booking["id"] == id and booking["user"] == request.user_email:
            return jsonify(booking)

    return jsonify({"msg": "Booking not found"}), 404


# ---------------- UPDATE BOOKING ----------------
@booking_bp.route("/bookings/<int:id>", methods=["PUT"])
@token_required
def update_booking(id):
    data = request.json

    for booking in bookings:
        if booking["id"] == id and booking["user"] == request.user_email:

            booking["date"] = data.get("date", booking["date"])
            booking["transport"] = data.get("transport", booking["transport"])
            booking["bus"] = data.get("bus", booking["bus"])

            return jsonify({
                "msg": "Booking updated",
                "booking": booking
            })

    return jsonify({"msg": "Booking not found"}), 404


# ---------------- CANCEL BOOKING ----------------
@booking_bp.route("/bookings/<int:id>", methods=["DELETE"])
@token_required
def cancel_booking(id):
    global bookings

    updated = []
    found = False

    for b in bookings:
        if b["id"] == id and b["user"] == request.user_email:
            found = True
            continue
        updated.append(b)

    bookings = updated

    if not found:
        return jsonify({"msg": "Booking not found"}), 404

    return jsonify({"msg": "Booking cancelled successfully"})