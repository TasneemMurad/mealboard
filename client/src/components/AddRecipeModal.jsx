import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { API_URL } from '../config';

function AddRecipeModal({ onClose, onRecipeAdded, recipeToEdit, onRecipeUpdated }) {
    const [title, setTitle] = useState(recipeToEdit?.title || '');
    const [cuisine, setCuisine] = useState(recipeToEdit?.cuisine || '');
    const [description, setDescription] = useState(recipeToEdit?.description || '');
    const [difficulty, setDifficulty] = useState(recipeToEdit?.difficulty || 'Easy');
    const [prepTime, setPrepTime] = useState(recipeToEdit?.prepTime ?? '');
    const [rating, setRating] = useState(recipeToEdit?.rating ?? '0');
    const [imageUrl, setImageUrl] = useState(recipeToEdit?.imageUrl || '');
    const [ingredients, setIngredients] = useState(
        Array.isArray(recipeToEdit?.ingredients) ? recipeToEdit.ingredients.join(', ') : ''
    );
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();
    const isEditMode = Boolean(recipeToEdit);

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

        const url = isEditMode
            ? `${API_URL}/api/recipes/${recipeToEdit._id}`
            : `${API_URL}/api/recipes`;

        const method = isEditMode ? 'PUT' : 'POST';

        try {
            const res = await fetch(url, {
                method,
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
                throw new Error(data.message || `Failed to ${isEditMode ? 'update' : 'add'} recipe`);
            }

            if (isEditMode) {
                onRecipeUpdated(data);
            } else {
                onRecipeAdded(data);
            }
            onClose();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        const prevBodyOverflow = document.body.style.overflow;
        const prevHtmlOverflow = document.documentElement.style.overflow;
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = prevBodyOverflow;
            document.documentElement.style.overflow = prevHtmlOverflow;
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);

    return (
        <div className="brief-backdrop" onClick={onClose}>
            <div className="brief-card" onClick={(e) => e.stopPropagation()}>
                <button
                    type="button"
                    className="brief-back"
                    onClick={onClose}
                    aria-label="Close modal"
                >
                    ← Back
                </button>

                <div className="brief-body">
                    <h2>{isEditMode ? 'Edit Recipe' : 'Add New Recipe'}</h2>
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
                            {loading ? 'Saving...' : isEditMode ? 'Save Changes' : 'Add Recipe'}
                        </button>
                    </form>
                </div>
            </div >
        </div>
    );
}

export default AddRecipeModal;