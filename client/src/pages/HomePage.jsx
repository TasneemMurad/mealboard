import { useState, useEffect, useRef } from 'react';
import RecipeList from '../components/RecipeList';
import RecipeBrief from '../components/RecipeBrief';
import '../App.css';
import { API_URL } from '../config';

function HomePage({ searchText, selectedCuisine, sortOrder, onResetFilters, selectedRecipe, onSelectRecipe }) {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const resultsRef = useRef(null);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        setLoading(true);
        setError('');
        const res = await fetch(`${API_URL}/api/recipes`, { credentials: 'include' });
        if (!res.ok) {
          throw new Error('Failed to load recipes');
        }
        const data = await res.json();
        setRecipes(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || 'Something went wrong while fetching recipes.');
      } finally {
        setLoading(false);
      }
    };
    fetchRecipes();
  }, []);

  const isFiltering =
    searchText.trim() !== '' || selectedCuisine.length > 0 || sortOrder !== 'none';

  useEffect(() => {
    if (isFiltering && resultsRef.current && window.scrollY < 250) {
      const yOffset = window.innerWidth <= 768 ? -115 : -85;
      const y = resultsRef.current.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, [searchText, selectedCuisine, sortOrder, isFiltering]);

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.title.toLowerCase().includes(searchText.toLowerCase());
    const matchesCuisine = selectedCuisine.length === 0 || selectedCuisine.includes(recipe.cuisine);
    return matchesSearch && matchesCuisine;
  });

  const sortedRecipes = [...filteredRecipes];

  if (sortOrder === 'fast') {
    sortedRecipes.sort((a, b) => a.prepTime - b.prepTime);
  } else if (sortOrder === 'slow') {
    sortedRecipes.sort((a, b) => b.prepTime - a.prepTime);
  }

  return (
    <div ref={resultsRef} className="recipes-section">
      <div className="recipes-section-header">
        {!isFiltering ? (
          <h2 className="section-title">Explore All Recipes</h2>
        ) : (
          <p className="results-status">
            Showing <strong>{filteredRecipes.length}</strong>{' '}
            {filteredRecipes.length === 1 ? 'recipe' : 'recipes'}
          </p>
        )}
      </div>

      {loading ? (
        <p style={{ marginTop: '20px' }}>Loading recipes...</p>
      ) : error ? (
        <div className="empty-state-box">
          <h3>Could not load recipes</h3>
          <p>{error}</p>
        </div>
      ) : sortedRecipes.length === 0 ? (
        <div className="empty-state-box">
          <div className="empty-state-icon">🍽️</div>
          {isFiltering ? (
            <>
              <h3>No matching recipes found</h3>
              <p>Try adjusting your search or clearing the active filters.</p>
              <button type="button" className="empty-reset-btn" onClick={onResetFilters}>
                Clear all filters
              </button>
            </>
          ) : (
            <>
              <h3>No recipes yet</h3>
              <p>Start by adding your first recipe to CookShelf!</p>
            </>
          )}
        </div>
      ) : (
        <RecipeList
          recipes={sortedRecipes}
          onSelectRecipe={onSelectRecipe}
        />
      )}

      <RecipeBrief
        recipe={selectedRecipe}
        onClose={() => onSelectRecipe(null)}
      />
    </div>
  );
}

export default HomePage;