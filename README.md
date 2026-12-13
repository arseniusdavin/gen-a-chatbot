# Gen A Academy Chatbot

> **Sample data.** Gen A Academy is shown as an example school. The prices, schedules, student achievements and contact details are made up for this demo.

A chatbot for marketing and customer service at a school. It answers questions in Indonesian, using only the information in one text file. Visitors can type or speak, and the bot replies with text and voice.

Built with React, TypeScript, Vite and the Gemini API.

## Run it

You need [Node.js](https://nodejs.org) and a [Gemini API key](https://aistudio.google.com).

1. Install the packages: `npm install`
2. Copy `.env.example` to `.env.local` and add your API key.
3. Start the app: `npm run dev`
4. Open http://localhost:3000

To use it for a real school, replace `public/data/knowledgeBase.txt` with real information and remove the sample-data notices in `App.tsx` and `services/geminiService.ts`.

## Change the content

| What | Where |
|---|---|
| Information the bot answers from | `public/data/knowledgeBase.txt` |
| Suggested questions, title and welcome message | `App.tsx` |
| Tone and rules | `services/geminiService.ts` |

## Before you put it online

The Gemini key is built into the web page, so anyone who visits can copy it. This is fine on your own computer. For a public site, move the Gemini calls to a small server and keep the key there.

The cost shown under each answer is a rough estimate, not the real Gemini price.

## License

MIT. See [LICENSE](LICENSE).
