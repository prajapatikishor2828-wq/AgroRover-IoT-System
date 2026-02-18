from flask import Flask, request, jsonify
from flask_cors import CORS   # ✅ Import CORS
import psycopg2
import hashlib

app = Flask(__name__)

# ✅ Enable CORS for all routes (you can restrict later)
CORS(app)

# Connect to PostgreSQL
def get_connection():
    return psycopg2.connect(
        dbname="mywebsite",
        user="postgres",          # change to your postgres username
        password="@1234Qwer",  # change to your postgres password
        host="localhost",
        port="5432"
    )

@app.route("/signup", methods=["POST"])
def signup():
    data = request.json
    fullname = data.get("fullname")
    mobile_no = data.get("mobile_no")
    password = data.get("password")

    if not fullname or not mobile_no or not password:
        return jsonify({"error": "All fields are required"}), 400

    # Hash password for security
    hashed_pw = hashlib.sha256(password.encode()).hexdigest()

    try:
        conn = get_connection()
        cur = conn.cursor()
        cur.execute(
            "INSERT INTO users (fullname, mobile_no, password) VALUES (%s, %s, %s)",
            (fullname, mobile_no, hashed_pw)
        )
        conn.commit()
        cur.close()
        conn.close()
        return jsonify({"message": "User registered successfully!"}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 400

if __name__ == "__main__":
    app.run(debug=True)