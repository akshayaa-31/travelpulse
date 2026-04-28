from flask import Blueprint, request, jsonify

package_bp = Blueprint("package", __name__)

# Demo data (replace with DB later)
packages = [
    {"id": 1, "name": "Goa Beach", "price": 10000, "location": "Goa", "rating": 4.5},
    {"id": 2, "name": "Manali Hills", "price": 15000, "location": "Manali", "rating": 4.7},
    {"id": 3, "name": "Dubai Luxury", "price": 50000, "location": "Dubai", "rating": 4.9},
    {"id": 4, "name": "Kerala Backwaters", "price": 12000, "location": "Kerala", "rating": 4.6},
]


# ---------------- GET ALL PACKAGES ----------------
@package_bp.route("/packages", methods=["GET"])
def get_packages():
    search = request.args.get("search")
    min_price = request.args.get("min_price")
    max_price = request.args.get("max_price")
    sort = request.args.get("sort")  # asc / desc
    page = int(request.args.get("page", 1))
    limit = int(request.args.get("limit", 5))

    result = packages.copy()

    # 🔍 Search
    if search:
        result = [
            p for p in result
            if search.lower() in p["name"].lower()
        ]

    # 💰 Price filter
    if min_price:
        result = [p for p in result if p["price"] >= int(min_price)]

    if max_price:
        result = [p for p in result if p["price"] <= int(max_price)]

    # 🔽 Sorting
    if sort == "asc":
        result.sort(key=lambda x: x["price"])
    elif sort == "desc":
        result.sort(key=lambda x: x["price"], reverse=True)

    # 📄 Pagination
    start = (page - 1) * limit
    end = start + limit
    paginated = result[start:end]

    return jsonify({
        "total": len(result),
        "page": page,
        "limit": limit,
        "data": paginated
    })


# ---------------- GET SINGLE PACKAGE ----------------
@package_bp.route("/packages/<int:id>", methods=["GET"])
def get_package(id):
    package = next((p for p in packages if p["id"] == id), None)

    if not package:
        return jsonify({"msg": "Package not found"}), 404

    return jsonify(package)


# ---------------- ADD PACKAGE ----------------
@package_bp.route("/packages", methods=["POST"])
def add_package():
    data = request.json

    if not data.get("name") or not data.get("price"):
        return jsonify({"msg": "Name & price required"}), 400

    new_package = {
        "id": len(packages) + 1,
        "name": data["name"],
        "price": data["price"],
        "location": data.get("location", ""),
        "rating": data.get("rating", 4.0)
    }

    packages.append(new_package)

    return jsonify({
        "msg": "Package created",
        "data": new_package
    }), 201


# ---------------- UPDATE PACKAGE ----------------
@package_bp.route("/packages/<int:id>", methods=["PUT"])
def update_package(id):
    data = request.json

    package = next((p for p in packages if p["id"] == id), None)

    if not package:
        return jsonify({"msg": "Package not found"}), 404

    package["name"] = data.get("name", package["name"])
    package["price"] = data.get("price", package["price"])
    package["location"] = data.get("location", package["location"])
    package["rating"] = data.get("rating", package["rating"])

    return jsonify({
        "msg": "Package updated",
        "data": package
    })


# ---------------- DELETE PACKAGE ----------------
@package_bp.route("/packages/<int:id>", methods=["DELETE"])
def delete_package(id):
    global packages

    new_list = [p for p in packages if p["id"] != id]

    if len(new_list) == len(packages):
        return jsonify({"msg": "Package not found"}), 404

    packages = new_list

    return jsonify({"msg": "Package deleted successfully"})