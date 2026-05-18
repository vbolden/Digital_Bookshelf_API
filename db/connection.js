const mongoose = require('mongoose');
const uri = process.env.MONGODB_URI;

const db = mongoose.connection(uri);

db.on('error', (error) => console.error('MongoDB connection error:', error));
db.once('open', () => console.log('Connected to MongoDB'));

module.exports = db;