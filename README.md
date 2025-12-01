# Chat App - Turborepo

A ChatGPT-style application built with Turborepo, React, TypeScript, TailwindCSS, and Express.

## Tech Stack

- **Monorepo**: Turborepo + pnpm workspaces
- **Frontend**: React 18 + Vite + TypeScript + TailwindCSS
- **Backend**: Node.js + Express + TypeScript
- **Shared**: TypeScript types package

## Project Structure

```
turbo-repo/
├── apps/
│   ├── web/          # React frontend (Vite)
│   └── api/          # Express backend
├── packages/
│   └── shared/       # Shared TypeScript types
├── turbo.json
└── package.json
```

## Features

- **Landing Page**: Welcome screen with quick-start suggestions
- **Collapsible Sidebar**: Session list, new chat button, user info
- **Chat Interface**: Real-time messaging with table data display
- **Session Management**: URL-based sessions with history
- **Dark/Light Theme**: Toggle with system preference detection
- **Feedback System**: Like/dislike on assistant responses

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm 9+

### Installation

```bash
# Install pnpm in system if not
npm install -g pnpm

# Install dependencies
pnpm install

# Run development servers
pnpm dev
```

The app will be available at:

- Frontend: http://localhost:3000
- Backend: http://localhost:3001

## API Endpoints

| Method | Endpoint                                     | Description               |
| ------ | -------------------------------------------- | ------------------------- |
| POST   | `/api/sessions`                              | Create new session        |
| GET    | `/api/sessions`                              | Get all sessions          |
| GET    | `/api/sessions/:id`                          | Get session with messages |
| POST   | `/api/sessions/:id/messages`                 | Send message              |
| PATCH  | `/api/sessions/:id/messages/:msgId/feedback` | Update feedback           |
