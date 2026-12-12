# Bitsy Frontend

A responsive React + TypeScript + Vite frontend starter for **Bitsy**, our personal AI assistant and companion.

## What's included

- Responsive chat-style interface
- Friend mode and Assistant mode switch
- New conversation button and starter prompts
- Message composer with Enter-to-send (Shift+Enter for a new line)
- Voice button placeholder
- Memory preview page
- Quick settings preview
- Mobile sidebar layout

## Important: frontend preview only

This is the first frontend milestone. It does **not** connect to an AI model or backend yet. Messages are held in local React state and disappear when the page is refreshed. Voice, authentication, persistent conversations, and long-term memory will be added in later milestones.

No API keys are included in this frontend. AI provider keys must stay on the backend.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## GitHub

Create a repository named `Bitsy`, extract this ZIP, and push the project files to the repository. Do not upload `node_modules` or `.env` files.
