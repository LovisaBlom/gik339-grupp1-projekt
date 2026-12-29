const path = require('path');
const Database = require('better-sqlite3'); //- Importerar paketet better-sqlite3.
//Det gör att Node.js kan kommunicera med en SQLite-databas//

const dbPath = path.join(__dirname, '..', 'database', 'database.sqlite');

const db = new Database(dbPath, { verbose: console.log }); //Skapar en anslutning till databasen.
//database.sqlite är namnet på databasfilen.
//verbose: console.log gör att SQL-frågor som körs loggas i terminalen.//

// Skapar en tabell för produkter om den inte redan finns.//
db.prepare(` 

CREATE TABLE IF NOT EXISTS products (
id INTEGER PRIMARY KEY AUTOINCREMENT,
name TEXT NOT NULL,
description TEXT NOT NULL,
price REAL NOT NULL CHECK (price > 0),
category TEXT NOT NULL,
available INTEGER NOT NULL CHECK (available IN (0, 1)),
image TEXT
)

`).run();

// Hämtar information om befintliga kolumner i produkttabellen 
const columns = db.prepare("PRAGMA table_info(products)").all();

// Lägger till bildkolumnen om den inte redan finns i databasen
// Befintliga produkter behålls när tabellen uppdateras 
if (!columns.some(column => column.name === "image")) {
    db.prepare("ALTER TABLE products ADD COLUMN image TEXT").run();
}

module.exports = db;