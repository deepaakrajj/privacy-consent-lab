# Gap list: what is wrong today

Simulation. Not legal advice. This list describes the store at the Git tag "before".

**High** means visitors are tracked or lose control of their data right now.
**Medium** means information or a process is missing.

| ID | Gap | Proof | Why it matters | Related rule | Level | Fixed in |
|---|---|---|---|---|---|---|
| G1 | Trackers run before the visitor is asked | evidence/before/tracker-requests.txt: 10 requests, no question asked | People are followed without knowing it | ePrivacy Directive Art. 5(3) | High | Step 4 |
| G2 | There is no way to say no | evidence/before/03-home.png | A choice with one option is not a choice | GDPR Art. 4 and 7 | High | Step 4 |
| G3 | The privacy page says that using the site means accepting all cookies | evidence/before/02-requests.png | Browsing is not the same as agreeing | GDPR Art. 4, CCPA Section 7004 | High | Step 4 |
| G4 | There is no way to change your mind, and cookies last up to 365 days | evidence/before/01-cookies.png | Tracking continues for months | GDPR Art. 7, LGPD Art. 8 | High | Step 4 |
| G5 | Choices are not recorded | db/init.sql has no table for consent | The store cannot prove that anyone agreed | GDPR Art. 7, LGPD Art. 8 | High | Step 5 |
| G6 | The signup form does not explain how the name and email are used | public/newsletter.html | People cannot decide without information | GDPR Art. 13, CCPA Section 7012, LGPD Art. 9 | Medium | Steps 3 and 4 |
| G7 | People cannot see or delete their data | src/server.js has no such feature | These are basic privacy rights | GDPR Art. 15 and 17, LGPD Art. 18 | High | Step 7 |
| G8 | Nothing says how long data is kept | db/init.sql has no end date for subscribers | Old data is a risk with no benefit | GDPR Art. 5, CCPA Section 7012 | Medium | Steps 3 and 7 |
| G9 | A browser privacy signal (Global Privacy Control) is ignored | src/server.js does not check for it | Some visitors have already said no through their browser | CCPA Section 7025 | Medium | Step 10 |

## What already works

- Form input is checked, and the database is protected against harmful input (prepared statements).
- The signup reply does not reveal whether an email is already on the list.
- Passwords are not stored in the repository.

## Limits of this review

- One person reviewed a small demo store on one computer, in one browser.
- The trackers are fake and local. No data went to another company.
- Which laws apply to a real store depends on where it operates, its size and its customers. A lawyer decides that.
