# 2. Use Case Diagram

```mermaid
graph LR
  Reporter[Reporter]
  Developer[Developer]
  Admin[Admin]

  subgraph BugFlow System
    UC1[Authenticate User]
    UC2[Create Bug Report]
    UC3[View Bug Status]
    UC4[Add Comment]
    UC5[View Assigned Bugs]
    UC6[Update Bug Status]
    UC7[Resolve Bug]
    UC8[Reopen Bug]
    UC9[Assign Bug]
    UC10[Manage Users]
    UC11[Monitor Bugs and Progress]
  end

  Reporter --> UC1
  Reporter --> UC2
  Reporter --> UC3
  Reporter --> UC4

  Developer --> UC1
  Developer --> UC5
  Developer --> UC6
  Developer --> UC7
  Developer --> UC8
  Developer --> UC4

  Admin --> UC1
  Admin --> UC9
  Admin --> UC10
  Admin --> UC11
  Admin --> UC6
  Admin --> UC8
```
