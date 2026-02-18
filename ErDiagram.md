# 4. ER Diagram

```mermaid
erDiagram
  USERS {
    string id PK
    string name
    string email
    string passwordHash
    string role
    date createdAt
  }

  BUGS {
    string id PK
    string title
    string description
    string status
    string priority
    string createdBy FK
    string assignedTo FK
    date createdAt
    date updatedAt
  }

  COMMENTS {
    string id PK
    string bugId FK
    string authorId FK
    string text
    date createdAt
  }

  BUG_STATUS_HISTORY {
    string id PK
    string bugId FK
    string fromStatus
    string toStatus
    string changedBy FK
    date changedAt
  }

  USERS ||--o{ BUGS : creates
  USERS ||--o{ BUGS : assigned_to
  BUGS ||--o{ COMMENTS : has
  USERS ||--o{ COMMENTS : writes
  BUGS ||--o{ BUG_STATUS_HISTORY : tracks
  USERS ||--o{ BUG_STATUS_HISTORY : changes
```
