# Class Diagram

```mermaid
classDiagram

class User {
  +String id
  +String name
  +String email
  +String role
}

class Admin
class Developer
class Reporter

User <|-- Admin
User <|-- Developer
User <|-- Reporter

class Bug {
  +String id
  +String title
  +String description
  +BugStatus status
  +Priority priority
  +Date createdAt
  +Date updatedAt
  +assignTo(developerId)
  +changeStatus(nextStatus, changedBy)
  +addComment(comment)
}

class Comment {
  +String id
  +String text
  +Date createdAt
}

class BugStatusHistory {
  +String id
  +BugStatus fromStatus
  +BugStatus toStatus
  +Date changedAt
}

class AuthController {
  +login(email, password)
}

class BugController {
  +createBug()
  +assignBug()
  +updateStatus()
  +addComment()
}

class BugService {
  +createBug()
  +assignBug()
  +updateStatus()
  +validateTransition()
  +addComment()
}

class BugRepository {
  +save()
  +findById()
  +update()
}

class BugState {
  <<interface>>
  +canTransitionTo(nextStatus)
}

class OpenState
class InProgressState
class ResolvedState
class ClosedState
class ReopenedState

Bug --> User : assignedTo
Bug --> User : createdBy
Bug --> Comment : has
Comment --> User : writtenBy
Bug --> BugStatusHistory : tracks

BugController --> BugService : uses
AuthController --> BugService : uses
BugService --> BugRepository : uses

Bug ..> BugState : uses
BugState <|.. OpenState
BugState <|.. InProgressState
BugState <|.. ResolvedState
BugState <|.. ClosedState
BugState <|.. ReopenedState
```
