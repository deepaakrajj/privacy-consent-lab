# Data inventory

Simulation. All data is fake. Not legal advice. The time limits are choices for this lab, not limits set by law.

"Legal basis" is a GDPR and LGPD idea. California law uses notice and the right to opt out instead.

## Cookies

| Cookie | Purpose | Legal basis | Stored in | Kept for | Who can see it | Status |
|---|---|---|---|---|---|---|
| demo_analytics_id | Count visits and pages | Consent | Browser | 90 days (was 365) | Visitor, store | Exists |
| demo_marketing_id | Follow interest for ads | Consent | Browser | 90 days | Visitor, store | Exists |
| store_consent | Remember the visitor's choice | Needed to respect the choice | Browser | 180 days | Visitor, store | Exists |
| store_visitor_id | Link a choice to a random number, never to a name | Needed to prove the choice | Browser | 180 days | Visitor, store | Exists |

## Data sent by the trackers

| Field | Purpose | Legal basis | Stored in | Kept for | Who can see it | Status |
|---|---|---|---|---|---|---|
| visitorId | Recognize the same browser | Consent | Server log | Now no limit. Target 30 days. | Store administrator | Exists |
| page | Know which page was opened | Consent | Server log | Now no limit. Target 30 days. | Store administrator | Exists |
| referrer | Know which page came before (marketing only) | Consent | Server log | Now no limit. Target 30 days. | Store administrator | Exists |

## Data in the database

| Field | Purpose | Legal basis | Stored in | Kept for | Who can see it | Status |
|---|---|---|---|---|---|---|
| subscribers.name | Greet the reader | Consent | MySQL | Until deletion, at most 24 months | Store administrator | Exists |
| subscribers.email | Send the newsletter | Consent | MySQL | Same as name | Store administrator | Exists |
| subscribers.id | Number the row | Consent, as part of the signup | MySQL | Same as name | Store administrator | Exists |
| subscribers.created_at | Know when the person signed up | Consent, as part of the signup | MySQL | Same as name | Store administrator | Exists |
| Consent history: visitor ID, time, categories, policy version | Prove what was chosen and when | Legal duty to prove consent | MySQL | 24 months | Store administrator | Exists |
| Identity check code | Confirm who is asking | Legal duty to answer the request safely | MySQL, in scrambled form (hash) | 10 minutes | Nobody can read it in the database. In this lab, the code appears in a local log. | Exists |
| Request record: type, date, result | Prove that a request was completed | Legal duty to show it was done | MySQL | 24 months | Store administrator | Exists |

## Seen but not saved

The server sees the visitor's IP address, because every internet connection needs one. The store does not save it.

## What we found

1. **The name is not needed.** A newsletter works with only an email. The name is now optional.
2. **365 days is too long** for counting visits. The analytics cookie now lasts 90 days.
3. **Old database rows are now deleted automatically**, when the store starts and every 24 hours. The server log has no automatic limit yet, so its 30 days is still a target.
4. **One person can see everything.** In a real company, only staff who need the data should have access.
