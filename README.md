# Training Management System (TMS)

## Project Description

The Training Management System is designed to manage
students, trainers, courses and training activities.

## Selected User Story

- User Story ID: US-01
- User Story Name: Student Registration
- Priority: High

## User Story Description

As a student, I want to register on the Training
Management System so that I can access available
training programs.

## Acceptance Criteria

1. Student can enter name, email, password and phone number.
2. All mandatory fields must be validated.
3. Email address must be unique.
4. Invalid input should display appropriate error messages.
5. Registration details must be saved in the database.
6. A success message must be displayed after registration.

## Technology Stack

- Frontend: React
- Backend: Python Flask
- Database: MySQL
- Version Control: Git and GitHub
## Frontend Registration (US-01)
- **Component:** `frontend/src/components/StudentRegistration.jsx`
- **API Service:** `frontend/src/services/studentService.js`
- **Endpoint Used:** `POST http://localhost:5000/api/students/register`
- **Features:** Mandatory field validation, email format check, password length check, and success/error feedback.
