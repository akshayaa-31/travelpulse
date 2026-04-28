import pandas as pd

# Load datasets
try:
    travel_df = pd.read_csv("analytics/datasets/travel_data.csv")
    booking_df = pd.read_csv("analytics/datasets/bookings.csv")
except:
    # Fallback demo data
    travel_df = pd.DataFrame([
        {"destination": "Goa", "type": "Beach", "price": 10000},
        {"destination": "Manali", "type": "Mountain", "price": 15000},
        {"destination": "Dubai", "type": "Luxury", "price": 50000},
        {"destination": "Kerala", "type": "Nature", "price": 12000},
    ])

    booking_df = pd.DataFrame([
        {"destination": "Goa", "amount": 10000},
        {"destination": "Manali", "amount": 15000},
        {"destination": "Goa", "amount": 10000},
        {"destination": "Dubai", "amount": 50000},
    ])


# ---------------- TOTAL REVENUE ----------------
def get_total_revenue():
    revenue = booking_df["amount"].sum()
    return {"total_revenue": int(revenue)}


# ---------------- BOOKINGS COUNT ----------------
def get_total_bookings():
    return {"total_bookings": len(booking_df)}


# ---------------- TOP DESTINATIONS ----------------
def get_top_destinations():
    top = booking_df["destination"].value_counts().head(5)

    return [
        {"destination": dest, "count": int(count)}
        for dest, count in top.items()
    ]


# ---------------- REVENUE BY DESTINATION ----------------
def revenue_by_destination():
    result = booking_df.groupby("destination")["amount"].sum().reset_index()

    return result.to_dict(orient="records")


# ---------------- AVERAGE BOOKING VALUE ----------------
def average_booking_value():
    avg = booking_df["amount"].mean()
    return {"average_booking_value": int(avg)}


# ---------------- PRICE DISTRIBUTION ----------------
def price_distribution():
    bins = [0, 10000, 20000, 50000, 100000]
    labels = ["0-10k", "10k-20k", "20k-50k", "50k+"]

    booking_df["price_range"] = pd.cut(
        booking_df["amount"], bins=bins, labels=labels
    )

    result = booking_df["price_range"].value_counts()

    return [
        {"range": str(r), "count": int(c)}
        for r, c in result.items()
    ]


# ---------------- BOOKINGS TREND ----------------
def booking_trend():
    # Add dummy dates if not present
    if "date" not in booking_df.columns:
        booking_df["date"] = pd.date_range(
            start="2024-01-01",
            periods=len(booking_df),
            freq="D"
        )

    trend = booking_df.groupby("date").size().reset_index(name="count")

    return trend.to_dict(orient="records")


# ---------------- DASHBOARD SUMMARY ----------------
def dashboard_summary():
    return {
        "revenue": get_total_revenue(),
        "bookings": get_total_bookings(),
        "top_destinations": get_top_destinations(),
        "avg_booking": average_booking_value()
    }