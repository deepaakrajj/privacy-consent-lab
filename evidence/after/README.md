# After: what the store does now

Simulation. Recorded on December 30, 2026 in private browser windows (Brave).

| Visitor's choice | Tracker requests | Tracker cookies | Screenshots |
|---|---|---|---|
| No choice yet | 0 | 0 | 01, 02 |
| Reject all | 0 | 0 | 03, 04 |
| Accept all | 4 (2 pages, 2 trackers each) | 2 | 05, 06 |
| Accept, then turn off | 0 after turning off | 0 (both deleted) | 07, 08 |
| Accept all, with the browser privacy signal on | 2 (analytics on 2 pages, marketing 0) | Not captured in this test | 11 |
| Analytics only | 2 (analytics on 2 pages, marketing 0) | Not captured in this test | 09 |

The store_consent cookie remembers the visitor's choice. It is not used for tracking.

Tests 01 to 10 were done before the store supported the browser privacy signal. Brave sends this signal by default. With the current version, the same Accept all test in Brave runs analytics only, as shown in 11.

For test 4, the request list was cleared after tracking was turned off, so it shows only what happened afterwards.
