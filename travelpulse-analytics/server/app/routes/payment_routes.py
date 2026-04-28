from flask import Blueprint, request, jsonify

package_bp = Blueprint("package", __name__)

# Demo data (replace with DB later)
packages = [
    {
        "id": 1,
        "name": "Goa Beach",
        "price": 10000,
        "description": "Enjoy beaches and nightlife",
        "location": "Goa"
    },
    {
        "id": 2,
        "name": "Manali Hills",
        "price": 15000,
        "description": "Mountain adventure trip",
        "location": "Manali"
    },
    {
        "id": 3,
        "name": "Dubai Luxury",
        "price": 50000,
        "description": "Luxury international tour",
        "location": "Dubai"
    }
]


# ---------------- GET ALL PACKAGES ----------------
@package_bp.route("/packages", methods=["GET"])
def get_packages():

    search = request.args.get("search")
    max_price = request.args.get("max_price")

    result = packages

    # Search filter
    if search:
        result = [p for p in result if search.lower() in p["name"].lower()]

    # Price filter
    if max_price:
        result = [p for p in result if p["price"] <= int(max_price)]

    return jsonify(result)


# ---------------- GET SINGLE PACKAGE ----------------
@package_bp.route("/packages/<int:id>", methods=["GET"])
def get_package(id):
    for pkg in packages:
        if pkg["id"] == id:
            return jsonify(pkg)

    return jsonify({"msg": "Package not found"}), 404


# ---------------- ADD PACKAGE ----------------
@package_bp.route("/packages", methods=["POST"])
def add_package():
    data = request.json

    if not data.get("name") or not data.get("price"):
        return jsonify({"msg": "Name and price required"}), 400

    new_pkg = {
        "id": len(packages) + 1,
        "name": data["name"],
        "price": data["price"],
        "description": data.get("description", ""),
        "location": data.get("location", "")
    }

    packages.append(new_pkg)

    return jsonify({
        "msg": "Package added",
        "package": new_pkg
    }), 201


# ---------------- UPDATE PACKAGE ----------------
@package_bp.route("/packages/<int:id>", methods=["PUT"])
def update_package(id):
    data = request.json

    for pkg in packages:
        if pkg["id"] == id:

            pkg["name"] = data.get("name", pkg["name"])
            pkg["price"] = data.get("price", pkg["price"])
            pkg["description"] = data.get("description", pkg["description"])
            pkg["location"] = data.get("location", pkg["location"])

            return jsonify({
                "msg": "Package updated",
                "package": pkg
            })

    return jsonify({"msg": "Package not found"}), 404


# ---------------- DELETE PACKAGE ----------------
@package_bp.route("/packages/<int:id>", methods=["DELETE"])
def delete_package(id):
    global packages

    packages = [p for p in packages if p["id"] != id]

    return jsonify({"msg": "Package deleted"})