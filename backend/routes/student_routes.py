from flask import Blueprint, request, jsonify
from werkzeug.security import generate_password_hash
from mysql.connector import Error, IntegrityError

from models.student import Student

import re


student_bp = Blueprint("student", __name__)


@student_bp.route("/api/students/register", methods=["POST"])
def register_student():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "message": "Invalid request data"
        }), 400

    # Get student details

    name = data.get("name", "")
    email = data.get("email", "")
    password = data.get("password", "")
    phone = data.get("phone", "")

    if not all(isinstance(value, str)
               for value in (name, email, password, phone)):

        return jsonify({
            "message": "All fields must be strings"
        }), 400

    name = name.strip()
    email = email.strip().lower()
    phone = phone.strip()

    # 1. Mandatory field validation

    if not all([name, email, password.strip(), phone]):

        return jsonify({
            "message": "All fields are required"
        }), 400

    # 2. Email validation

    email_pattern = r"^[^@\s]+@[^@\s]+\.[^@\s]+$"

    if not re.fullmatch(email_pattern, email):

        return jsonify({
            "message": "Invalid email format"
        }), 400

    if len(name) > 100 or len(email) > 100:

        return jsonify({
            "message": "Name or email is too long"
        }), 400

    # 3. Password validation

    if len(password) < 8:

        return jsonify({
            "message": "Password must contain at least 8 characters"
        }), 400

    # 4. Phone number validation

    if not re.fullmatch(r"[0-9]{10}", phone):

        return jsonify({
            "message": "Phone number must contain 10 digits"
        }), 400

    try:

        # 5. Check duplicate email

        if Student.email_exists(email):

            return jsonify({
                "message": "Email already registered"
            }), 409

        # 6. Hash password

        hashed_password = generate_password_hash(password)

        # 7. Save student details

        student_id = Student.register(
            name,
            email,
            hashed_password,
            phone
        )

        # 8. Return success response

        return jsonify({
            "message": "Student registered successfully",
            "student_id": student_id
        }), 201

    except IntegrityError as e:

        if e.errno == 1062:

            return jsonify({
                "message": "Email already registered"
            }), 409

        return jsonify({
            "message": "Database integrity error"
        }), 500

    except Error:

        return jsonify({
            "message": "Database operation failed"
        }), 500