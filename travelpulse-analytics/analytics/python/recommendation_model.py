import pandas as pd
from sklearn.preprocessing import MinMaxScaler
from sklearn.metrics.pairwise import cosine_similarity


# ---------------- LOAD DATA ----------------
def load_data():
    try:
        df = pd.read_csv("../datasets/travel_data.csv")
        return df
    except Exception as e:
        print("Error loading dataset:", e)
        return None


# ---------------- PREPROCESS DATA ----------------
def preprocess_data(df):
    df = df.copy()

    # Encode categorical column (type)
    df["type_code"] = df["type"].astype("category").cat.codes

    # Normalize numerical features
    scaler = MinMaxScaler()
    df[["budget", "rating", "duration"]] = scaler.fit_transform(
        df[["budget", "rating", "duration"]]
    )

    return df


# ---------------- SIMILARITY MATRIX ----------------
def compute_similarity(df):
    features = df[["type_code", "budget", "rating", "duration"]]

    similarity = cosine_similarity(features)

    return similarity


# ---------------- RECOMMEND BY DESTINATION ----------------
def recommend_by_destination(df, similarity, destination, top_n=5):
    if destination not in df["destination"].values:
        return []

    index = df[df["destination"] == destination].index[0]

    scores = list(enumerate(similarity[index]))
    scores = sorted(scores, key=lambda x: x[1], reverse=True)

    recommendations = []

    for i in scores[1:top_n+1]:
        rec = df.iloc[i[0]]
        recommendations.append({
            "destination": rec["destination"],
            "type": rec["type"],
            "rating": round(rec["rating"], 2)
        })

    return recommendations


# ---------------- RECOMMEND BY USER PREFERENCES ----------------
def recommend_by_preferences(df, pref_type=None, budget=None, top_n=5):
    result = df.copy()

    if pref_type:
        result = result[result["type"].str.lower() == pref_type.lower()]

    if budget:
        result = result[result["budget"] <= budget]

    result = result.sort_values(by="rating", ascending=False)

    return result.head(top_n)[["destination", "type", "rating"]].to_dict(orient="records")


# ---------------- HYBRID RECOMMENDATION ----------------
def hybrid_recommendation(df, similarity, destination, pref_type=None, budget=None):
    sim_recs = recommend_by_destination(df, similarity, destination)
    pref_recs = recommend_by_preferences(df, pref_type, budget)

    # Merge results
    combined = {r["destination"]: r for r in sim_recs + pref_recs}

    return list(combined.values())[:5]


# ---------------- MAIN ----------------
if __name__ == "__main__":
    df = load_data()

    if df is not None:
        df = preprocess_data(df)
        similarity = compute_similarity(df)

        print("🤖 TravelPulse Recommendation System\n")

        print("🔹 Similar Destinations (Goa):")
        print(recommend_by_destination(df, similarity, "Goa"))

        print("\n🔹 Preference Based (Beach, Budget 20000):")
        print(recommend_by_preferences(df, "Beach", 20000))

        print("\n🔹 Hybrid Recommendation:")
        print(hybrid_recommendation(df, similarity, "Goa", "Beach", 20000))