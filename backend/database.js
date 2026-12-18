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
name TEXT,
description TEXT,
price REAL,
category TEXT,
available INTEGER)

`).run();

module.exports = db;