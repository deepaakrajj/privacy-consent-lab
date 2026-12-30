# Before: what the store did without asking

Simulation. Recorded on December 29, 2026 in a private browser window (Brave).

One visitor opened 5 pages. The store never asked for permission.

| Cookie | Set by | Lifetime | Asked first? |
|---|---|---|---|
| demo_analytics_id | Fake analytics tracker | 365 days | No |
| demo_marketing_id | Fake marketing tracker | 90 days | No |

| Tracker | Requests received |
|---|---|
| Analytics | 5 |
| Marketing | 5 |

## Files

- 01-cookies.png: both cookies in the browser
- 02-requests.png: 6 tracker requests, from 3 of the 5 page visits
- 03-home.png: the home page, with no consent question
- tracker-requests.txt: server log for this one visitor. Earlier test visits were left out.
