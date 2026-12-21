import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { API_URL } from '../config';

function AddRecipePage() {
    const [title, setTitle] = useState('');
    const [cuisine, setCuisine] = useState('');
    const [description, setDescription] = useState('');
    const [difficulty, setDifficulty] = useState('Easy');
    const [prepTime, setPrepTime] = useState('');
    const [rating, setRating] = useState('0');
    const [imageUrl, setImageUrl] = useState('');
    const [ingredients, setIngredients] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const ingredientsList = ingredients
            .split(',')
            .map(item => item.trim())
            .filter(item => item !== '');

        const payload = {
            title,
            cuisine,
            description,
            difficulty,
            prepTime: Number(prepTime),
            rating: Number(rating),
            ingredients: ingredientsList,
            imageUrl: imageUrl.trim() || '/images/Header.jpg',
            authorName: user?.name || 'Anonymous',
        };

        try {
            const res = await fetch(`${API_URL}/api/recipes`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            })

            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
                throw new Error(data.message || 'Failed to add recipe');
            }
            else {
                navigate('/');
            }
        }
        catch (err) {
            setError(err.message);
        }
        finally {
            setLoading(false);
        }
    }
    return (
        <section className="login-page">
            <img
                src="/images/Header.jpg"
                alt="CookShelf background"
                className="login-bg-img"
                aria-hidden="true"
            />
            <div className="login-bg-overlay" aria-hidden="true" />
            <div className="login-frame">
                <div className="login-glass-card">
                    <div className="login-brand">
                        <span>CookShelf</span>
                    </div>
                    <h1>Add New Recipe</h1>

                    <form onSubmit={handleSubmit} className="login-form">
                        {error && (
                            <p className="login-error" role="alert">
                                {error}
                            </p>
                        )}


                        <div className="login-field">
                            <label htmlFor="recipe-title">Title</label>
                            <input
                                id="recipe-title"
                                type="text"
                                placeholder="e.g. Creamy Garlic Pasta"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                            />
                        </div>
                        <div className="login-field">
                            <label htmlFor="recipe-cuisine">Cuisine</label>
                            <input
                                id="recipe-cuisine"
                                type="text"
                                placeholder="e.g. Italian"
                                value={cuisine}
                                onChange={(e) => setCuisine(e.target.value)}
                                required
                            />
                        </div>
                        <div className="login-field">
                            <label htmlFor="recipe-description">Description</label>
                            <input
                                id="recipe-description"
                                type="text"
                                placeholder="e.g. A rich and creamy pasta dish with a garlic-infused sauce."
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                            />
                        </div>
                        <div className="login-field">
                            <label htmlFor="recipe-difficulty">Difficulty</label>
                            <select
                                id="recipe-difficulty"
                                value={difficulty}
                                onChange={(e) => setDifficulty(e.target.value)}>

                                <option value="Easy">Easy</option>
                                <option value="Medium">Medium</option>
                                <option value="Hard">Hard</option>
                            </select>
                        </div>
                        <div className="login-field">
                            <label htmlFor="recipe-prepTime">Prep Time</label>
                            <input
                                id="recipe-prepTime"
                                type="number"
                                placeholder="e.g. 15 minutes"
                                min="1"
                                value={prepTime}
                                onChange={(e) => setPrepTime(e.target.value)}
                                required
                            />
                        </div>
                        <div className="login-field">
                            <label htmlFor="recipe-rating">Rating</label>
                            <input
                                id="recipe-rating"
                                type="number"
                                placeholder="e.g. 4"
                                value={rating}
                                onChange={(e) => setRating(e.target.value)}
                                min="0"
                                max="5"
                                required
                            />
                        </div>
                        <div className="login-field">
                            <label htmlFor="recipe-imageUrl">Image URL</label>
                            <input
                                id="recipe-imageUrl"
                                type="url"
                                placeholder="e.g. https://example.com/recipe.jpg"
                                value={imageUrl}
                                onChange={(e) => setImageUrl(e.target.value)}
                            />
                        </div>
                        <div className="login-field">
                            <label htmlFor="recipe-ingredients">Ingredients</label>
                            <textarea
                                id="recipe-ingredients"
                                placeholder="e.g. 2 cloves garlic, 1 cup heavy cream"
                                value={ingredients}
                                onChange={(e) => setIngredients(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className="login-btn" disabled={loading}>
                            {loading ? 'Saving...' : 'Add Recipe'}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}

export default AddRecipePage;