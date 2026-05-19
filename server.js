const express = require('express');
const app = express();
require('dotenv').config();
const PORT = process.env.PORT;

const connectDB = require('./db/connection.js');
const Book = require("./models/Book.js");

connectDB();