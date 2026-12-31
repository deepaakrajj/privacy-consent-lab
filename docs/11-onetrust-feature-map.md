# How this lab compares with OneTrust

OneTrust is a commercial privacy platform that many companies use. This page compares its **public documentation** with what was built here.

**No OneTrust product was used.** This is a comparison of ideas from reading, not from experience. Pages were read on December 30, 2026, and the product may change.

| Need | In this lab | In OneTrust, according to its public pages | Source |
|---|---|---|---|
| Stop trackers before consent | Klaro. Scripts have `type="text/plain"` and a service name. | Scripts have `type="text/plain"` and a category class, such as `optanon-category-C0002` | [1] |
| Group trackers | Analytics and marketing | Numbered categories. The examples are C0002 Performance, C0003 Functional and C0004 Targeting. | [1] |
| Reject or accept everything | Reject all and Accept all buttons | `RejectAll()` and `AllowAll()` in its web tools. Strictly necessary items stay on. | [2] |
| Open the choices again | Cookie settings on every page | `ToggleInfoDisplay()` opens the preference center | [2] |
| React when a choice changes | A watcher in `consent-save.js` | `OnConsentChanged()` | [2] |
| Keep proof of consent | A database row with random ID, time, categories and policy version | A consent receipt with identifier, purposes and their versions, and the time | [3] |
| Record a withdrawal | A new "withdraw" row | A receipt with the type `WITHDRAWN` | [3] |
| Respect the browser privacy signal | Ads tracking is removed, and the server refuses it | A setting for the targeting category | [4] |
| Copy or delete requests | A form with a one-time code | Request intake through a portal, automated identity check, data discovery and deletion | [5] |
| Data inventory | One document, updated by hand | Automated data mapping and an inventory of assets, processes and vendors | [6] |
| Impact assessment | One document, written by hand | Assessment workflows that can fill in answers from company documents | [6] |
| Data incidents | Written steps only | Records the incident and gives guidance on when to notify | [6] |

## Main differences

- **Identity:** the lab uses a random ID. The OneTrust page gives an email address as an example identifier, so one person can be recognized across systems. That is more useful to a business, and it needs more protection.
- **Size:** the lab covers one small store and two trackers. A platform covers many sites, systems and teams.
- **Finding data:** the lab knows its data because one person built it. Large companies need tools to find personal data they have forgotten.
- **Upkeep:** this lab depends on one person updating documents by hand.

## Questions to answer before moving to a platform

1. Which category does each tracker belong to?
2. Which identifier will link a choice to a person, if any?
3. Can the old consent history be moved, and is it still valid?
4. Who checks that every script is blocked before consent, after the move?

## Sources

1. [Blocking scripts before consent](https://my.onetrust.com/articles/en_US/Knowledge/UUID-518074a1-a6da-81c3-be52-bae7685d9c94)
2. [Web JavaScript methods](https://developer.onetrust.com/onetrust/docs/javascript-api)
3. [Create consent receipts](https://developer.onetrust.com/onetrust/reference/createconsentreceiptusingpost.md)
4. [Honoring Global Privacy Control](https://www.onetrust.com/blog/global-privacy-control-how-to-honor-consumer-opt-out-requests/)
5. [Privacy rights automation](https://www.onetrust.com/products/privacy-rights-automation/)
6. [Privacy automation](https://www.onetrust.com/solutions/privacy-automation/)

OneTrust is a trademark of its owner. This project is not connected with or approved by OneTrust.
