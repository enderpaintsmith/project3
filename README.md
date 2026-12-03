
# TaskMaster API

## Overview

TaskMaster is a backend REST API for managing projects and tasks. Users can register, log in, create projects, and manage tasks associated with those projects.

The API uses JWT authentication and ownership authorization to ensure users can only access and modify their own projects and tasks.

## Technologies Used

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- bcrypt
- JSON Web Tokens (JWT)
- dotenv
- Postman
- Git and GitHub

## Project Structure

- config/ - Database connection
- models/ - User, Project and Task schemas
- routes/api/ - User, project and task routes
- utils/ - Authentication and authorization middleware
- server.js - Express server configuration
- .env - Environment variables
- .gitignore - Excluded files

## Database Models

### User

- Username
- Email (unique)
- Password (hashed using bcrypt)

### Project

- Name
- Description
- User reference

### Task

- Title
- Description
- Status (To Do, In Progress, Done)
- Project reference

All three models include timestamps.

A user can have multiple projects, and each project can have multiple tasks.

## API Endpoints

### Users

- POST /api/users/register
- POST /api/users/login

### Projects

- POST /api/projects
- GET /api/projects
- GET /api/projects/:id
- PUT /api/projects/:id
- DELETE /api/projects/:id

### Tasks

- POST /api/projects/:projectId/tasks
- GET /api/projects/:projectId/tasks
- PUT /api/tasks/:taskId
- DELETE /api/tasks/:taskId

## Authentication and Authorization

Passwords are hashed using bcrypt through a Mongoose pre-save hook.

When a user logs in successfully, a JWT is generated and returned. Protected routes require a valid Bearer Token.

Project ownership is verified by comparing the authenticated user's ID with the project's user reference.

Task ownership is verified through the task's parent project.

Users cannot access, update, or delete resources belonging to another user.

When a project is deleted, its associated tasks are also deleted.

## Installation

1. Clone the repository.
2. Run npm install.
3. Create a .env file in the project root.
4. Configure the environment variables.
5. Run npm run dev to start the server.

### Environment Variables

    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret
    PORT=3002

The .env file is excluded from version control.

The API runs locally at http://localhost:3002.

## Testing

The API was tested using curl and Postman.

Testing included:

- User registration and login
- Duplicate email prevention
- Invalid login credentials
- Password hashing verification in MongoDB Atlas
- Project CRUD operations
- Task CRUD operations
- Invalid task status validation
- Requests without authentication
- Cross-user project and task authorization
- Project and task deletion
- Cascade deletion of associated tasks

All planned test sections passed.

## HTTP Status Codes

- 200 - Successful request
- 201 - Resource created
- 400 - Invalid request
- 401 - Authentication required or invalid credentials
- 403 - Access denied
- 404 - Resource not found
- 409 - Duplicate email
- 500 - Internal server error

## Future Improvements

- More detailed input validation
- Rate limiting
- Automated API testing
- Database transactions for cascade deletion
- Frontend integration

## References

- https://expressjs.com/en/guide/routing.html
- https://expressjs.com/en/guide/using-middleware.html
- https://expressjs.com/en/guide/writing-middleware.html
- https://mongoosejs.com/docs/guide.html
- https://mongoosejs.com/docs/connections.html
- https://mongoosejs.com/docs/middleware.html
- https://mongoosejs.com/docs/validation.html
- https://mongoosejs.com/docs/schematypes.html
- https://mongoosejs.com/docs/api/model.html
- https://mongoosejs.com/docs/api/document.html
- https://www.mongodb.com/docs/manual/data-modeling/
- https://www.npmjs.com/package/bcrypt
- https://www.npmjs.com/package/jsonwebtoken
- https://www.npmjs.com/package/dotenv
- https://jwt.io/introduction
- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes
- https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status
- https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Authorization
- https://git-scm.com/docs/gitignore

## Author

Daniel Birnbaum

Per Scholas - Software Engineering

Cohort 2026-RTT-44
