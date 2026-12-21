import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AboutPage from './pages/AboutPage';
import { AuthProvider } from './context/AuthContext';
import AddRecipePage from './pages/AddRecipePage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppContent() {
  const [searchText, setSearchText] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState([]);
  const [sortOrder, setSortOrder] = useState('none');
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const handleApplyFilters = (newCuisines, newSort) => {
    setSelectedCuisine(newCuisines);
    setSortOrder(newSort);
    setSelectedRecipe(null);
  };

  return (
    <>
      <ScrollToTop />
      <Header
        searchText={searchText}
        onSearchChange={setSearchText}
        selectedCuisine={selectedCuisine}
        sortOrder={sortOrder}
        onApplyFilters={handleApplyFilters}
      />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                searchText={searchText}
                selectedCuisine={selectedCuisine}
                sortOrder={sortOrder}
                selectedRecipe={selectedRecipe}
                onSelectRecipe={setSelectedRecipe}
                onResetFilters={() => {
                  setSearchText('');
                  setSelectedCuisine([]);
                  setSortOrder('none');
                }}
              />
            }
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/add-recipe" element={<AddRecipePage />} />
        </Routes>
      </main>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
export default App;