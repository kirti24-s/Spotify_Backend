console.log("SERVER FILE RUNNING");

const express = require('express')
const app = require('./src/app')
const connectDB = require('./src/db/db')
const PORT = process.env.PORT || 3000
require("dotenv").config();

// Connect to MongoDB
connectDB()

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})
