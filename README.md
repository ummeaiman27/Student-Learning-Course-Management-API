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
- **Automated Testing:** Node.js Test Runner and Supertest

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
Student-Learning-Course-Management-API/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── seed/
│   ├── services/
│   ├── utils/
│   ├── validations/
│   ├── app.js
│   └── server.js
│
├── tests/
│   └── app.test.js
│
├── postman/
├── README.md
├── .env.example
├── .gitignore
├── package.json
└── package-lock.json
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

Base URL: `http://localhost:5000`

All protected endpoints require a valid JWT access token.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get logged-in user details |

### Users

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/users/profile` | Authenticated users |
| PATCH | `/api/users/profile` | Authenticated users |
| GET | `/api/users/my-courses` | Student |
| GET | `/api/users/my-results` | Student |
| POST | `/api/users` | Admin |
| GET | `/api/users` | Admin |
| GET | `/api/users/:id` | Admin |
| PATCH | `/api/users/:id` | Admin |
| DELETE | `/api/users/:id` | Admin |

### Courses

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/courses` | Instructor |
| GET | `/api/courses` | Authenticated users |
| GET | `/api/courses/:id` | Authenticated users |
| PATCH | `/api/courses/:id` | Instructor |
| DELETE | `/api/courses/:id` | Instructor |
| POST | `/api/courses/:id/enroll` | Student |

### Lessons

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/courses/:courseId/lessons` | Instructor |
| GET | `/api/courses/:courseId/lessons` | Authenticated users |

### Enrollments

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/enrollments/my-courses` | Student |

### Assignments

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/assignments` | Instructor |
| GET | `/api/assignments/:id` | Authenticated users |
| GET | `/api/assignments/course/:courseId` | Authenticated users |
| POST | `/api/assignments/:id/submissions` | Student |
| GET | `/api/assignments/:id/submissions` | Instructor |
| POST | `/api/courses/:id/assignments` | Instructor |
| GET | `/api/courses/:id/assignments` | Authenticated users |

### Submissions

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/submissions` | Student |
| GET | `/api/submissions/assignment/:assignmentId` | Instructor |
| GET | `/api/submissions/my-results` | Student |
| PATCH | `/api/submissions/:id/review` | Instructor |

### Progress

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/progress/my` | Student |
| GET | `/api/progress/:courseId` | Student |
| PATCH | `/api/progress/:courseId/lessons/:lessonId/complete` | Student |

### Admin

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/admin/dashboard` | Admin |

**Note:** Authenticated users must provide a valid JWT token. Role-specific endpoints require the appropriate user role. Resource ownership and enrollment restrictions may also apply.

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

### Manual API Testing

API endpoints can be tested using **Postman**.

The Postman collection and environment files are available in the `postman/` directory.

Manual testing covers scenarios such as:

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

### Automated Testing

The project uses the built-in Node.js Test Runner and Supertest for automated API testing.

Run automated tests using:

```bash
npm test
```

Automated test cases are maintained in the `tests/` directory.

## GitHub Repository

[Student Learning & Course Management API](https://github.com/ummeaiman27/Student-Learning-Course-Management-API)

## Author

Student Project – Student Learning & Course Management API