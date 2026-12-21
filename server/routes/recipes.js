const express = require('express');
const mongoose = require('mongoose');
const Recipe = require('../models/Recipe');
const requireAuth = require('../middleware/requireAuth');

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

router.post('/', requireAuth, async (req, res) => {


    try {
        const newRecipe = new Recipe({ ...req.body, owner: req.session.userId });
        const savedRecipe = await newRecipe.save();
        res.status(201).json(savedRecipe);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.put('/:id', requireAuth, async (req, res) => {

    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid recipe ID' });
        }
        const recipe = await Recipe.findById(req.params.id);
        if (!recipe) {
            return res.status(404).json({ message: 'Recipe not found' });
        }
        if (recipe.owner.toString() !== req.session.userId) {
            return res.status(403).json({ message: 'Not authorized' });
        }
        const { owner, ...updates } = req.body;
        const updatedRecipe = await Recipe.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );
        res.json(updatedRecipe);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.delete('/:id', requireAuth, async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid recipe ID' });
        }
        const recipe = await Recipe.findById(req.params.id);
        if (!recipe) {
            return res.status(404).json({ message: 'Recipe not found' });
        }
        if (recipe.owner.toString() !== req.session.userId) {
            return res.status(403).json({ message: 'Not authorized' });
        }
        await Recipe.findByIdAndDelete(req.params.id);
        res.json({ message: 'Recipe deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
module.exports = router;