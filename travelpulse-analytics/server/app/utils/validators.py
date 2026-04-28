import re


# ---------------- GENERIC REQUIRED FIELD CHECK ----------------
def validate_required(data, fields):
    missing = [field for field in fields if not data.get(field)]

    if missing:
        return {"error": f"Missing fields: {', '.join(missing)}"}

    return None


# ---------------- EMAIL VALIDATION ----------------
def validate_email(email):
    pattern = r"^[\w\.-]+@[\w\.-]+\.\w+$"

    if not re.match(pattern, email):
        return {"error": "Invalid email format"}

    return None


# ---------------- PASSWORD VALIDATION ----------------
def validate_password(password):
    """
    Rules:
    - Minimum 6 characters
    - At least 1 number
    - At least 1 uppercase letter
    """

    if len(password) < 6:
        return {"error": "Password must be at least 6 characters"}

    if not re.search(r"[A-Z]", password):
        return {"error": "Password must contain an uppercase letter"}

    if not re.search(r"[0-9]", password):
        return {"error": "Password must contain a number"}

    return None


# ---------------- NAME VALIDATION ----------------
def validate_name(name):
    if len(name) < 3:
        return {"error": "Name must be at least 3 characters"}

    return None


# ---------------- PRICE VALIDATION ----------------
def validate_price(price):
    try:
        price = float(price)
        if price <= 0:
            return {"error": "Price must be greater than 0"}
    except:
        return {"error": "Invalid price"}

    return None


# ---------------- DATE VALIDATION ----------------
def validate_date(date):
    """
    Expected format: YYYY-MM-DD
    """

    pattern = r"^\d{4}-\d{2}-\d{2}$"

    if not re.match(pattern, date):
        return {"error": "Invalid date format (YYYY-MM-DD required)"}

    return None


# ---------------- BOOKING VALIDATION ----------------
def validate_booking(data):
    error = validate_required(data, ["package", "date"])
    if error:
        return error

    date_error = validate_date(data.get("date"))
    if date_error:
        return date_error

    return None


# ---------------- USER REGISTRATION VALIDATION ----------------
def validate_user_registration(data):
    error = validate_required(data, ["name", "email", "password"])
    if error:
        return error

    email_error = validate_email(data.get("email"))
    if email_error:
        return email_error

    password_error = validate_password(data.get("password"))
    if password_error:
        return password_error

    name_error = validate_name(data.get("name"))
    if name_error:
        return name_error

    return None


# ---------------- USER LOGIN VALIDATION ----------------
def validate_login(data):
    return validate_required(data, ["email", "password"])