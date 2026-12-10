# Training Management System (TMS)

## 1. Project Overview

The Training Management System (TMS) is designed to manage
students, trainers, courses and training activities.

This project focuses on implementing the Student Registration
feature using React, Python Flask and MySQL, following a
collaborative development workflow using Git and GitHub.

## 2. Problem Statement

Manual student registration is time-consuming and may lead
to duplicate records, invalid information and difficulties
in maintaining student data.

The proposed system provides a digital registration platform
with input validation, secure password storage and database
integration.

## 3. Objectives

- Develop a user-friendly student registration form.
- Validate student registration details.
- Prevent duplicate email registration.
- Store passwords securely using password hashing.
- Store student information in a MySQL database.
- Implement REST API communication.
- Practice collaborative development using GitHub.
- Perform peer code reviews and logical commits.

## 4. User Story

| Field | Description |
|---|---|
| User Story ID | US-01 |
| User Story Name | Student Registration |
| Priority | High |
| Actor | Student |

### User Story Description

As a student, I want to register on the Training Management
System so that I can access available training programs.

### Acceptance Criteria

- Student can enter name, email, password and phone number.
- All mandatory fields must be validated.
- Email address must be unique.
- Invalid inputs must display appropriate error messages.
- Registration details must be saved in the database.
- A success message must be displayed after registration.

## 5. Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| JavaScript | Client-side functionality |
| Python | Backend programming |
| Flask | REST API development |
| MySQL | Database management |
| MySQL Connector | Python database connectivity |
| Flask-CORS | Frontend and backend communication |
| Werkzeug | Secure password hashing |
| Python-dotenv | Database credential management |
| Git | Version control |
| GitHub | Team collaboration |
| VS Code | Development environment |
| Postman / cURL | API testing |

## 6. System Architecture

```mermaid
flowchart TD
    A[Student] --> B[React Registration Form]
    B --> C[Flask REST API]
    C --> D[Input Validation]
    D --> E[Duplicate Email Verification]
    E --> F[Password Hashing]
    F --> G[Student Database Model]
    G --> H[(MySQL Database)]
    H --> I[API Response]
    I --> B
```

## 7. Project Folder Structure

```text
Training-Management-System/
│
├── frontend/
│   └── src/
│       ├── components/
│       │   └── StudentRegistration.jsx
│       └── services/
│           └── studentService.js
│
├── backend/
│   ├── app.py
│   ├── database.sql
│   ├── requirements.txt
│   ├── .env
│   ├── models/
│   │   ├── __init__.py
│   │   └── student.py
│   └── routes/
│       ├── __init__.py
│       └── student_routes.py
│
├── tests/
│   └── test_student_registration.py
│
├── .gitignore
└── README.md
```

Note: The .env file is maintained locally and must not
be uploaded to GitHub. The frontend may contain additional
React configuration files.

## 8. Module Description

### 8.1 Frontend Module

The frontend provides a registration form through which
students can enter their personal details.

Responsibilities:

- Display student registration form.
- Collect student information.
- Perform client-side validation.
- Send registration requests to the backend API.
- Display success and error messages.

### 8.2 Backend Module

The backend is developed using Python Flask.

Responsibilities:

- Receive student registration requests.
- Validate mandatory fields.
- Validate email format.
- Validate password and phone number.
- Check duplicate email addresses.
- Hash passwords before storing them.
- Insert student records into the database.
- Return appropriate HTTP responses.

### 8.3 Database Module

MySQL is used to store student registration details.

Responsibilities:

- Maintain student records.
- Generate unique student IDs.
- Enforce unique email addresses.
- Maintain data integrity.
- Support database transactions.

### 8.4 Testing Module

The testing module verifies registration functionality,
input validation, duplicate email handling and database
persistence.

## 9. File Description

| File | Description |
|---|---|
| StudentRegistration.jsx | Student registration form |
| studentService.js | Frontend API communication |
| app.py | Main Flask application |
| student.py | Database connection and student operations |
| student_routes.py | Registration API and validation |
| database.sql | Database and table creation |
| requirements.txt | Required Python dependencies |
| .env | Local database configuration |
| test_student_registration.py | Registration test cases |
| .gitignore | Excludes credentials and unnecessary files |
| README.md | Project documentation |

## 10. Database Design

### Database Name

TMSDB

### Table Name

students

