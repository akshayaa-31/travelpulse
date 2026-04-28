# ---------------- TRANSPORT TYPES ----------------
TRANSPORT_TYPES = ["Flight", "Train", "Bus"]

# Extra pricing config
TRANSPORT_PRICING = {
    "Flight": 5000,
    "Train": 1500,
    "Bus": 0  # bus price comes from bus_model
}

# Demo storage (optional)
transports = []


# ---------------- VALIDATE TRANSPORT ----------------
def is_valid_transport(transport_type):
    return transport_type in TRANSPORT_TYPES


# ---------------- CALCULATE PRICE ----------------
def calculate_transport_price(base_price, transport_type, bus=None):
    total = base_price or 0

    if transport_type == "Flight":
        total += TRANSPORT_PRICING["Flight"]

    elif transport_type == "Train":
        total += TRANSPORT_PRICING["Train"]

    elif transport_type == "Bus" and bus:
        total += bus.get("price", 0)

    return total


# ---------------- CREATE TRANSPORT ENTRY ----------------
def create_transport(transport_type, details=None):
    if not is_valid_transport(transport_type):
        return None

    transport = {
        "id": len(transports) + 1,
        "type": transport_type,
        "details": details or {}
    }

    transports.append(transport)
    return transport


# ---------------- GET ALL TRANSPORTS ----------------
def get_all_transports():
    return transports


# ---------------- GET TRANSPORT BY ID ----------------
def get_transport_by_id(transport_id):
    return next((t for t in transports if t["id"] == transport_id), None)


# ---------------- UPDATE TRANSPORT ----------------
def update_transport(transport_id, data):
    transport = get_transport_by_id(transport_id)

    if not transport:
        return None

    transport["type"] = data.get("type", transport["type"])
    transport["details"] = data.get("details", transport["details"])

    return transport


# ---------------- DELETE TRANSPORT ----------------
def delete_transport(transport_id):
    global transports

    new_list = [t for t in transports if t["id"] != transport_id]

    if len(new_list) == len(transports):
        return False

    transports = new_list
    return True