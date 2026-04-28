from app.models.booking_model import (
    create_booking,
    get_user_bookings,
    get_booking_by_id,
    update_booking,
    cancel_booking,
    update_booking_status
)

from app.models.package_model import get_package_by_id


# ---------------- CREATE BOOKING ----------------
def create_booking_service(user_email, data):
    package_id = data.get("package_id")

    if not package_id:
        return {"error": "Package ID required"}

    # Get package details
    package = get_package_by_id(package_id)

    if not package:
        return {"error": "Invalid package"}

    booking_data = {
        "package": package,
        "transport": data.get("transport"),
        "bus": data.get("bus"),
        "date": data.get("date")
    }

    booking = create_booking(user_email, booking_data)

    if "error" in booking:
        return booking

    return {
        "msg": "Booking created successfully",
        "booking": booking
    }


# ---------------- GET ALL BOOKINGS ----------------
def get_bookings_service(user_email):
    bookings = get_user_bookings(user_email)

    return {
        "count": len(bookings),
        "data": bookings
    }


# ---------------- GET SINGLE BOOKING ----------------
def get_booking_service(booking_id, user_email):
    booking = get_booking_by_id(booking_id, user_email)

    if not booking:
        return {"error": "Booking not found"}

    return booking


# ---------------- UPDATE BOOKING ----------------
def update_booking_service(booking_id, user_email, data):
    booking = update_booking(booking_id, user_email, data)

    if not booking:
        return {"error": "Booking not found"}

    return {
        "msg": "Booking updated",
        "booking": booking
    }


# ---------------- CANCEL BOOKING ----------------
def cancel_booking_service(booking_id, user_email):
    result = cancel_booking(booking_id, user_email)

    if not result:
        return {"error": "Booking not found"}

    return {
        "msg": "Booking cancelled successfully"
    }


# ---------------- CHANGE STATUS ----------------
def update_status_service(booking_id, status):
    booking = update_booking_status(booking_id, status)

    if not booking:
        return {"error": "Booking not found"}

    return {
        "msg": f"Booking {status.lower()}",
        "booking": booking
    }