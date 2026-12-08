//npm install express mongoose ejs dotenv
//npm install --save-dev nodemon

//"start": "nodemon server.js"

//Declare Variables
const express = require("express");
const app = express();
const PORT = 8000;
const mongoose = require("mongoose");
const connectDB = require("./config/db");

//const GroceryItem = require("./models/GroceryItem");
//grocery list changes
const groceryRoute = require("./routes/groceryRoutes")
//user proflie changes
//const userRoutes = require("./routes/userRoutes")
//user login, out, and create nwe user
//const authRoutes = require("./routes/authRoutes")

require('dotenv').config({path: './config/.env'})

connectDB()

//Set Middleware
app.set("view engine", "ejs");
app.use(express.static('public'))
app.use(express.urlencoded({ extended: true }));
app.use(express.json())
  
//Set Routes
app.use('/', groceryRoute)



//Start Server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));