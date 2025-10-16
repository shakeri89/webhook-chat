# Next Chat Webhook

Minimal chat UI in Next.js that sends user messages to a webhook and shows the reply. The input is disabled and a "typing..." placeholder is shown while waiting for the response; it is replaced by the webhook reply when received.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` in the project root with:

```bash
WEBHOOK_URL=https://your-webhook-endpoint.example.com
```

Your webhook should accept `POST` with JSON body `{ "message": string }` and return JSON containing either a `reply` or `message` string field.

## Develop

```bash
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build && npm start
```

## Files

- API: `app/api/chat/route.ts` — forwards to `WEBHOOK_URL` and returns `{ output }` Or `{ message }`
- UI: `app/page.tsx` — shows messages, adds temporary `typing...`, then replaces it with the reply
