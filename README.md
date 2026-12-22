# Student Learning & Course Management API

A RESTful backend API built using **Node.js, Express.js, and MongoDB** to manage an online learning platform. It supports students, instructors, and administrators with role-based access control.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Joi Validation
- Nodemon
- Postman

## Features

### Authentication & User Management
- User registration and login
- Password hashing using bcryptjs
- JWT-based authentication
- Role-based authorization
- User profile management
- Admin user management

### Course Management
- Create, read, update, and delete courses
- Course status management (draft, published, archived)
- Search courses by title
- Pagination, filtering, and sorting
- Instructor ownership verification

### Lesson Management
- Create and retrieve course lessons
- Lesson ordering using position

### Enrollment Management
- Student course enrollment
- Duplicate enrollment prevention
- View enrolled courses

### Assignment Management
- Create and retrieve assignments
- Assignment deadline management
- Maximum marks validation

### Submission & Grading
- Submit assignments
- Prevent duplicate submissions
- Instructor submission review
- Marks and feedback management
- Student result retrieval

### Progress Tracking
- Mark lessons as completed
- Track completed lessons
- Calculate course progress percentage
- Prevent duplicate lesson progress records

### Security & Validation
- Protected routes
- Role-based access control
- Joi request validation
- MongoDB ObjectId validation
- Centralized error handling
- Duplicate record handling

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

postman/
README.md
.env.example
.gitignore
package.json
package-lock.json
```

## Database Models

The application uses the following MongoDB models:

1. User
2. Course
3. Enrollment
4. Lesson
5. Assignment
6. Submission
7. Progress

Compound unique indexes help prevent duplicate enrollments, assignment submissions, and lesson progress records.

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/ummeaiman27/Student-Learning-Course-Management-API.git
```

### 2. Move into the Project Directory

```bash
cd Student-Learning-Course-Management-API
```

### 3. Install Dependencies

```bash
npm install
```

## Environment Variables

Create a `.env` file in the root directory.

You can use `.env.example` as a reference.

Add your own database connection string and secret:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
```

**Important:** Never commit your actual `.env` file or secret credentials to GitHub.

## Run the Project

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

## API Base URL

```text
http://localhost:5000
```

## Health Check

```http
GET /health
```

Expected response:

```json
{
  "success": true,
  "message": "API is running"
}
```

## Main API Endpoints

| Module | Method | Endpoint |
|---|---|---|
| Register | POST | `/api/auth/register` |
| Login | POST | `/api/auth/login` |
| User Profile | GET | `/api/users/profile` |
| Courses | GET | `/api/courses` |
| Create Course | POST | `/api/courses` |
| Course Details | GET | `/api/courses/:id` |
| Update Course | PATCH | `/api/courses/:id` |
| Delete Course | DELETE | `/api/courses/:id` |
| Enroll | POST | `/api/courses/:id/enroll` |
| My Courses | GET | `/api/enrollments/my-courses` |
| Create Lesson | POST | `/api/courses/:courseId/lessons` |
| Get Lessons | GET | `/api/courses/:courseId/lessons` |
| Create Course Assignment | POST | `/api/courses/:id/assignments` |
| Get Course Assignments | GET | `/api/courses/:id/assignments` |
| Create Assignment | POST | `/api/assignments` |
| Get Assignments by Course | GET | `/api/assignments/course/:courseId` |
| Submit Assignment | POST | `/api/submissions` |
| My Results | GET | `/api/submissions/my-results` |
| Review Submission | PATCH | `/api/submissions/:id/review` |
| My Progress | GET | `/api/progress/my` |
| Course Progress | GET | `/api/progress/:courseId` |
| Complete Lesson | PATCH | `/api/progress/:courseId/lessons/:lessonId/complete` |
| Admin Dashboard | GET | `/api/admin/dashboard` |

Note: Protected endpoints require authentication. Available operations depend on the user's role and resource ownership.

## Authentication

Protected endpoints require a valid JWT access token.

Add the following header in Postman:

```text
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### User Roles

**Student**
- Browse published courses
- Enroll in courses
- Access enrolled course lessons
- Submit assignments
- View marks and feedback
- Track learning progress

**Instructor**
- Create and manage own courses
- Create lessons and assignments
- View student submissions
- Review submissions and assign marks

**Admin**
- Manage users
- Monitor platform activity
- Access administrative resources

## Course Pagination, Search and Sorting

### Pagination

```http
GET /api/courses?page=1&limit=10
```

### Search

```http
GET /api/courses?search=JavaScript
```

### Sorting

```http
GET /api/courses?sortBy=title&order=asc
```

## Error Handling

The API uses centralized error handling with consistent JSON responses for errors such as:

- Invalid request data
- Invalid MongoDB ObjectId
- Unauthorized access
- Forbidden actions
- Missing resources
- Duplicate records
- Internal server errors

## Testing

API endpoints can be tested using Postman.

The Postman collection and environment files are available in the `postman/` directory.

Test scenarios include:

- User authentication
- Course creation and management
- Student enrollment
- Lesson management
- Assignment creation and submission
- Submission review and grading
- Progress tracking
- Invalid credentials
- Missing authentication token
- Duplicate enrollment
- Invalid ObjectId
- Instructor course ownership validation

## GitHub Repository

https://github.com/ummeaiman27/Student-Learning-Course-Management-API

## Author

Student Project – Student Learning & Course Management API