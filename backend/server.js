const express = require("express");
const server = express(); 
const PORT = 3000; 

server.use(express.json()); 

const resources = require('./routes/resources'); //Lovisas kod
server.use(resources); //Lovisas kod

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

let nextId = 3;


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
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) { //Använt denna kod i resources.js
        return res.status(400).json({ error: "Invalid request body" }); //Använt denna kod i resources.js
    }

    const { name, description, price, category, available } = req.body;

    if (!name || !description || !price || !category || available === undefined) { //Använt denna kod i resources.js
        return res.status(400).json({ error: "Missing required fields" }); //Använt denna kod i resources.js
    }

    if (typeof name !== 'string' || typeof description !== 'string' || typeof category !== 'string') { //Använt denna kod i resources.js
        return res.status(400).json({ error: "Invalid data types" }); //Använt denna kod i resources.js
    }

    if (name.trim() === "" || description.trim() === "" || category.trim() === "") { //Använt denna kod i resources.js
        return res.status(400).json({ error: "Fields cannot be empty" }); //Använt denna kod i resources.js
    }

    if (!Number.isFinite(price) || price <= 0) { //Använt denna kod i resources.js
        return res.status(400).json({ error: "Invalid price" }); //Använt denna kod i resources.js
    }

    if (typeof available !== 'boolean') { //Använt denna kod i resources.js
        return res.status(400).json({ error: "Invalid available value" }); //Använt denna kod i resources.js
    }
const id = nextId++;

const newProduct = {
id: id,
name: name,
description: description,
price: price,
category: category,
available: available
};

products.push(newProduct);
res.status(201).json(newProduct); 

});

server.put('/products/:id', (req, res) => {
const productId = Number(req.params.id);

    if (!Number.isInteger(productId) || productId <= 0) {
        return res.status(400).json({ error: "Invalid product ID" });
    }
  const product = products.find(p => p.id === productId);

    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }
if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) { //Använt denna kod i resources.js
        return res.status(400).json({ error: "Invalid request body" }); //Använt denna kod i resources.js
    }
    const { name, description, price, category, available } = req.body;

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
product.name = name;
product.description = description;
product.price = price;
product.category = category;
product.available = available;

res.status(200).json(product);
});

server.delete('/products/:id', (req, res) => {
const productId = Number(req.params.id);

if (!Number.isInteger(productId) || productId <= 0) {
        return res.status(400).json({ error: "Invalid product ID" });
    }
const productIndex = products.findIndex(p => p.id === productId);

    if (productIndex === -1) {
        return res.status(404).json({ error: "Product not found" });
    }

products.splice(productIndex, 1);

res.status(204).send();

});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});







