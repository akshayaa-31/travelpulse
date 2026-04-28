import qrcode
import base64
from io import BytesIO


# ---------------- GENERATE QR (BASE64) ----------------
def generate_qr_base64(data):
    """
    Generate QR code and return base64 string
    """

    qr = qrcode.make(data)

    buffer = BytesIO()
    qr.save(buffer, format="PNG")

    qr_base64 = base64.b64encode(buffer.getvalue()).decode()

    return qr_base64


# ---------------- GENERATE QR (FILE) ----------------
def generate_qr_file(data, filename="ticket_qr.png"):
    """
    Generate QR code and save as file
    """

    qr = qrcode.make(data)
    qr.save(filename)

    return filename


# ---------------- GENERATE TICKET QR ----------------
def generate_ticket_qr(booking):
    """
    booking = booking object
    """

    qr_data = f"""
    TravelPulse Ticket
    -------------------
    Booking ID: {booking.get('id')}
    User: {booking.get('user')}
    Package: {booking.get('package', {}).get('name')}
    Date: {booking.get('date')}
    Amount: ₹{booking.get('totalPrice')}
    """

    return generate_qr_base64(qr_data)


# ---------------- VERIFY QR DATA ----------------
def verify_qr_data(data):
    """
    Simple validation of QR content
    """

    if "TravelPulse Ticket" in data:
        return {"valid": True, "msg": "Valid ticket"}

    return {"valid": False, "msg": "Invalid ticket"}