| Column | Data Type | Constraints |
|---|---|---|
| student_id | INT | Primary Key, Auto Increment |
| student_name | VARCHAR(100) | NOT NULL |
| email | VARCHAR(100) | NOT NULL, UNIQUE |
| password | VARCHAR(255) | NOT NULL |
| phone | VARCHAR(15) | NOT NULL |

### Entity Relationship Diagram

```mermaid
erDiagram
    STUDENTS {
        int student_id PK
        varchar student_name
        varchar email UK
        varchar password
        varchar phone
    }
```

### Database Schema

```sql
CREATE DATABASE IF NOT EXISTS TMSDB;

USE TMSDB;

CREATE TABLE IF NOT EXISTS students (
    student_id INT PRIMARY KEY AUTO_INCREMENT,
    student_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15) NOT NULL
);
```

## 11. API Documentation

### Student Registration API

| Property | Value |
|---|---|
| HTTP Method | POST |
| Endpoint | /api/students/register |
| Content Type | application/json |
| Server | http://localhost:5000 |

### Request Body

```json
{
    "name": "Hari",
    "email": "hari@example.com",
    "password": "Hari@1234",
    "phone": "9876543210"
}
```

### Successful Response

HTTP Status: 201 Created

```json
{
    "message": "Student registered successfully",
    "student_id": 1
}
```

### Duplicate Email Response

HTTP Status: 409 Conflict

```json
{
    "message": "Email already registered"
}
```

### Invalid Input Response

HTTP Status: 400 Bad Request

```json
{
    "message": "All fields are required"
}
```

### HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | API is running |
| 201 | Student registered successfully |
| 400 | Invalid input or missing fields |
| 409 | Duplicate email address |
| 500 | Database or server error |

## 12. Validation Rules

| Field | Validation |
|---|---|
| Name | Mandatory, maximum 100 characters |
| Email | Mandatory, valid format, unique, maximum 100 characters |
| Password | Minimum 8 characters |
| Phone | Exactly 10 digits |

## 13. Security Features

- Password hashing using Werkzeug.
- Parameterized SQL queries to prevent SQL injection.
- Database-level unique email constraint.
- Environment variables for database credentials.
- Input validation before database insertion.
- Exception handling for database operations.
- Transaction rollback when database insertion fails.
- Restricted CORS configuration for local frontend development.
- Sensitive configuration files excluded using .gitignore.

## 14. Prerequisites

Install the following software before running the application:

- Python 3
- Node.js
- npm
- MySQL Server
- Git
- VS Code

## 15. Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/harikrishnan230718official/Training-Management-System.git

cd Training-Management-System
```

If the feature has not yet been merged into main,
switch to the appropriate feature branch.

```bash
git checkout feature/US-01-student-registration
```

### Step 2: Create a Virtual Environment

```bash
python3 -m venv .venv
```

### Step 3: Activate the Virtual Environment

Linux:

```bash
source .venv/bin/activate
```

Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

### Step 4: Install Backend Dependencies

```bash
pip install -r backend/requirements.txt
```

### Step 5: Configure the Database

Ensure that the MySQL server is running.

Execute the database schema using the MySQL terminal.

```bash
mysql -u root -p < backend/database.sql
```

### Step 6: Configure Environment Variables

Create a .env file inside the backend folder.

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=TMSDB
```

Replace the sample password with your actual MySQL password.

Do not commit the .env file to GitHub.

### Step 7: Start the Backend Server

```bash
cd backend
python app.py
```

The backend runs at:

http://localhost:5000

Expected response:

```json
{
    "message": "Training Management System API is running"
}
```

### Step 8: Start the Frontend

Open a new terminal from the project root.

For a React project configured using Vite:

```bash
cd frontend
npm install
npm run dev
```

The frontend normally runs at:

http://localhost:5173

Keep both the frontend and backend servers running.

## 16. Application Workflow

1. Student opens the registration page.
2. Student enters registration details.
3. React sends a POST request to the Flask API.
4. Flask validates the student information.
5. Backend checks whether the email already exists.
6. Password is securely hashed.
7. Student information is inserted into MySQL.
8. Backend returns an appropriate response.
9. Frontend displays the registration result.

## 17. Testing

### Test Scenarios

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC-01 | Valid student registration | Registration successful |
| TC-02 | Empty student name | Validation error |
| TC-03 | Empty email | Validation error |
| TC-04 | Invalid email format | Validation error |
| TC-05 | Duplicate email | Registration rejected |
| TC-06 | Password below 8 characters | Validation error |
| TC-07 | Invalid phone number | Validation error |
| TC-08 | Database persistence | Student record saved |
| TC-09 | Password security | Hashed password stored |
| TC-10 | Database connection failure | Appropriate error response |

