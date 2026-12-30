# Requirements and use cases

Simulation. The client is a fake online store. Not legal advice.

## What the client asked for

"We want to know how people use our site, but we want to ask them first and respect their answer."

## Requirements

| ID | The store must... | Fixes gap | How we test it |
|---|---|---|---|
| R1 | Load no tracker before the visitor agrees | G1 | Open the site as a new visitor. There are 0 tracker requests and 0 tracker cookies. |
| R2 | Show Accept and Reject side by side, with the same size and one click each | G2 | Count the clicks and compare the buttons |
| R3 | Let visitors choose analytics and marketing separately | G2, G3 | Accept only analytics. Marketing does not load. |
| R4 | Treat no answer as no | G3 | Ignore the banner and browse. There are 0 tracker requests. |
| R5 | Let visitors change their mind from every page | G4 | Open the choices again from each of the 3 pages |
| R6 | Stop trackers and delete their cookies after withdrawal | G4 | Withdraw, then check cookies and requests |
| R7 | Save each choice with a random visitor ID, time, categories and policy version | G5 | Make a choice and read the database row |
| R8 | Keep the history of choices | G5 | Accept, then withdraw. Both records exist. |
| R9 | Refuse bad data sent to the consent service | G5 | Send bad requests. The answer is 400. |
| R10 | Explain at signup why the name and email are needed | G6 | Read the form |
| R11 | Give people a copy of their data after an identity check | G7 | Request a copy with the right code and with a wrong code |
| R12 | Delete a person's data after an identity check, and record what was deleted or kept | G7 | Delete, then search the database |
| R13 | Set a time limit for each type of data | G8 | Read the data inventory |
| R14 | Respect the browser privacy signal | G9 | Turn the signal on. Marketing stays off. (Part 2) |

## Use cases

**UC1: New visitor says no**
1. Maya opens the store. A banner asks for her choice.
2. She clicks Reject.
3. The store works normally. No tracker runs. Her choice is saved.

**UC2: Visitor says yes to one thing**
1. Leo opens the choices and turns on analytics only.
2. Analytics runs. Marketing does not.

**UC3: Visitor changes her mind**
1. Ana accepted everything last week.
2. She opens Privacy choices and turns everything off.
3. The trackers stop and their cookies are deleted. Both choices stay in the history.

**UC4: Subscriber asks for a copy of his data**
1. Sam enters his email and asks for a copy.
2. He receives a code and enters it. In this lab, the code appears only in a local log.
3. He gets his data. A wrong code gives him nothing.

**UC5: Subscriber asks for deletion**
1. Sam asks for deletion and enters his code.
2. His name and email are deleted.
3. The store keeps a small record that the request was completed, without his name or email.

## Not included

Login, shopping cart, payments and real emails.
