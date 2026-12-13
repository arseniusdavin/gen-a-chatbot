# Gen A Chatbot

A chatbot for marketing and customer service. It answers questions in Indonesian, using only the information in one text file. Visitors can type or speak, and the bot replies with text and voice.

Built with React, TypeScript, Vite and the Gemini API.

## Run it

You need [Node.js](https://nodejs.org) and a [Gemini API key](https://aistudio.google.com).

1. Install the packages: `npm install`
2. Copy `.env.example` to `.env.local` and add your API key.
3. Fill in `public/data/knowledgeBase.txt`. It is an empty template, so the bot cannot answer real questions until you do.
4. Start the app: `npm run dev`
5. Open http://localhost:3000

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
