# Student Learning & Course Management API

A RESTful backend API for managing an online learning platform, built with **Node.js, Express.js, and MongoDB**. The application supports students, instructors, and administrators through authentication, role-based authorization, course management, assignment submissions, grading, and learning progress tracking.

## Technologies Used

- **Runtime:** Node.js
- **Backend Framework:** Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Authentication:** JSON Web Tokens (JWT)
- **Password Security:** bcryptjs
- **Validation:** Joi
- **Development Tool:** Nodemon
- **API Testing:** Postman

## Features

### Authentication & User Management
- User registration and login
- Secure password hashing using bcryptjs
- JWT-based authentication
- Role-based access control
- User profile management
- Admin user management
- Account activation and deactivation

### Course Management
- Create, retrieve, update, and delete courses
- Course status management (draft, published, archived)
- Search courses by title
- Pagination, filtering, and sorting
- Instructor ownership verification
- Protection against deleting courses with related records

### Lesson Management
- Create and retrieve course lessons
- Organize lessons using position-based ordering
- Restrict student access to published and enrolled courses

### Enrollment Management
- Student course enrollment
- Duplicate enrollment prevention
- Retrieve enrolled courses
- Active enrollment verification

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
- Submission deadline validation

### Progress Tracking
- Mark lessons as completed
- Track completed lessons
- Calculate course progress percentage
- Prevent duplicate lesson progress records
- Restrict progress access based on enrollment and ownership

### Security & Error Handling
- Protected API routes
- Role-based authorization
- Joi request validation
- MongoDB ObjectId validation
- Centralized error handling
- Consistent JSON error responses
- Duplicate record handling
- Inactive account login prevention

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

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB (local installation or MongoDB Atlas account)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ummeaiman27/Student-Learning-Course-Management-API.git
```

### 2. Navigate to the Project Directory

```bash
cd Student-Learning-Course-Management-API
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

Use `.env.example` as a reference and configure your own values:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
```

**Important:** Never commit your actual `.env` file or secret credentials to GitHub.

### 5. Start the Application

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The API runs at:

```text
http://localhost:5000
```

## Health Check

Check whether the API is running:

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

## API Endpoints

The following table lists the main API endpoints.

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

**Note:** Protected endpoints require a valid JWT access token. Available operations depend on the authenticated user's role and resource ownership.

## Authentication

Protected endpoints require a valid JWT access token.

Add the following header in Postman:

```text
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### User Roles and Permissions

**Student**
- Browse published courses
- Enroll in courses
- Access lessons in enrolled courses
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
- Activate and deactivate accounts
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

The API uses centralized error handling and consistent JSON responses.

Common error scenarios include:

- Invalid request data
- Invalid MongoDB ObjectId
- Missing or invalid authentication token
- Unauthorized access
- Forbidden actions
- Missing resources
- Duplicate records
- Inactive user accounts
- Internal server errors

## Testing

API endpoints are tested using **Postman**.

The Postman collection and environment files are available in the `postman/` directory.

Testing covers:

- User registration and login
- Authentication and authorization
- User management
- Course creation and management
- Student enrollment
- Lesson management
- Assignment creation and submission
- Submission review and grading
- Progress tracking
- Invalid credentials
- Inactive account login
- Missing authentication token
- Duplicate enrollment and submissions
- Invalid ObjectId
- Instructor course ownership validation
- Course deletion dependency checks

## GitHub Repository

[Student Learning & Course Management API](https://github.com/ummeaiman27/Student-Learning-Course-Management-API)

## Author

Student Project – Student Learning & Course Management API