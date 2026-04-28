import datetime

# Optional imports (integration with other models)
from app.models.bus_model import book_seat, cancel_seat
from app.models.transport_model import calculate_transport_price

# ---------------- DEMO STORAGE ----------------
bookings = []


# ---------------- CREATE BOOKING ----------------
def create_booking(user_email, data):
    if not data.get("package") or not data.get("date"):
        return {"error": "Invalid booking data"}

    # Calculate total price
    base_price = data["package"].get("price", 0)
    transport = data.get("transport")
    bus = data.get("bus")

    total_price = calculate_transport_price(base_price, transport, bus)

    # Handle bus seat booking
    if transport == "Bus" and bus:
        seat_result = book_seat(bus.get("id"), 1)

        if "error" in seat_result:
            return seat_result

    booking = {
        "id": len(bookings) + 1,
        "user": user_email,
        "package": data["package"],
        "transport": transport,
        "bus": bus,
        "date": data["date"],
        "totalPrice": total_price,
        "status": "CONFIRMED",
        "created_at": datetime.datetime.utcnow().isoformat()
    }

    bookings.append(booking)
    return booking


# ---------------- GET ALL BOOKINGS ----------------
def get_user_bookings(user_email):
    return [b for b in bookings if b["user"] == user_email]


# ---------------- GET SINGLE BOOKING ----------------
def get_booking_by_id(booking_id, user_email):
    return next(
        (b for b in bookings if b["id"] == booking_id and b["user"] == user_email),
        None
    )


# ---------------- UPDATE BOOKING ----------------
def update_booking(booking_id, user_email, data):
    booking = get_booking_by_id(booking_id, user_email)

    if not booking:
        return None

    # Update fields
    booking["date"] = data.get("date", booking["date"])
    booking["transport"] = data.get("transport", booking["transport"])
    booking["bus"] = data.get("bus", booking["bus"])

    return booking


# ---------------- CANCEL BOOKING ----------------
def cancel_booking(booking_id, user_email):
    global bookings

    booking = get_booking_by_id(booking_id, user_email)

    if not booking:
        return False

    # Restore bus seat if needed
    if booking["transport"] == "Bus" and booking["bus"]:
        cancel_seat(booking["bus"].get("id"), 1)

    bookings = [b for b in bookings if b["id"] != booking_id]

    return True


# ---------------- CHANGE STATUS ----------------
def update_booking_status(booking_id, status):
    booking = next((b for b in bookings if b["id"] == booking_id), None)

    if not booking:
        return None

    booking["status"] = status
    return booking