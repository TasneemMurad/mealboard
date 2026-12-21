import { useEffect } from 'react';

function RecipeBrief({ recipe, onClose }) {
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

    if (!recipe) return null;

const rating = recipe.rating ?? 0;
    const filledStars = Math.round(rating);
    const ingredients = recipe.ingredients ?? [];
    return (
        <div className="brief-backdrop" onClick={onClose}>
            <div className="brief-card" onClick={(e) => e.stopPropagation()}>
                <button type="button" className="brief-back" onClick={onClose} aria-label="Back to recipes">
                    ← Back
                </button>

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