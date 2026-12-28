const express = require("express");
const server = express(); 
const PORT = 3000; 
const path = require('path');

server.use(express.json()); 
server.use(express.static(path.join(__dirname, '..', 'frontend')));

const resources = require('./routes/resources'); //Lovisas kod
server.use(resources); //Lovisas kod

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});







