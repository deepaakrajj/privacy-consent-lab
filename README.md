# Privacy consent lab

A fake online store tracked its visitors without asking. This project finds the privacy gaps, fixes them, and shows the proof.

**Simulation.** The company, people and data are fake. This is not legal advice, and it does not claim that the store meets any law.

![Demo of the store before and after the fixes](docs/images/demo.gif)

The demo was recorded by running this code. The counts start again for each new visitor and when tracking is turned off.

## Results

| Test | Before | After |
|---|---|---|
| Visitor has not answered | Tracked: 10 requests in 5 page visits, 2 cookies | 0 tracker requests, 0 cookies |
| Visitor clicks Reject all | Not possible | 0 tracker requests, 0 tracker cookies |
| Visitor clicks Accept all | No choice given | Both trackers run |
| Visitor allows analytics only | Not possible | Analytics runs, marketing does not |
| Visitor changes their mind | Not possible | Tracker cookies deleted, 0 new requests |
| Proof of each choice | None | Saved with time and policy version, history kept |
| Copy or delete my data | Not possible | Works after an identity check |
| Data older than 24 months | Kept forever | Deleted automatically |

The consent service also passed 18 of 18 checks in [Postman](postman/results.txt).

### Before: tracked on the privacy page itself

![Six tracker requests before the fix](docs/images/before-requests.png)

### After: nothing runs until the visitor agrees

![Consent banner and no tracker requests](docs/images/after-banner.png)

These two pictures are cropped. The full screenshots are in the proof folders.

All proof: [before](evidence/before/README.md) and [after](evidence/after/README.md).

## Documents

1. [Three privacy laws compared](docs/01-privacy-laws.md)
2. [Gap list](docs/02-gap-list.md)
3. [Requirements and use cases](docs/03-requirements.md)
4. [Architecture, before and after](docs/04-architecture.md)
5. [Data inventory](docs/05-data-inventory.md)
6. [Privacy impact assessment](docs/06-impact-assessment.md)
7. [Problems and fixes](docs/problems.md)

## Tools

Node.js, Express, MySQL, Docker Compose, [Klaro](https://github.com/klaro-org/klaro-js) for the consent banner, and Postman.

## Run it

You need Docker.

```bash
cp .env.example .env
docker compose up -d --build --wait
```

Change the passwords in `.env` before you start. Then open http://localhost:3000.

To see the store before the fixes, check out the Git tag `before`.

## Known limits

- The trackers are fake and local. No outside company receives data.
- Browser tests were done by hand, in one browser (Brave).
- The server accepts tracker data without checking consent. The block is in the browser only.
- The identity code appears in a local log instead of a real email.
- The store has no HTTPS, because it runs on one computer.
- The browser privacy signal (Global Privacy Control) is not supported yet.
