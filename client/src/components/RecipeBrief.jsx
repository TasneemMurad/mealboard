import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { API_URL } from '../config';

function RecipeBrief({ recipe, onClose, onRecipeDeleted, onEdit }) {
    useEffect(() => {
        if (!recipe) return;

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
    }, [recipe, onClose]);

    const { user } = useAuth();
    const [deleting, setDeleting] = useState(false);
    const [showConfirmDelete, setShowConfirmDelete] = useState(false);

    if (!recipe) return null;

    const rating = recipe.rating ?? 0;
    const filledStars = Math.round(rating);
    const ingredients = recipe.ingredients ?? [];
    const currentUserId = user?.id ?? user?._id;
    const recipeOwnerId =
        typeof recipe.owner === 'object' && recipe.owner !== null
            ? recipe.owner._id ?? recipe.owner.id
            : recipe.owner;

    const isOwner = Boolean(
        currentUserId &&
        recipeOwnerId &&
        String(currentUserId) === String(recipeOwnerId)
    );

    const handleDelete = async () => {
        if (deleting) return;

        try {
            setDeleting(true);
            const res = await fetch(`${API_URL}/api/recipes/${recipe._id}`, {
                method: 'DELETE',
                credentials: 'include',
            });

            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
                throw new Error(data.message || 'Failed to delete recipe');
            }

            setShowConfirmDelete(false);
            onRecipeDeleted(recipe._id);
            onClose();
        } catch (err) {
            alert(err.message);
        } finally {
            setDeleting(false);
        }
    };

    return (
        <div className="brief-backdrop" onClick={onClose}>
            <div className="brief-card" onClick={(e) => e.stopPropagation()}>
                <button type="button" className="brief-back" onClick={onClose} aria-label="Back to recipes">
                    ← Back
                </button>

                {isOwner && (
                    <div className="brief-actions">
                        <button
                            type="button"
                            className="brief-edit-btn"
                            onClick={() => onEdit(recipe)}
                        >
                            Edit
                        </button>
                        <button type="button" className="brief-delete-btn" onClick={() => setShowConfirmDelete(true)} disabled={deleting}>
                            Delete Recipe
                        </button>
                    </div>
                )}

                {showConfirmDelete && (
                    <div className="confirm-overlay" onClick={(e) => { e.stopPropagation(); setShowConfirmDelete(false); }}>
                        <div className="confirm-box" onClick={(e) => e.stopPropagation()}>
                            <h3>Delete Recipe?</h3>
                            <p>Are you sure you want to delete <strong>{recipe.title}</strong>? This action cannot be undone.</p>
                            <div className="confirm-buttons">
                                <button
                                    type="button"
                                    className="confirm-cancel-btn"
                                    onClick={() => setShowConfirmDelete(false)}
                                    disabled={deleting}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    className="confirm-delete-btn"
                                    onClick={handleDelete}
                                    disabled={deleting}
                                >
                                    {deleting ? 'Deleting...' : 'Delete'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                <img
                    src={recipe.imageUrl}
                    alt={recipe.title}
                    className="brief-img"
                />

                <div className="brief-body">
                    <div className="brief-tags">
                        <span className="brief-tag">{recipe.cuisine}</span>
                        <span className="brief-tag">{recipe.difficulty}</span>
                        <span className="brief-tag">{recipe.prepTime} mins</span>
                        <span className="brief-tag brief-rating-tag">
                            <span className="stars-group" aria-label={`Rating ${rating} out of 5`}>
                                {[1, 2, 3, 4, 5].map((num) => (
                                    <span key={num} className={num <= filledStars ? 'star filled' : 'star'}>
                                        ★
                                    </span>
                                ))}
                            </span>
                            <span>{rating.toFixed(1)}</span>
                        </span>
                    </div>

                    <h2>{recipe.title}</h2>
                    <p className="brief-author">
                        By <strong>{recipe.authorName}</strong>
                    </p>
                    <p className="brief-desc">{recipe.description}</p>

                    <div className="brief-ingredients">
                        <h3>Ingredients</h3>
                        <ul>
                            {ingredients.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RecipeBrief;