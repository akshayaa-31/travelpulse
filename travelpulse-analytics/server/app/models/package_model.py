# ---------------- DEMO STORAGE ----------------
packages = [
    {
        "id": 1,
        "name": "Goa Beach",
        "price": 10000,
        "location": "Goa",
        "description": "Enjoy beaches and nightlife",
        "rating": 4.5
    },
    {
        "id": 2,
        "name": "Manali Hills",
        "price": 15000,
        "location": "Manali",
        "description": "Mountain adventure trip",
        "rating": 4.7
    },
    {
        "id": 3,
        "name": "Dubai Luxury",
        "price": 50000,
        "location": "Dubai",
        "description": "Luxury international tour",
        "rating": 4.9
    }
]


# ---------------- GET ALL PACKAGES ----------------
def get_all_packages(filters=None):
    result = packages.copy()

    if filters:
        search = filters.get("search")
        min_price = filters.get("min_price")
        max_price = filters.get("max_price")
        sort = filters.get("sort")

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

    return result


# ---------------- PAGINATION ----------------
def paginate_packages(data, page=1, limit=5):
    start = (page - 1) * limit
    end = start + limit

    return {
        "total": len(data),
        "page": page,
        "limit": limit,
        "data": data[start:end]
    }


# ---------------- GET SINGLE PACKAGE ----------------
def get_package_by_id(package_id):
    return next((p for p in packages if p["id"] == package_id), None)


# ---------------- CREATE PACKAGE ----------------
def create_package(data):
    new_package = {
        "id": len(packages) + 1,
        "name": data.get("name"),
        "price": data.get("price"),
        "location": data.get("location", ""),
        "description": data.get("description", ""),
        "rating": data.get("rating", 4.0)
    }

    packages.append(new_package)
    return new_package


# ---------------- UPDATE PACKAGE ----------------
def update_package(package_id, data):
    package = get_package_by_id(package_id)

    if not package:
        return None

    package["name"] = data.get("name", package["name"])
    package["price"] = data.get("price", package["price"])
    package["location"] = data.get("location", package["location"])
    package["description"] = data.get("description", package["description"])
    package["rating"] = data.get("rating", package["rating"])

    return package


# ---------------- DELETE PACKAGE ----------------
def delete_package(package_id):
    global packages

    new_list = [p for p in packages if p["id"] != package_id]

    if len(new_list) == len(packages):
        return False

    packages = new_list
    return True