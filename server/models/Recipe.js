const mongoose = require('mongoose');
const recipeSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Recipe title is required'],
            trim: true
        },
        cuisine: {
            type: String,
            required: [true, 'Recipe cuisine is required'],
            trim: true
        },
        description: {
            type: String,
            required: [true, 'Recipe description is required'],
            trim: true
        },
        difficulty: {
            type: String,
            enum: ['Easy', 'Medium', 'Hard'],
            default: 'Easy',
        },
        prepTime: {
            type: Number,
            required: [true, 'Recipe preparing time is required'],
            min: [1, 'Preparation time must be at least 1 minute'],
        },
        rating: {
            type: Number,
            min: [0, 'Rating cannot be less than 0'],
            max: [5, 'Rating cannot exceed 5']
        },
        ingredients: {
            type: [String],
            required: [true, 'Recipe ingredients are required']
        },
        authorName: {
            type: String,
            default: 'Anonymous',
        },
        imageUrl: {
            type: String,
            default: '/images/Header.jpg'
        },
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        }
    }, {timestamps: true} );

module.exports = mongoose.model('Recipe', recipeSchema);