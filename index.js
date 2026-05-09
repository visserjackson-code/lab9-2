const express = require('express');
const mongoose = require('mongoose');

const app = express();



mongoose.connect("mongodb://localhost:27017/blogApp")
.then(() => {
    console.log("Connected to database");
})
.catch(() => {
    console.error("Error connecting to database");
})