
# Student Learning & Course Management API

A backend REST API for managing students, instructors, courses, lessons, enrollments, assignments, and submissions.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Joi Validation

## Features

- User registration and login
- JWT-based authentication
- Role-based access control (Student, Instructor, Admin)
- User management
- Course management
- Lesson management
- Student course enrollment
- Assignment creation and submission
- Assignment review and grading
- Request validation using Joi
- Pagination, filtering, and sorting
- Centralized error handling

## Project Structure

```text
src/
├── config/
├── controllers/
├── middlewares/
├── models/
├── routes/
├── seed/
├── services/
├── utils/
├── validations/
├── app.js
└── server.js
```

## Installation

Clone the repository:

```bash
git clone https://github.com/ummeaiman27/Student-Learning-Course-Management-API.git
```

Move into the project folder:

```bash
cd Student-Learning-Course-Management-API
```

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file in the root directory.

Add the following variables:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/student_course_db
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=7d
```

## Run the Project

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

## API Base URL

```text
http://localhost:5000
```

## API Health Check

```http
GET /health
```

## Main API Routes

| Module | Endpoint |
|---|---|
| Authentication | /api/auth |
| Users | /api/users |
| Courses | /api/courses |
| Lessons | /api/courses/:courseId/lessons |
| Enrollments | /api/enrollments |
| Assignments | /api/assignments |
| Submissions | /api/submissions |

## Authentication

Protected endpoints require a JWT token.

Add this header:

```text
Authorization: Bearer YOUR_TOKEN
```

## Course Pagination, Filtering and Sorting

Example:

```http
GET /api/courses?page=1&limit=2
```

Search:

```http
GET /api/courses?search=JavaScript
```

Sorting:

```http
GET /api/courses?sortBy=title&order=asc
```

## Postman Testing

API endpoints can be tested using the Postman collection and environment files provided in the `postman/` directory.

## Author

Student Project – Student Learning & Course Management API
