from werkzeug.security import generate_password_hash, check_password_hash

# ---------------- DEMO STORAGE ----------------
# Replace this with database later
users = []


# ---------------- CREATE USER ----------------
def create_user(name, email, password):
    # Check existing user
    if find_user_by_email(email):
        return None

    user = {
        "id": len(users) + 1,
        "name": name,
        "email": email,
        "password": generate_password_hash(password)
    }

    users.append(user)
    return user


# ---------------- GET ALL USERS ----------------
def get_all_users():
    return users


# ---------------- FIND USER ----------------
def find_user_by_email(email):
    return next((u for u in users if u["email"] == email), None)


def find_user_by_id(user_id):
    return next((u for u in users if u["id"] == user_id), None)


# ---------------- VERIFY PASSWORD ----------------
def verify_password(user, password):
    return check_password_hash(user["password"], password)


# ---------------- UPDATE USER ----------------
def update_user(email, data):
    user = find_user_by_email(email)

    if not user:
        return None

    user["name"] = data.get("name", user["name"])
    user["email"] = data.get("email", user["email"])

    return user


# ---------------- CHANGE PASSWORD ----------------
def change_password(email, current_password, new_password):
    user = find_user_by_email(email)

    if not user:
        return {"error": "User not found"}

    if not verify_password(user, current_password):
        return {"error": "Incorrect current password"}

    user["password"] = generate_password_hash(new_password)

    return {"success": True}


# ---------------- DELETE USER ----------------
def delete_user(email):
    global users

    new_users = [u for u in users if u["email"] != email]

    if len(new_users) == len(users):
        return False

    users = new_users
    return True