# 3. Sequence Diagram

```mermaid
sequenceDiagram
  participant Reporter
  participant Developer
  participant Admin
  participant API as Controller
  participant Service
  participant Repo as Repository
  participant DB

  Reporter->>API: POST /auth/login
  API->>Service: authenticate(credentials)
  Service->>Repo: findUserByEmail()
  Repo->>DB: SELECT user
  DB-->>Repo: user record
  Repo-->>Service: user + role
  Service-->>API: JWT token
  API-->>Reporter: Auth success

  Reporter->>API: POST /bugs (title, description, priority)
  API->>Service: createBug(reporterId, data)
  Service->>Repo: saveBug(status=OPEN)
  Repo->>DB: INSERT bug
  Repo->>DB: INSERT status_history(OPEN)
  DB-->>Repo: created
  Repo-->>Service: bugId
  Service-->>API: bug created
  API-->>Reporter: 201 Created

  Admin->>API: PATCH /bugs/:id/assign (developerId)
  API->>Service: assignBug(adminId, bugId, developerId)
  Service->>Repo: updateAssignment()
  Repo->>DB: UPDATE bug.assignedTo
  DB-->>Repo: success
  Repo-->>Service: assigned
  Service-->>API: assignment done
  API-->>Admin: 200 OK

  Developer->>API: PATCH /bugs/:id/status (IN_PROGRESS)
  API->>Service: updateStatus(devId, bugId, IN_PROGRESS)
  Service->>Service: validateRoleAndTransition()
  Service->>Repo: saveStatusChange()
  Repo->>DB: UPDATE bug.status
  Repo->>DB: INSERT status_history(IN_PROGRESS)
  DB-->>Repo: success
  Repo-->>Service: updated
  Service-->>API: status updated
  API-->>Developer: 200 OK

  Developer->>API: POST /bugs/:id/comments
  API->>Service: addComment(userId, bugId, text)
  Service->>Repo: saveComment()
  Repo->>DB: INSERT comment
  DB-->>Repo: success
  Repo-->>Service: comment saved
  Service-->>API: comment added
  API-->>Developer: 201 Created
```
