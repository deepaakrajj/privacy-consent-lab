# How the store works: before and after

Simulation. Everything runs on one computer.

## Before

Trackers start as soon as a page opens. Nobody is asked.

```mermaid
flowchart LR
  V["Visitor's browser"] -->|"opens a page"| S["Store server"]
  S -->|"page and both trackers"| V
  V -->|"visitor ID and page, not asked"| T["Tracker endpoints"]
  T --> L["Server log"]
  V -->|"name and email"| N["Newsletter signup"]
  N --> D[("MySQL: subscribers")]
```

## After (planned)

The visitor is asked first. The answer decides what loads.

```mermaid
flowchart LR
  V["Visitor's browser"] -->|"opens a page"| K{"Consent banner"}
  K -->|"accept"| T["Only the accepted trackers"]
  K -->|"reject or no answer"| X["No tracker loads"]
  K -->|"saves the choice"| C["Consent API"]
  C --> H[("MySQL: consent history")]
  V -->|"name and email, purpose explained"| N["Newsletter signup"]
  N --> D[("MySQL: subscribers")]
  V -->|"copy or delete request"| R["User rights service"]
  R -->|"code checked first"| D
```

## What changes

| Part | Before | After |
|---|---|---|
| Trackers | Load for everyone | Load only after a yes |
| Choice | None | Accept, Reject or choose by category |
| Proof of consent | None | Each choice is saved with time and policy version |
| Personal data requests | Not possible | Copy or delete after an identity check |
