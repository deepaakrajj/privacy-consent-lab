# Vendor privacy review

Simulation. "SampleMail" is a made-up company, and all of its answers are made up. Not legal advice.

## The request

The store wants SampleMail to send its newsletter. SampleMail would receive the email addresses and optional names of all subscribers.

## Decision

**Approve only after three points are fixed:** V3, V5 and V7.

| ID | Question | Sample answer | Result |
|---|---|---|---|
| V1 | What data do you need? | Email, and name if available | OK. Send only the email if the name is not used. |
| V2 | What will you use it for? | Sending our newsletter | OK |
| V3 | Will you use it for anything else? | "To improve our services and for partner offers" | **Fix.** Partner offers must be removed from the contract. |
| V4 | Who else receives it? | One hosting company, named in the contract | OK |
| V5 | How long do you keep it after the contract ends? | "As long as necessary" | **Fix.** Ask for deletion within 30 days, with written proof. |
| V6 | How do you protect it? | Encryption, two-step login, yearly outside audit | OK after we see the audit report |
| V7 | How fast will you tell us about a data breach? | "Without unreasonable delay" | **Fix.** Ask for 24 hours. The store's own deadline can be 72 hours. |
| V8 | Can you delete one person when we ask? | Yes, through an API | OK. Test it before the start. |
| V9 | Where is the data stored? | In the United States | Check transfer rules if there are EU or Brazilian subscribers |

## What the contract must say

California's rules list what a contract with a service provider needs [1]. In short:

- The exact purpose, not a general description
- No selling or sharing, and no use for other purposes
- The same level of protection that the store must give
- The store may check that the rules are followed, and stop misuse
- Help with copy and delete requests
- Any company the vendor uses must follow the same rules

A contract alone is not enough. A store that never checks its vendor may not be able to say that it did not know about a problem [1].

## After approval

Check again every 12 months, and when the vendor changes its purpose, its location or the companies it uses.

## Source

1. [CCPA regulations, Section 7051](https://cppa.ca.gov/regulations/pdf/ccpa_statute_eff_20260101.pdf)
