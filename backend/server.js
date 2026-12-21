const express = require("express");
const server = express(); 
const PORT = 3000; 

server.use(express.json()); 

const resources = require('./routes/resources'); //Lovisas kod
server.use(resources); //Lovisas kod

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});







