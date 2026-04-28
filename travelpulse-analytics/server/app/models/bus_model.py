# ---------------- DEMO STORAGE ----------------
buses = [
    {
        "id": 1,
        "name": "Volvo AC",
        "type": "Luxury",
        "seats": 40,
        "available_seats": 40,
        "price": 1000
    },
    {
        "id": 2,
        "name": "Sleeper Bus",
        "type": "Comfort",
        "seats": 30,
        "available_seats": 30,
        "price": 800
    }
]


# ---------------- GET ALL BUSES ----------------
def get_all_buses():
    return buses


# ---------------- GET BUS BY ID ----------------
def get_bus_by_id(bus_id):
    return next((b for b in buses if b["id"] == bus_id), None)


# ---------------- SEARCH / FILTER ----------------
def search_buses(bus_type=None, min_price=None, max_price=None):
    result = buses.copy()

    if bus_type:
        result = [b for b in result if b["type"].lower() == bus_type.lower()]

    if min_price:
        result = [b for b in result if b["price"] >= int(min_price)]

    if max_price:
        result = [b for b in result if b["price"] <= int(max_price)]

    return result


# ---------------- CREATE BUS ----------------
def create_bus(name, bus_type, seats, price):
    bus = {
        "id": len(buses) + 1,
        "name": name,
        "type": bus_type,
        "seats": seats,
        "available_seats": seats,
        "price": price
    }

    buses.append(bus)
    return bus


# ---------------- UPDATE BUS ----------------
def update_bus(bus_id, data):
    bus = get_bus_by_id(bus_id)

    if not bus:
        return None

    bus["name"] = data.get("name", bus["name"])
    bus["type"] = data.get("type", bus["type"])
    bus["price"] = data.get("price", bus["price"])

    return bus


# ---------------- DELETE BUS ----------------
def delete_bus(bus_id):
    global buses

    new_list = [b for b in buses if b["id"] != bus_id]

    if len(new_list) == len(buses):
        return False

    buses = new_list
    return True


# ---------------- BOOK SEAT ----------------
def book_seat(bus_id, seats=1):
    bus = get_bus_by_id(bus_id)

    if not bus:
        return {"error": "Bus not found"}

    if bus["available_seats"] < seats:
        return {"error": "Not enough seats available"}

    bus["available_seats"] -= seats

    return {
        "success": True,
        "remaining_seats": bus["available_seats"]
    }


# ---------------- CANCEL SEAT ----------------
def cancel_seat(bus_id, seats=1):
    bus = get_bus_by_id(bus_id)

    if not bus:
        return {"error": "Bus not found"}

    if bus["available_seats"] + seats > bus["seats"]:
        return {"error": "Invalid cancellation"}

    bus["available_seats"] += seats

    return {
        "success": True,
        "available_seats": bus["available_seats"]
    }