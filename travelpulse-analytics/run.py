from app import create_app
import os

# Create Flask app
app = create_app()

# ---------------- MAIN ----------------
if __name__ == "__main__":
    
    # Get environment variables
    host = os.getenv("FLASK_HOST", "0.0.0.0")
    port = int(os.getenv("FLASK_PORT", 5000))
    debug = os.getenv("FLASK_DEBUG", "True") == "True"

    print("🚀 Starting TravelPulse Backend...")
    print(f"🌐 Running on http://{host}:{port}")

    app.run(host=host, port=port, debug=debug)