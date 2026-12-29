//CREATE - SQL-fråga för att lägga till en ny resurs.
const addResourceSql =
  "INSERT INTO products (name, description, category, price, available, image) VALUES (?, ?, ?, ?, ?, ?)";

//READ - SQL-fråga för att hämta alla resurser.
const getAllResourcesSql = "SELECT * FROM products";
//READ - SQL-fråga för att hämta en specifik resurs med hjälp av ID.
const getResourceByIdSql = "SELECT * FROM products WHERE id = ?";

//UPDATE - SQL-fråga för att uppdatera en befintlig resurs.
const updateResourceSql =
  "UPDATE products SET name = ?, description = ?, category = ?, price = ?, available = ?, image = ? WHERE id = ?";

//DELETE - SQL-fråga för att ta bort en resurs med hjälp av ID.
const deleteResourceSql = "DELETE FROM products WHERE id = ?";

module.exports = {
  addResourceSql,
  getAllResourcesSql,
  getResourceByIdSql,
  updateResourceSql,
  deleteResourceSql,
};