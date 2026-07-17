# DnD Character Sheet API

REST API for managing DnD character sheets.

## Features

- Manage multiple character sheets
- Character background information
- Character statistics, attributes, and abilities
- Spells, special abilities, and items management
- Campaign notes
- SQLite for development, PostgreSQL for production
- Swagger/OpenAPI documentation

## Installation

```bash
npm install
```

## Environment Configuration

Copy `.env.example` to `.env` and configure your environment variables:

```bash
cp .env.example .env
```

### Development (SQLite)
```env
NODE_ENV=development
PORT=3000
DB_PATH=./database.sqlite
```

### Production (PostgreSQL)
```env
NODE_ENV=production
PORT=3000
PG_HOST=localhost
PG_PORT=5432
PG_DATABASE=dnd_sheet
PG_USER=postgres
PG_PASSWORD=your_password
```

## Database Setup

Run migrations to create the database tables:

```bash
npm run migrate
```

## Running the Application

### Development mode (with auto-reload)
```bash
npm run dev
```

### Production mode
```bash
npm start
```

## API Documentation

Once the server is running, access the Swagger documentation at:
```
http://localhost:3000/api-docs
```

## API Endpoints

### Character
- `GET /api/character` - Get all characters
- `GET /api/character/:id` - Get character by ID
- `POST /api/character` - Create new character
- `PUT /api/character/:id` - Update character
- `DELETE /api/character/:id` - Delete character

### Character Stats
- `GET /api/character-stats` - Get all character stats
- `GET /api/character-stats/:id` - Get character stats by ID
- `GET /api/character-stats/character/:characterId` - Get stats by character ID
- `POST /api/character-stats` - Create new character stats
- `PUT /api/character-stats/:id` - Update character stats
- `DELETE /api/character-stats/:id` - Delete character stats

### Character Spell Abilities & Items
- `GET /api/character-spell-abilities-and-items` - Get all spell abilities and items
- `GET /api/character-spell-abilities-and-items/:id` - Get by ID
- `GET /api/character-spell-abilities-and-items/character/:characterId` - Get by character ID
- `POST /api/character-spell-abilities-and-items` - Create new spell abilities and items
- `PUT /api/character-spell-abilities-and-items/:id` - Update spell abilities and items
- `DELETE /api/character-spell-abilities-and-items/:id` - Delete spell abilities and items

### Character Notes
- `GET /api/character-notes` - Get all character notes
- `GET /api/character-notes/:id` - Get character notes by ID
- `GET /api/character-notes/character/:characterId` - Get notes by character ID
- `POST /api/character-notes` - Create new character notes
- `PUT /api/character-notes/:id` - Update character notes
- `DELETE /api/character-notes/:id` - Delete character notes

## Database Schema

The application uses the following tables:

- `characters` - Character background information
- `character_stats` - Character statistics, attributes, and abilities
- `character_spell_abilities_items` - Special abilities and notes
- `spells` - Spell information
- `items` - Item information
- `character_notes` - Campaign notes

All character-related tables have foreign key relationships with cascade delete to ensure data integrity.

## Improvements Made

Based on the original API specifications, the following improvements were made:

1. **Foreign Key relationships**: All character-related tables have proper FK constraints with CASCADE DELETE
3. **Normalized spells and items**: Created separate tables for spells and items instead of storing them as JSON
4. **Fixed typo**: Changed "notex" to "notes" in character-spell-abilities-and-items
5. **Added timestamp fields**: createdAt and updatedAt for tracking
6. **Enum constraints**: Added CHECK constraint for spell categories (offense, defense, stealth, utility)
7. **Default values**: Added sensible defaults for attributes (10) and abilities (0)
