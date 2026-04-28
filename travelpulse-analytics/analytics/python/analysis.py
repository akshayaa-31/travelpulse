import pandas as pd


# ---------------- LOAD DATA ----------------
def load_data():
    try:
        travel_df = pd.read_csv("../datasets/travel_data.csv")
        bookings_df = pd.read_csv("../datasets/bookings.csv")
        return travel_df, bookings_df
    except Exception as e:
        print("Error loading datasets:", e)
        return None, None


# ---------------- TOTAL REVENUE ----------------
def total_revenue(bookings_df):
    revenue = bookings_df["amount"].sum()
    return f"Total Revenue: ₹{revenue}"


# ---------------- TOTAL BOOKINGS ----------------
def total_bookings(bookings_df):
    return f"Total Bookings: {len(bookings_df)}"


# ---------------- TOP DESTINATIONS ----------------
def top_destinations(bookings_df):
    top = bookings_df["destination"].value_counts().head(5)
    return top


# ---------------- BOOKINGS BY TRANSPORT ----------------
def bookings_by_transport(bookings_df):
    return bookings_df["transport"].value_counts()


# ---------------- MONTHLY TREND ----------------
def monthly_trend(bookings_df):
    bookings_df["date"] = pd.to_datetime(bookings_df["date"])
    bookings_df["month"] = bookings_df["date"].dt.to_period("M")

    trend = bookings_df.groupby("month").size()
    return trend


# ---------------- AVERAGE BOOKING VALUE ----------------
def average_booking(bookings_df):
    avg = bookings_df["amount"].mean()
    return f"Average Booking Value: ₹{round(avg, 2)}"


# ---------------- MERGE DATA ----------------
def merge_data(travel_df, bookings_df):
    merged = pd.merge(
        bookings_df,
        travel_df,
        left_on="destination",
        right_on="destination",
        how="left"
    )
    return merged


# ---------------- EXPORT CLEAN DATA ----------------
def export_clean_data(df):
    df.to_csv("../datasets/cleaned_data.csv", index=False)
    print("Cleaned dataset exported!")


# ---------------- MAIN FUNCTION ----------------
if __name__ == "__main__":
    travel_df, bookings_df = load_data()

    if travel_df is not None and bookings_df is not None:

        print("📊 TravelPulse Analytics\n")

        print(total_revenue(bookings_df))
        print(total_bookings(bookings_df))
        print(average_booking(bookings_df))

        print("\n🔥 Top Destinations:")
        print(top_destinations(bookings_df))

        print("\n🚆 Transport Usage:")
        print(bookings_by_transport(bookings_df))

        print("\n📈 Monthly Trend:")
        print(monthly_trend(bookings_df))

        # Merge & export
        merged = merge_data(travel_df, bookings_df)
        export_clean_data(merged)