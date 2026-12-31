# What to do after a data breach

Simulation. Not legal advice. A breach means that personal data was seen, changed, lost or taken by someone who should not have it.

## Steps

| When | Step | Who |
|---|---|---|
| Hour 0 | Write down the time you found out. Legal deadlines can start here. | Person who found it |
| Hour 0 to 1 | Tell the privacy lead and the technical lead | Person who found it |
| Hour 1 to 4 | Stop the leak. Save the logs first, because a rebuild can delete them. | Technical lead |
| Hour 4 to 24 | Find out which data, how many people, which countries, and if it was encrypted | Technical and privacy leads |
| Hour 24 to 48 | Decide with legal staff who must be told | Privacy lead |
| Before hour 72 | Send the required notices. Missing details can follow later in the EU. | Privacy lead |
| After | Fix the cause, record everything, and review what went wrong | Everyone |

For this store, saving the log and stopping the store looks like this:

```bash
docker compose logs app > incident-log.txt
docker compose stop app
```

Keep that file private. It can contain visitor IDs and identity codes. Never add it to Git.

## Deadlines

| Place | Tell the authority | Tell the people | When it applies |
|---|---|---|---|
| EU | Within 72 hours | As soon as possible, if the risk is high | When there is a risk to people. No notice if a risk is unlikely, but it must still be recorded. [1] |
| California | Within 15 days of telling the people, if more than 500 residents must be told | Within 30 days | Only for listed data types, such as ID numbers, or an email with its password. A name and email alone are not on the list. [2] |
| Brazil | Within 3 business days | Within 3 business days | When it can seriously affect people and involves listed data, such as sensitive, financial or large-scale data [3] |

These rules change. Check them with legal staff during a real breach.

## Practice case

**What happened:** the subscriber list of the store (names and emails) was copied by a stranger.

| Question | Answer |
|---|---|
| Which data? | Names, emails and signup times. No passwords or payment data. |
| What can happen to people? | Spam, and fake emails that pretend to come from the store |
| EU | Probably tell the authority within 72 hours. Decide if the risk to people is high. |
| California | The state breach law probably does not require a notice, because name and email are not on its list |
| Brazil | Probably not, unless the list is large. Legal staff should confirm. |
| Good practice | Warn the subscribers anyway, so they can recognize fake emails |

This case was written, not practiced with a team.

## Sources

1. [European Data Protection Board, data breaches at a glance](https://www.edpb.europa.eu/system/files/2026-10/edpb_guidelines-at-a-glance_data_breaches_en_1.pdf)
2. [California Civil Code 1798.82](https://california.public.law/codes/civil_code_section_1798.82) (text copied by an unofficial site)
3. [ANPD Resolution 15 of 2024](https://www.normasbrasil.com.br/norma/resolucao-15-2024_458235.html) (in Portuguese, copied by an unofficial site)
