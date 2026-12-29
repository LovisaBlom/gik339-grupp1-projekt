const db = require('../database');
const express = require('express');
const router = express.Router();

const {
  addResourceSql,
  getAllResourcesSql,
  getResourceByIdSql,
  updateResourceSql,
  deleteResourceSql
} = require('../queries'); 

//GET_endpoint som hämtar alla produkter.
router.get('/products', (req, res) => {
    try {
        const products = db.prepare(getAllResourcesSql).all(); // Hämtar alla produkter från databasen.
        const formattedProducts = products.map(product => ({
            ...product,
            available: Boolean(product.available) // Konverterar available till boolean.
        }));
        return res.json(formattedProducts); // Skickar tillbaka produkterna som JSON.
    } catch (error) {
        return res.status(500).json({ error: 'Failed to get products' });
    }
});

//GET_endpoint som hämtar en produkt baserat på dess id.
router.get('/products/:id', (req, res) => {
    const productId = Number(req.params.id); // Hämtar id från URL:en.

    if (!Number.isInteger(Number(productId)) || Number(productId) <= 0) {
        return res.status(400).json({error: "Invalid product ID"});
    }

    try {    
        const product = db.prepare(getResourceByIdSql).get(productId); //Hämtar produkten med det specifika id:t.
    
        if (!product) {
        return res.status(404).json({ error: 'Product not found' });
        }
        product.available = Boolean(product.available);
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
    const { name, description, price, category, available, image = null } = req.body; // Hämtar produktdata från request body.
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

    if (image !== null && typeof image !== "string") {
        return res.status(400).json({ error: "Invalid image value" });
    }

    try {
        const result = db.prepare(addResourceSql).run(
            name,
            description,
            category,
            price,
            available ? 1 : 0,
            image
        );

        const newProduct = db.prepare(getResourceByIdSql).get(result.lastInsertRowid); // Hämtar den nyligen tillagda produkten från databasen.
        newProduct.available = Boolean(newProduct.available); // Konverterar available till boolean.
        return res.status(201).json(newProduct); // Skickar tillbaka den nyligen tillagda produkten som JSON.
    } 
    
    catch (error) {
        return res.status(500).json({ error: 'Failed to add product' });
    }
});

//PUT-endpoint som uppdaterar en befentlig produkt
router.put('/products/:id', (req, res) => {
    const productId = Number(req.params.id); 

     if (!Number.isInteger(productId) || productId <= 0) {
        return res.status(400).json({error: "Invalid product ID"});
    }
    
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) { //Natalies kod
        return res.status(400).json({ error: "Invalid request body" }); //Natalies kod
    }

    const {name, description, price, category, available, image = null } = req.body; // Hämtar produktdata från request body.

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

    if (image !== null && typeof image !== "string") {
        return res.status(400).json({ error: "Invalid image value" });
    }
    
    try {
        const result = db.prepare(updateResourceSql).run(
            name,
            description,
            category,
            price,
            available ? 1 : 0,
            image, 
            productId
        );

        if (result.changes === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }

        const updatedProduct = db.prepare(getResourceByIdSql).get(productId); // Hämtar den nyligen uppdaterade produkten från databasen.
        updatedProduct.available = Boolean(updatedProduct.available);
        return res.json(updatedProduct); // Skickar tillbaka den nyligen uppdaterade produkten som JSON.
    } catch (error) {
        return res.status(500).json({ error: 'Failed to update product' });
    }
});

router.delete('/products/:id', (req, res) => {
    const productId = Number(req.params.id); // Hämtar id från URL:en.

    if (!Number.isInteger(productId) || productId <= 0) {
        return res.status(400).json({error: "Invalid product ID"});
    }

    try {
        const result = db.prepare(deleteResourceSql).run(productId); // Tar bort produkten med det specifika id:t från databasen.

        if (result.changes === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }

        return res.status(204).send(); // Skickar tillbaka en 204 No Content-statuskod för att indikera att borttagningen lyckades.
    } catch (error) {
        return res.status(500).json({ error: 'Failed to delete product' });
    }
});

module.exports = router; 