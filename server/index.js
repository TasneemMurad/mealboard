require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const recipeRoutes = require('./routes/recipes');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true}));
app.use(express.json());

app.get('/api/health', (req, res) => {
    res.json({status: 'OK', message: 'CookShelf API is running'});
});

app.use('/api/recipes', recipeRoutes);

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
}).catch((err) => {
    console.error('MongoDB connection error:', err.message);
});