const express = require('express');
const app = express();
require('dotenv').config();
const PORT = process.env.PORT;

const connectDB = require('./db/connection.js');
const bookRoutes = require("./routes/bookRoutes.js");

// CONNECT TO DATABASE
connectDB();

// MIDDLEWARE
app.use(express.json());

// ROUTES
app.use('/api/books', bookRoutes);

// TEST ROUTE
// app.get('/', (req, res) => {
//     res.send("Testing...")
// })

// PORT
app.listen(PORT, () => {
    console.log(`Server running on PORT: ${PORT}`);
});