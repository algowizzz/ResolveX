# BugFlow

Full-stack bug tracking and issue management system built with Node.js, Express, MongoDB, TypeScript, and React.

## Architecture

Backend follows strict layered architecture:
- Controllers: HTTP request/response handling
- Services: workflow/business logic
- Repositories: database access abstraction
- Models: MongoDB schemas

Applied patterns:
- Repository Pattern (`src/repositories`)
- Service Layer Pattern (`src/services`)
- State Pattern for bug lifecycle (`src/states`)

OOP usage:
- Encapsulation: state transitions validated in `BugService` + state classes
- Abstraction: services hide persistence details
- Inheritance: `UserBase` -> `AdminUser`, `DeveloperUser`, `ReporterUser`
- Polymorphism: role-based capabilities via overridden methods

## Roles and capabilities

- Reporter: create bug, view own bugs/timelines, add comments on own bugs
- Developer: view assigned bugs, update status on assigned bugs, comment on assigned bugs
- Admin: manage users, assign bugs, monitor all bugs, update status/reopen

## Bug lifecycle

Primary flow:
- `OPEN -> IN_PROGRESS -> RESOLVED -> CLOSED`

Reopen logic:
- `CLOSED -> REOPENED`
- `RESOLVED -> REOPENED`
- `REOPENED -> IN_PROGRESS`

All transitions are enforced in backend business logic through state classes.

## Data model alignment

Implemented entities:
- User: `name`, `email`, `password`, `role`, timestamps
- Bug: `title`, `description`, `status`, `priority`, `createdBy`, `assignedTo`, timestamps
- Comment: `text`, `bugId`, `userId`, timestamps
- BugStatusHistory: `bugId`, `fromStatus`, `toStatus`, `changedBy`, `changedAt`

## Backend API

Base URL: `http://localhost:5000/api`

Auth:
- `POST /auth/register`
- `POST /auth/login`

Users (admin):
- `GET /users`
- `POST /users`

Bugs:
- `POST /bugs` (reporter/admin)
- `GET /bugs` (role-based visibility)
- `PATCH /bugs/:id/assign` (admin)
- `PATCH /bugs/:id/status` (admin/developer)
- `POST /bugs/:id/comments` (authenticated)
- `GET /bugs/:id/timeline` (role/ownership-aware)

## Setup

1. Configure backend environment:

```bash
cp backend/.env.example backend/.env
```

2. Install dependencies:

```bash
cd backend && npm install
cd ../frontend && npm install
```

3. Run backend:

```bash
cd backend
npm run dev
```

4. Run frontend:

```bash
cd frontend
npm run dev
```

## Frontend

Minimal React UI in `frontend/` supports:
- reporter registration/login
- login
- bug creation (reporter)
- bug listing by role visibility
- assignment (admin)
- status updates (admin/developer)
- comments on bugs
# Project notes
