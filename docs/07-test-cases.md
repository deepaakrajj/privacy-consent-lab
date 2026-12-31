# Test cases

Simulation. "Auto" tests run on GitHub after every change. "Hand" tests were done once, on December 30, 2026.

| ID | Requirement | Test | Expected result | Type | Result |
|---|---|---|---|---|---|
| T1 | R1, R4 | Open all 3 pages without choosing | 0 trackers, 0 tracker cookies | Auto and hand | Pass |
| T2 | R2 | Click Reject all, then open all pages | 0 trackers, 0 tracker cookies | Auto and hand | Pass |
| T3 | R2 | Compare Reject all with Accept all | Same size, color and text size | Auto | Pass |
| T4 | R2 | Click Accept all | Both trackers run | Auto and hand | Pass |
| T5 | R3 | Turn on analytics only | Ads tracking does not run | Auto and hand | Pass |
| T6 | R5 | Open Cookie settings on each page | The settings open on all 3 pages | Auto | Pass |
| T7 | R6 | Accept, then turn off | Cookies are deleted, 0 trackers | Auto and hand | Pass |
| T8 | R7, R8 | Save a choice, then withdraw it | Both records exist, with time and policy version | Auto (Postman) | Pass |
| T9 | R9 | Send bad data to the consent service | Refused with code 400, nothing saved | Auto (Postman) | Pass |
| T10 | R10 | Read the signup form | It explains the use of name and email | Hand | Pass |
| T11 | R11 | Ask for a copy with a wrong, right and used code | Only the right, unused code works | Hand | Pass |
| T12 | R12 | Delete a subscriber | The data is gone, and a record without name or email remains | Hand | Pass |
| T13 | R13 | Add a subscriber from 2024 and restart | The old subscriber is deleted | Hand | Pass |
| T14 | R14 | Turn on the browser privacy signal and accept all | Ads tracking does not run | Auto and hand | Pass |
| T15 | Safety | Block the banner tool | No tracker runs | Auto | Pass |
| T16 | Safety | Send tracker data without consent | The server refuses it with code 403 | Auto and hand | Pass |

Not tested: other browsers by hand, phones, screen readers, and many visitors at once.
