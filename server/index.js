require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const session = require('express-session');
const MongoStore = require('connect-mongo').default || require('connect-mongo');
const recipeRoutes = require('./routes/recipes');
const authRoutes = require('./routes/auth');
const app = express();
const PORT = process.env.PORT || 5000;
const isProd = process.env.NODE_ENV === 'production';

app.set('trust proxy', 1);

app.use(cors({origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true}));
app.use(express.json());

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({mongoUrl: process.env.MONGO_URI}),
    cookie: {
        httpOnly: true,
        secure: isProd,
        sameSite: isProd ? 'none':'lax',
        maxAge: 1000*60*60*24*7
    }
}));

app.get('/api/health', (req, res) => {
    res.json({status: 'OK', message: 'CookShelf API is running'});
});
app.use('/api/auth',authRoutes);
app.use('/api/recipes', recipeRoutes);

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
}).catch((err) => {
    console.error('MongoDB connection error:', err.message);
});