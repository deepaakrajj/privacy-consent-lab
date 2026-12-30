# Privacy impact assessment

Simulation. Not legal advice. Date: December 30, 2026.

## What we assessed

The demo store after the privacy fixes: two optional trackers, a newsletter signup, saved consent choices, and requests to copy or delete data.

**Result:** the store can go live as a demo with fake data. Four things must be fixed before any real use. They are marked "Fix first" below.

## Is the data needed?

| Data | Needed? | Decision |
|---|---|---|
| Email | Yes, to send the newsletter | Keep |
| Name | No | Optional |
| Analytics and marketing IDs | No, the store works without them | Off until the visitor agrees |
| Random visitor ID and choice | Yes, to prove the choice | Keep, never linked to a name or email |

## Risks

Likelihood and harm are the assessor's judgment: Low, Medium or High.

| ID | What could go wrong | Likelihood and harm before | What we did | Risk that remains |
|---|---|---|---|---|
| P1 | People are tracked without agreeing | High, High | Trackers load only after a yes. Tested: 0 requests without consent. | Low |
| P2 | Someone copies or deletes another person's data | High, High | 6-digit code, 10 minutes, 5 guesses, one use, and it works for one type of request only | Low |
| P3 | Someone finds out who is on the email list | Medium, Medium | The signup and request pages give the same answer for every email | Low |
| P4 | Data is kept too long | High, Medium | Old database rows are deleted every 24 hours. Tested. | Medium. The server log has no limit yet. |
| P5 | Database theft through harmful input | Medium, High | Input checks and prepared statements. Tested. | Low |
| P6 | Data is read while it travels | Low here, High on the internet | Everything stays on one computer | **Fix first:** use HTTPS |
| P7 | The code is seen by the wrong person | Low here, High in real use | The code appears only in a local log, for this lab | **Fix first:** send it by real email and remove it from the log |
| P8 | A tracker sends data although the visitor said no | Low, High | The browser blocks trackers | **Fix first:** the server accepts tracker data without checking consent |
| P9 | A choice is not saved because the connection fails | Low, Medium | The browser shows an error in its console | Medium. There is no automatic retry. |
| P10 | Someone signs up another person's email | Medium, Low | The person can delete the data | **Fix first:** ask people to confirm their email before adding them |
| P11 | One administrator can see all data | Medium, Medium | Names are optional and data is limited | Medium. A real team needs separate access rights. |

## Who should decide

In a real project, the business owner accepts or rejects the remaining risks, with advice from privacy and legal staff. Nobody has done that here, because the store is not real.

## When to review again

Before adding a new tracker, a new data field, a new company that receives data, or real visitors.
