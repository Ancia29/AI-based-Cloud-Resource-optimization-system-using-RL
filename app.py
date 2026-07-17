from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS
import random

app = Flask(__name__, static_folder=".")
CORS(app)

# Store last analyzed state (important)
current_state = {}

@app.route("/")
def home():
    return send_from_directory(".", "index.html")

# Step 1: AI observes + analyzes environment
@app.route("/analyze")
def analyze():
    cpu = random.randint(60, 90)
    memory = random.randint(50, 85)
    cost = cpu * 180  # cost derived from usage (not random)

    # Decision logic (THIS is analysis)
    if cpu > 75:
        status = "Overloaded"
        action = "Scale Up"
    elif cpu < 45:
        status = "Underutilized"
        action = "Scale Down"
    else:
        status = "Optimal"
        action = "Maintain"

    global current_state
    current_state = {
        "cpu": cpu,
        "memory": memory,
        "cost": cost,
        "status": status,
        "action": action
    }

    return jsonify(current_state)

# Step 2: AI applies optimization
@app.route("/optimize")
def optimize():
    if not current_state:
        return jsonify({"error": "Run /analyze first"}), 400

    optimized_cpu = max(35, current_state["cpu"] - 30)
    optimized_memory = max(40, current_state["memory"] - 20)
    optimized_cost = optimized_cpu * 120

    savings = current_state["cost"] - optimized_cost

    return jsonify({
        "optimized_cpu": optimized_cpu,
        "optimized_memory": optimized_memory,
        "optimized_cost": optimized_cost,
        "savings": savings
    })

if __name__ == "__main__":
    app.run(debug=True)
