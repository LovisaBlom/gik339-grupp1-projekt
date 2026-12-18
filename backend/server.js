const express = require("express");
const server = express(); 
const PORT = 3000; 

server.use(express.json());

server.get('/products', (req, res) => {
    res.status(200).json(products);
});

server.get('/products/:id', (req, res) => {
    const productId = Number(req.params.id);

    if (!Number.isInteger(productId) || productId <= 0) {
        return res.status(400).json({ error: "Invalid product ID" });
    }
    const product = products.find(p => p.id === productId);

    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }

    res.status(200).json(product);
});

server.post('/products', (req, res) => {
    const { name, description, price, category, available } = req.body;

    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
        return res.status(400).json({ error: "Invalid request body" });
    }
    
    if (!name || !description || !price || !category || available === undefined) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    if (typeof name !== 'string' || typeof description !== 'string' || typeof category !== 'string') {
        return res.status(400).json({ error: "Invalid data types" });
    }

    if (name.trim() === "" || description.trim() === "" || category.trim() === "") {
        return res.status(400).json({ error: "Fields cannot be empty" });
    }

    if (!Number.isFinite(price) || price <= 0) {
        return res.status(400).json({ error: "Invalid price" });
    }

    if (typeof available !== 'boolean') {
        return res.status(400).json({ error: "Invalid available value" });
    }

});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

const products = [
    {
        id: 1,
        name: "Cappuccino",
        description: "Espresso med skummad mjölk",
        price: 45,
        category: "Varm dryck",
        available: true
    },
    {
        id: 2,
        name: "Kanelbulle",
        description: "Hembakad kanelbulle",
        price: 35,
        category: "Bakverk",
        available: true
    }
];

server.get('/products', (req, res) => {
    res.status(200).json(products);
});




