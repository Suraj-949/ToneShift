# ToneShift

ToneShift is a web app that rewrites text in a selected tone using the Groq API. Enter up to 4,000 characters, choose a tone and length, and copy the rewritten result. The app does not require an account or keep an app-side history.

## Features

- Seven tones: Professional, Casual / Friendly, Concise, Persuasive / Sales, Witty / Fun, LinkedIn style, and Twitter / X style.
- Length preferences: Shorter, Medium (approximately the original length), and Longer.
- Word and character counts, loading and error feedback, and one-click copy.
- Responsive interface for phone and desktop layouts.
- Express API validates requests and returns the transformed text with word and character counts.

Text submitted for rewriting is sent to Groq for processing. Avoid submitting sensitive information; the app itself does not save a history of submitted text.

## Tech stack

- **Client:** React, Vite, Tailwind CSS
- **Server:** Node.js, Express, Groq JavaScript SDK
- **AI provider:** Groq chat completions

## Project structure

```text
client/
  src/
    components/       UI components
    data/tones.js     Available tones and length options
    lib/transform.js  API client and response handling
  package.json
server/
  controller/         Request validation and Groq integration
  routes/             Transform API route
  index.js            Express app, CORS, and health check
  package.json
```

## Requirements

- Node.js and npm
- A Groq API key

## Run locally

Install dependencies in each app directory:

```bash
cd server
npm ci
cd ../client
npm ci
```

Create `server/.env` with your own Groq API key:

```dotenv
GROQ_API_KEY=your_groq_api_key
# Optional:
PORT=5000
GROQ_MODEL=openai/gpt-oss-20b
CORS_ORIGIN=http://localhost:5173
```

Start the backend from the `server` directory:

```bash
node index.js
```

In a second terminal, start the frontend from the `client` directory:

```bash
npm run dev
```

Open the local URL printed by Vite (by default, `http://localhost:5173`). During development, Vite proxies `/api` requests to the backend at `http://localhost:5000`.

## Configuration

### Server

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `GROQ_API_KEY` | Yes | — | API key used by the server to call Groq. Keep this secret and only configure it on the server. |
| `PORT` | No | `5000` | Port used by the Express server. |
| `GROQ_MODEL` | No | `openai/gpt-oss-20b` | Groq model identifier for chat completions. |
| `CORS_ORIGIN` | No | — | Additional allowed browser origin for a separately hosted frontend. |

### Client

Set `VITE_API_BASE` to the API server's base URL when the client and API are deployed on different origins. Leave it unset when serving both from the same origin; local development uses the Vite proxy. This variable is included in the client bundle, so do not put secrets in it.

## API

### `GET /`

Health check. Returns a success status and an API-running message.

### `POST /api/transform`

Request JSON:

```json
{
  "text": "Text to rewrite",
  "tone": "professional",
  "length": "same"
}
```

Supported `tone` values are `professional`, `casual`, `concise`, `persuasive`, `witty`, `linkedin`, and `twitter`. Supported `length` values are `same`, `shorter`, and `longer`. The client maps its `medium` option to `same`.

Successful response:

```json
{
  "success": true,
  "output": "Rewritten text",
  "words": 2,
  "chars": 14
}
```

Invalid input returns a `400` response; an AI-provider or transformation failure returns `502`. Text must be non-empty and no longer than 4,000 characters.

## Client scripts

Run these commands from `client/`:

```bash
npm run dev      # Start the Vite development server
npm run build    # Create a production client build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run Oxlint
```
