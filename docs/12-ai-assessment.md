# Privacy assessment of one AI use case

Simulation. Not legal advice. Nothing here was built. This is a review of an idea before anyone builds it. Date: December 30, 2026.

## The idea

The store wants a chatbot that answers customer questions about products and orders. An outside company would provide the AI model.

## Decision

**Do not start yet.** Start with a small version that answers product questions only and has no access to customer data. Review again before it can see orders, names or emails.

## What data could be involved

| Data | Needed for product questions? | Problem |
|---|---|---|
| The question itself | Yes | People may type private details that nobody asked for |
| Name, email, order | No | The bot could show them to the wrong person |
| Chat history | Only during the chat | It becomes a large store of personal data if it is kept |
| Subscriber list | No | It was collected for a newsletter, not for AI |

## Risks

| ID | What could go wrong | Level | What to do first |
|---|---|---|---|
| A1 | People do not know they are talking to AI | High | Say it at the start of the chat. In the EU this has been a duty since August 2, 2026, unless it is obvious [1]. |
| A2 | The AI company uses the chats to train its model | High | Forbid it in the contract, and check the setting. A trained model is not always anonymous [2]. |
| A3 | People type health, payment or other private details | High | Warn next to the text box, remove obvious details such as card numbers before sending, and delete chats after 30 days |
| A4 | The bot gives a wrong answer about privacy rights | Medium | Send privacy questions to the Privacy choices page, not to the model |
| A5 | Someone tricks the bot into showing other people's data | High if it can read customer data | Give the bot no access to customer data |
| A6 | A person cannot get a copy of their chat or delete it | Medium | Give each chat a number, and include chats in the copy and delete process |
| A7 | The bot makes decisions about people, such as refusing a refund | High | The bot gives information only. A person decides. |
| A8 | Chats are sent to another country | Medium | Ask where the data goes, and check the rules for transfers |

## Conditions before starting

- [ ] The chat says clearly that it is AI, and offers a person instead
- [ ] The contract forbids training on the chats
- [ ] The bot cannot read the customer database
- [ ] Chats are deleted after 30 days, and this is tested
- [ ] The data inventory and the privacy page include the chat
- [ ] Someone tried to make the bot reveal private data, and it failed

## Sources

1. [EU AI Act, Article 50, European Commission service desk](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50), and [a law firm's summary of the start date](https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force)
2. [European Data Protection Board, Opinion 28/2024 on AI models](https://edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf)
