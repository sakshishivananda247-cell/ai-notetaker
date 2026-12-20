# StudyBuddy AI: AI Notetaker

A Next.js web app for writing notes and using AI to summarize them, pull out action items, clean up text, suggest titles and tags, generate quiz questions, and search by meaning.

Built for Milestone 2 (Full Stack Frontend & AI-Powered Application Development).

## Problem it solves

Students and professionals write messy notes and never revisit them. turns raw text into summaries, to-do lists and study questions, and lets you find a note by describing it instead of remembering exact words.

## Features

- Create, read, update and delete notes (CRUD)
- Controlled form with validation
- Tag filter and keyword search
- AI tools: summarize, action items, title and tags, clean-up, quiz
- AI semantic search ("search by meaning")
- Loading and error states on every AI call
- Responsive layout (mobile and desktop)

## Concepts used

| Requirement                                       | Where                                       |
| ------------------------------------------------- | ------------------------------------------- |
| Next.js routing                                   | `app/page.js`, `app/new`, `app/notes/[id]`  |
| Components, props, reusable UI                    | `components/*`                              |
| useState / useEffect                              | `NoteEditor`, `NotesContext`, `app/page.js` |
| Context API (createContext, Provider, useContext) | `context/NotesContext.js`                   |
| Conditional and list rendering                    | `NoteList`, `EmptyState`, `AIPanel`         |
| Tailwind (Flexbox, Grid, responsive)              | all components, `tailwind.config.js`        |
| Fetch API + loading/error handling                | `lib/ai.js`, `app/page.js`, `AIPanel`       |
| AI integration (Google Gemini)                    | `app/api/ai/route.js`                       |

## Run locally

```bash
npm install
cp .env.example .env.local   # then paste your Gemini key
npm run dev
```

Open http://localhost:3000. Get a free key at https://aistudio.google.com/apikey

The key is read only in `app/api/ai/route.js` (server side) and is never sent to the browser. `.env.local` is in `.gitignore`.

## Deploy (Vercel)

1. Push this folder to GitHub.
2. Import the repo at vercel.com.
3. Add `GEMINI_API_KEY` under Settings > Environment Variables.
4. Deploy.

## Data storage

Notes are stored in the browser (`localStorage`) through the Context provider. To use a real backend later, replace the functions in `context/NotesContext.js` with `fetch` calls to your API.
