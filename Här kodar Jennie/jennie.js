//Hämtar paketet better-sqlite3 så att JavaScript kan kommunicera med SQLite.
const Database = require("better-sqlite3");

//Skapar en anslutning till projektets databas.
//Sökvägen behöver eventuellt justeras när Lovisa har skapat databasen.
//const db = new Database("../database/cozy-cafe.sqlite");

//CREATE - SQL-fråga för att lägga till en ny resurs.
const addResourceSql =
  "INSERT INTO resources (name, description, category, price, available) VALUES (?, ?, ?, ?, ?)";

//READ - SQL-fråga för att hämta alla resurser.
const getAllResourcesSql = "SELECT * FROM resources";
//READ - SQL-fråga för att hämta en specifik resurs med hjälp av ID.
const getResourceByIdSql = "SELECT * FROM resources WHERE id = ?";

//UPDATE - SQL-fråga för att uppdatera en befintlig resurs.
const updateResourceSql =
  "UPDATE resources SET name = ?, description = ?, category = ?, price = ?, available = ? WHERE id = ?";

//DELETE - SQL-fråga för att ta bort en resurs med hjälp av ID.
const deleteResourceSql = "DELETE FROM resources WHERE id = ?";

//db.prepare(getAllResourcesSql).all();
