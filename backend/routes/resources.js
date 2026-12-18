const db = require('../database');
const express = require('express');
const router = express.Router();

//GET_endpoint som hämtar alla produkter.
router.get('/products', (req, res) => {
    try {
        const products = db.prepare('SELECT * FROM products').all(); // Hämtar alla produkter från databasen.
        return res.json(products); // Skickar tillbaka produkterna som JSON.
    } catch (error) {
        return res.status(500).json({ error: 'Failed to get products' });
    }
});

//GET_endpoint som hämtar en produkt baserat på dess id.
router.get('/products/:id', (req, res) => {
    const productId = req.params.id; // Hämtar id från URL:en.

    if (!Number.isInteger(Number(productId)) || Number(productId) <= 0) {
        return res.status(400).json({error: "Invalid product ID"});
    }

    try {    
        const product = db.prepare('SELECT * FROM products WHERE id = ?').get(productId); //Hämtar produkten med det specifika id:t.
    
        if (!product) {
        return res.status(404).json({ error: 'Product not found' });
        }
        return res.json(product); // Skickar tillbaka produkten som JSON.
    } catch (error) {
        return res.status(500).json({ error: 'Failed to get product' });
    }
});

//POST-endpoint som lägger till en ny produkt.
router.post('/products', (req, res) => {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) { //Natalies kod
        return res.status(400).json({ error: "Invalid request body" }); //Natalies kod
    }
    const { name, description, price, category, available } = req.body; // Hämtar produktdata från request body.
    if (name === undefined || description === undefined || price === undefined || category === undefined || available === undefined) { // Delvis Natalies kod
        return res.status(400).json({ error: "Missing required fields" }); //Natalies kod
    }

    if (typeof name !== 'string' || typeof description !== 'string' || typeof category !== 'string') { //Natalies kod
        return res.status(400).json({ error: "Invalid data types" }); //Natalies kod
    }
    
    if (name.trim() === "" || description.trim() === "" || category.trim() === "") { //Natalies kod
        return res.status(400).json({ error: "Fields cannot be empty" }); //Natalies kod
    }

    if (!Number.isFinite(price) || price <= 0) { //Natalies kod
        return res.status(400).json({ error: "Invalid price" }); //Natalies kod
    }

    if (typeof available !== 'boolean') { //Natalies kod
        return res.status(400).json({ error: "Invalid available value" }); //Natalies kod
    }

        try {
     const insertProduct = db.prepare(`
        INSERT INTO products (name, description, price, category, available)   
        VALUES (?, ?, ?, ?, ?);
     `);

     const result = insertProduct.run(name, description, price, category, available ? 1 : 0); // Kör SQL-frågan för att lägga till produkten i databasen. 

     return res.status(201).json({
        id: Number(result.lastInsertRowid),
        name,
        description,
        price,
        category,
        available
     });
    } catch (error) {
        return res.status(500).json({ error: 'Failed to add product' });
    }
});

//PUT-endpoint som uppdaterar en befentlig produkt
router.put('/products', (req, res) => {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) { //Natalies kod
        return res.status(400).json({ error: "Invalid request body" }); //Natalies kod
    }
    
    const {id, name, description, price, category, available } = req.body; // Hämtar produktdata från request body.

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({error: "Invalid product ID"});
    }

    if (name === undefined || description === undefined || price === undefined || category === undefined || available === undefined) { // Delvis Natalies kod
        return res.status(400).json({ error: "Missing required fields" }); //Natalies kod
    }

    if (typeof name !== 'string' || typeof description !== 'string' || typeof category !== 'string') { //Natalies kod
        return res.status(400).json({ error: "Invalid data types" }); //Natalies kod
    }

    if (name.trim() === "" || description.trim() === "" || category.trim() === "") { //Natalies kod
        return res.status(400).json({ error: "Fields cannot be empty" }); //Natalies kod
    }

    if (!Number.isFinite(price) || price <= 0) { //Natalies kod
        return res.status(400).json({ error: "Invalid price" }); //Natalies kod
    }
    if (typeof available !== 'boolean') { //Natalies kod
        return res.status(400).json({ error: "Invalid available value" }); //Natalies kod
    }
    
    try {
     const updateProduct = db.prepare(`
        UPDATE products
        SET name = ?, description = ?, price = ?, category = ?, available = ?
        WHERE id = ?;
     `);
    
     const result = updateProduct.run(name, description, price, category, available ? 1 : 0, id); // Kör SQL-frågan för att uppdatera produkten i databasen.

     if (result.changes === 0) {
        return res.status(404).json({ error: 'Product not found' });
     }

     return res.status(200).json({message: 'Product updated successfully'});
    } catch (error) { 
        return res.status(500).json({ error: 'Failed to update product'});
    }
});

router.delete('/products/:id', (req, res) => {
    const productId = req.params.id; // Hämtar id från URL:en.

    if (!Number.isInteger(Number(productId)) || Number(productId) <= 0) {
        return res.status(400).json({error: "Invalid product ID"});
    }

     try {
     const deleteProduct = db.prepare(`
     DELETE FROM products
     WHERE id = ?;`);

     const result = deleteProduct.run(productId);

     if (result.changes === 0) {
        return res.status(404).json({error:'Product not deleted'});
     }

        return res.status(200).json({message: 'Product deleted successfully'});
    } 
    catch (error) {
        return res.status(500).json({error: 'Failed to delete the product'});
    }
});

module.exports = router; 