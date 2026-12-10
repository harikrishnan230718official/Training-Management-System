from flask import Flask, jsonify
from flask_cors import CORS

from routes.student_routes import student_bp


app = Flask(__name__)

CORS(
    app,
    resources={
        r"/api/*": {
            "origins": [
                "http://localhost:5173",
                "http://localhost:3000"
            ]
        }
    }
)

app.register_blueprint(student_bp)


@app.route("/", methods=["GET"])
def home():

    return jsonify({
        "message": "Training Management System API is running"
    })


if __name__ == "__main__":

    app.run(port=5000)