
# TaskMaster — Backend Development Project

## Project Overview

TaskMaster is a secure RESTful API that allows users to create accounts, manage projects, and organize tasks associated with their projects.

The application uses Node.js, Express, MongoDB, and Mongoose, with JWT authentication and ownership-based authorization.

## Planned Data Models

### User

- username: String, required
- email: String, required, unique
- password: String, required, hashed using bcrypt

### Project

- name: String, required
- description: String
- user: ObjectId, references User

### Task

- title: String, required
- description: String
- status: String, defaults to "To Do"
- project: ObjectId, references Project

## Model Relationships

- A user can own multiple projects.
- A project can contain multiple tasks.
- Each project belongs to one user.
- Each task belongs to one project.

## Planned API Endpoints

### Authentication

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

## Security Plan

- Hash passwords using a Mongoose pre-save hook and bcrypt.
- Generate JWTs after successful authentication.
- Protect project and task routes using authentication middleware.
- Verify project ownership before allowing access or modification.
- Verify parent project ownership before allowing task operations.
- Store sensitive credentials in environment variables.
- Exclude the .env file from version control.

## Author

Daniel Birnbaum

Per Scholas — Software Engineering

Cohort 2026-RTT-44
# project3

- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes
- https://expressjs.com/en/guide/routing.html
- https://expressjs.com/en/guide/using-middleware.html
- https://mongoosejs.com/docs/api/model.html
- https://mongoosejs.com/docs/api/document.html
- https://mongoosejs.com/docs/populate.html
