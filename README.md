# Backend - WhatsApp Web Clone

## Setup
1. Copy .env.example to .env and add MONGO_URI
2. npm install
3. npm run dev (or npm start)

## Seed DB
- Put sample JSON files into src/scripts/payloads/ (extracted from the provided zip)
- Run: node src/scripts/process_payloads.js

API endpoints:
- POST /api/webhook     -> accepts webhook JSON (same processing as script)
- GET  /api/conversations -> list conversations (grouped by wa_id)
- GET  /api/conversations/:wa_id/messages -> messages for conversation
- POST /api/conversations/message -> create outgoing message (demo)
