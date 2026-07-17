const db = require('../config/database');

const createTables = async () => {
  try {
    const isDevelopment = process.env.NODE_ENV === 'development';
    
    // Characters table
    if (isDevelopment) {
      await db.run(`
        CREATE TABLE IF NOT EXISTS characters (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          characterName TEXT NOT NULL,
          image TEXT,
          description TEXT,
          createdAt TEXT DEFAULT CURRENT_TIMESTAMP
        )
      `);
      
      // Character stats table
      await db.run(`
        CREATE TABLE IF NOT EXISTS character_stats (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          fkCharacterId INTEGER NOT NULL,
          stamina INTEGER DEFAULT 0,
          strength INTEGER DEFAULT 10,
          dexterity INTEGER DEFAULT 10,
          constitution INTEGER DEFAULT 10,
          intelligence INTEGER DEFAULT 10,
          wisdom INTEGER DEFAULT 10,
          charisma INTEGER DEFAULT 10,
          acrobatics INTEGER DEFAULT 0,
          animalHandling INTEGER DEFAULT 0,
          arcana INTEGER DEFAULT 0,
          athletics INTEGER DEFAULT 0,
          deception INTEGER DEFAULT 0,
          history INTEGER DEFAULT 0,
          insight INTEGER DEFAULT 0,
          intimidation INTEGER DEFAULT 0,
          medicine INTEGER DEFAULT 0,
          nature INTEGER DEFAULT 0,
          perception INTEGER DEFAULT 0,
          performance INTEGER DEFAULT 0,
          persuasion INTEGER DEFAULT 0,
          religion INTEGER DEFAULT 0,
          sleightOfHand INTEGER DEFAULT 0,
          stealth INTEGER DEFAULT 0,
          survival INTEGER DEFAULT 0,
          bonusses TEXT,
          debuffs TEXT,
          notes TEXT,
          FOREIGN KEY (fkCharacterId) REFERENCES characters(id) ON DELETE CASCADE
        )
      `);
      
      // Character spell abilities and items table
      await db.run(`
        CREATE TABLE IF NOT EXISTS character_spell_abilities_items (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          fkCharacterId INTEGER NOT NULL,
          specialAbilities TEXT,
          notes TEXT,
          createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (fkCharacterId) REFERENCES characters(id) ON DELETE CASCADE
        )
      `);
      
      // Spells table
      await db.run(`
        CREATE TABLE IF NOT EXISTS spells (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          fkCharacterSpellAbilitiesItemsId INTEGER NOT NULL,
          name TEXT NOT NULL,
          level INTEGER DEFAULT 0,
          description TEXT,
          category TEXT,
          FOREIGN KEY (fkCharacterSpellAbilitiesItemsId) REFERENCES character_spell_abilities_items(id) ON DELETE CASCADE
        )
      `);
      
      // Items table
      await db.run(`
        CREATE TABLE IF NOT EXISTS items (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          fkCharacterSpellAbilitiesItemsId INTEGER NOT NULL,
          name TEXT NOT NULL,
          description TEXT,
          FOREIGN KEY (fkCharacterSpellAbilitiesItemsId) REFERENCES character_spell_abilities_items(id) ON DELETE CASCADE
        )
      `);
      
      // Character notes table
      await db.run(`
        CREATE TABLE IF NOT EXISTS character_notes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          fkCharacterId INTEGER NOT NULL,
          notes TEXT,
          updatedAt TEXT DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (fkCharacterId) REFERENCES characters(id) ON DELETE CASCADE
        )
      `);

      // Migrate existing spells table: add new columns if absent
      try { await db.run('ALTER TABLE spells ADD COLUMN damage TEXT'); } catch (e) {}
      try { await db.run('ALTER TABLE spells ADD COLUMN isUsed INTEGER DEFAULT 0'); } catch (e) {}
      // Migrate existing items table: add new column if absent
      try { await db.run('ALTER TABLE items ADD COLUMN isUsed INTEGER DEFAULT 0'); } catch (e) {}
      
    } else {
      // PostgreSQL migrations
      await db.query(`
        CREATE TABLE IF NOT EXISTS characters (
          id SERIAL PRIMARY KEY,
          characterName TEXT NOT NULL,
          image TEXT,
          description TEXT,
          createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);
      
      await db.query(`
        CREATE TABLE IF NOT EXISTS character_stats (
          id SERIAL PRIMARY KEY,
          fkCharacterId INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
          stamina INTEGER DEFAULT 0,
          strength INTEGER DEFAULT 10,
          dexterity INTEGER DEFAULT 10,
          constitution INTEGER DEFAULT 10,
          intelligence INTEGER DEFAULT 10,
          wisdom INTEGER DEFAULT 10,
          charisma INTEGER DEFAULT 10,
          acrobatics INTEGER DEFAULT 0,
          animalHandling INTEGER DEFAULT 0,
          arcana INTEGER DEFAULT 0,
          athletics INTEGER DEFAULT 0,
          deception INTEGER DEFAULT 0,
          history INTEGER DEFAULT 0,
          insight INTEGER DEFAULT 0,
          intimidation INTEGER DEFAULT 0,
          medicine INTEGER DEFAULT 0,
          nature INTEGER DEFAULT 0,
          perception INTEGER DEFAULT 0,
          performance INTEGER DEFAULT 0,
          persuasion INTEGER DEFAULT 0,
          religion INTEGER DEFAULT 0,
          sleightOfHand INTEGER DEFAULT 0,
          stealth INTEGER DEFAULT 0,
          survival INTEGER DEFAULT 0,
          bonusses TEXT,
          debuffs TEXT,
          notes TEXT
        )
      `);
      
      await db.query(`
        CREATE TABLE IF NOT EXISTS character_spell_abilities_items (
          id SERIAL PRIMARY KEY,
          fkCharacterId INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
          specialAbilities TEXT,
          notes TEXT,
          createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);
      
      await db.query(`
        CREATE TABLE IF NOT EXISTS spells (
          id SERIAL PRIMARY KEY,
          fkCharacterSpellAbilitiesItemsId INTEGER NOT NULL REFERENCES character_spell_abilities_items(id) ON DELETE CASCADE,
          name TEXT NOT NULL,
          level INTEGER DEFAULT 0,
          description TEXT,
          category TEXT
        )
      `);
      
      await db.query(`
        CREATE TABLE IF NOT EXISTS items (
          id SERIAL PRIMARY KEY,
          fkCharacterSpellAbilitiesItemsId INTEGER NOT NULL REFERENCES character_spell_abilities_items(id) ON DELETE CASCADE,
          name TEXT NOT NULL,
          description TEXT
        )
      `);
      
      await db.query(`
        CREATE TABLE IF NOT EXISTS character_notes (
          id SERIAL PRIMARY KEY,
          fkCharacterId INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
          notes TEXT,
          updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Migrate existing spells table: add new columns if absent
      await db.query('ALTER TABLE spells ADD COLUMN IF NOT EXISTS damage TEXT');
      await db.query('ALTER TABLE spells ADD COLUMN IF NOT EXISTS isUsed INTEGER DEFAULT 0');
      // Migrate existing items table: add new column if absent
      await db.query('ALTER TABLE items ADD COLUMN IF NOT EXISTS isUsed INTEGER DEFAULT 0');
    }
    
    console.log('Database tables created successfully');
  } catch (error) {
    console.error('Error creating tables:', error);
    process.exit(1);
  }
};

createTables().then(() => {
  process.exit(0);
});
