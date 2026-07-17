# DnD Character Sheet

A full-stack web application for managing Dungeons & Dragons character sheets. Track your character's stats, spells, items, special abilities, and notes — all in one place.

## Project Structure

```
dnd-sheet/
├── be/   # Node.js REST API (Express)
└── fe/   # Vue 3 frontend (Vite)
```

## Tech Stack

### Backend (`be/`)
- **Runtime**: Node.js
- **Framework**: Express
- **Database**: SQLite (development) / PostgreSQL (production)
- **API Docs**: Swagger UI — available at `/api-docs`

### Frontend (`fe/`)
- **Framework**: Vue 3
- **Build tool**: Vite
- **State management**: Pinia
- **Routing**: Vue Router
- **Rich text editor**: TipTap

## Features

- Character management (name, image, description)
- Full D&D stats sheet (ability scores + all skills)
- Spell tracking with level, category, damage, and usage state
- Inventory management with usage tracking
- Special abilities and notes per character
- Rich-text notes editor

## Getting Started

### Prerequisites

- Node.js >= 18
- npm

### Backend

```bash
cd be
npm install
cp .env.example .env   # configure your environment
npm run migrate        # initialize the database
npm run dev            # start dev server on port 3001
```

### Frontend

```bash
cd fe
npm install
npm run dev            # start dev server on port 5173
```

### Environment Variables

See `be/.env.example` for all available options:

| Variable      | Description                        | Default              |
|---------------|------------------------------------|----------------------|
| `NODE_ENV`    | `development` (SQLite) or `production` (PostgreSQL) | `development` |
| `PORT`        | API server port                    | `3001`               |
| `DB_PATH`     | SQLite database file path          | `./database.sqlite`  |
| `PG_HOST`     | PostgreSQL host                    | `localhost`          |
| `PG_PORT`     | PostgreSQL port                    | `5432`               |
| `PG_DATABASE` | PostgreSQL database name           | `dnd_sheet`          |
| `PG_USER`     | PostgreSQL user                    | `postgres`           |
| `PG_PASSWORD` | PostgreSQL password                | —                    |

## API Overview

| Method | Endpoint                                      | Description                        |
|--------|-----------------------------------------------|------------------------------------|
| CRUD   | `/api/character`                              | Character management               |
| CRUD   | `/api/character-stats`                        | Ability scores & skills            |
| CRUD   | `/api/character-spell-abilities-and-items`    | Spells, items & special abilities  |
| CRUD   | `/api/character-notes`                        | Character notes                    |

Full interactive documentation is available at `http://localhost:3001/api-docs` when the backend is running.