### Manual API Testing

```bash
curl -X POST http://localhost:5000/api/students/register \
-H "Content-Type: application/json" \
-d '{
    "name": "Hari",
    "email": "hari@example.com",
    "password": "Hari@1234",
    "phone": "9876543210"
}'
```

### Automated Testing

If the test module uses pytest, install pytest and
execute the following commands from the project root.

```bash
pip install pytest
python -m pytest tests/ -v
```

Use a separate test database when running integration tests.

### Database Verification

```sql
USE TMSDB;

SELECT student_id, student_name, email, phone
FROM students;
```

Test results should be recorded after actual execution.

## 18. Team Collaboration

The project follows a collaborative development approach
using Git and GitHub.

| Role | Responsibility |
|---|---|
| Backend Developer | Flask API, database model and validation |
| Frontend Developer | React registration form and API integration |
| Testing | Functional testing and validation |
| Documentation | Project setup and technical documentation |
| Peer Reviewer | Code quality and security review |

## 19. GitHub Development Workflow

```mermaid
flowchart TD
    A[Select User Story] --> B[Create Feature Branch]
    B --> C[Implement Feature]
    C --> D[Make Logical Commits]
    D --> E[Push to GitHub]
    E --> F[Raise Pull Request]
    F --> G[Peer Code Review]
    G --> H{Changes Required?}
    H -->|Yes| I[Fix Review Comments]
    I --> G
    H -->|No| J[Approve Pull Request]
    J --> K[Merge into Main]
```

### Main Branch

The main branch contains the stable version of the project.

### Feature Branch

```text
feature/US-01-student-registration
```

The feature branch is used to develop the Student
Registration functionality independently.

### Logical Commit Plan

| Commit | Description |
|---|---|
| Commit 1 | US-01: Add student registration database model |
| Commit 2 | US-01: Implement student registration API |
| Commit 3 | US-01: Create student registration form |
| Commit 4 | US-01: Add student registration test cases |
| Commit 5 | US-01: Document student registration feature |

### Push Feature Branch

```bash
git push -u origin feature/US-01-student-registration
```

### Pull Request

Title:

Implement Student Registration Feature - US-01

Base Branch: main

Compare Branch: feature/US-01-student-registration

### Peer Review Checklist

- [ ] Verify code quality and readability.
- [ ] Verify mandatory field validation.
- [ ] Verify password hashing.
- [ ] Verify duplicate email handling.
- [ ] Verify database operations.
- [ ] Verify frontend and backend integration.
- [ ] Verify test coverage.
- [ ] Address review feedback before merging.

## 20. Project Progress

- [x] User story selection
- [x] GitHub repository creation
- [x] Feature branch creation
- [x] Backend database model implementation
- [x] Flask registration API implementation
- [ ] Frontend integration verification
- [ ] Complete registration testing
- [ ] Database persistence verification
- [ ] Pull Request creation
- [ ] Peer code review
- [ ] Review feedback resolution
- [ ] Final merge into main

Update the checklist after verifying each activity.

## 21. Future Enhancements

- Student login and authentication.
- Role-based access control.
- Email verification.
- Password reset functionality.
- Student profile management.
- Course enrollment.
- Trainer management.
- Attendance tracking.
- Assessment management.
- Admin dashboard.
- Docker-based deployment.
- CI/CD using GitHub Actions.

## 22. Learning Outcomes

Through this practical activity, team members gain
experience in:

- Full-stack application development.
- REST API implementation.
- Python and MySQL integration.
- Secure password handling.
- Database transactions.
- Git feature branch development.
- Meaningful logical commits.
- Pull Request creation.
- Collaborative software development.
- Peer code review.

## 23. Repository

GitHub Repository:

https://github.com/harikrishnan230718official/Training-Management-System

## 24. Contributors

Developed collaboratively by the Training Management
System project team as part of the foundation training
capstone practical activity.

## 25. Conclusion

The Student Registration module demonstrates the
integration of React, Python Flask and MySQL to provide
a structured and secure registration process.

The project also demonstrates the collaborative software
development lifecycle using GitHub feature branches,
logical commits, Pull Requests and peer code reviews.


.
