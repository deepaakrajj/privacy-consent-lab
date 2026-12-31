# Rollout and rollback plan

Simulation. The roles are examples.

## Before the rollout

- [ ] All automatic tests pass on GitHub
- [ ] The business owner accepts the remaining risks in the impact assessment
- [ ] Privacy and legal staff approve the banner text
- [ ] The database is backed up
- [ ] Staff have read the change notice
- [ ] One person is responsible for the decision to roll back

## Rollout

| Phase | Who sees it | Continue when |
|---|---|---|
| 1. Test copy | The project team | All test cases pass |
| 2. Small group | 5% of visitors for 2 days | No tracker runs without consent, and choices are saved |
| 3. Everyone | All visitors | The team checks results daily for 1 week |

This lab has no real visitors, so only phase 1 was done.

## When to roll back

- A tracker runs without consent
- Choices are not saved
- The store or the signup form does not work

## How to roll back

Go back to the last good version, for example v1.0:

```bash
git switch --detach v1.0
docker compose up -d --build --wait
```

Return to the newest version:

```bash
git switch main
docker compose up -d --build --wait
```

**Never go back to the version tagged `before`.** It tracks people without asking. If no good version is available, close the store page until it is fixed.

The database does not need to change. Version v1.0 works with the newer data.

If the banner tool itself fails, no tracker runs. This was tested (T15).
