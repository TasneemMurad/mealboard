const express = require('express');
const mongoose = require('mongoose');
const Recipe = require('../models/Recipe');

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const recipes = await Recipe.find().sort({ createdAt: -1 });
        res.json(recipes);
    }
    catch (error) {
        res.status(500).json({ message: 'Failed retrieving recipes', error: error.message });
    }
}
);

router.get('/:id', async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid recipe ID' });
        }

        const recipe = await Recipe.findById(req.params.id);

        if (!recipe) {
            return res.status(404).json({ message: 'Recipe not found' });
        }

        res.json(recipe);
    }
    catch (error) {
        res.status(500).json({ message: 'Failed retrieving recipe', error: error.message });
    }
});

module.exports = router;