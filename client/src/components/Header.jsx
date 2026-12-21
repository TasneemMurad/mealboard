import { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import FilterControls from './FilterControls';
import { useAuth } from '../context/AuthContext';

function Header({
  searchText,
  onSearchChange,
  selectedCuisine,
  sortOrder,
  onApplyFilters,
}) {
  const [scrollY, setScrollY] = useState(0);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const headerRef = useRef(null);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      setMenuOpen(false);
      navigate('/');
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll =
        window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
      setScrollY(currentScroll);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setShowFilters(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  const handleToggleMenu = () => {
    setMenuOpen((prev) => {
      const next = !prev;
      if (next) setShowFilters(false);
      return next;
    });
  };

  const handleToggleFilters = () => {
    setShowFilters((prev) => {
      const next = !prev;
      if (next) setMenuOpen(false);
      return next;
    });
  };

  const isScrolled = !isHomePage || scrollY > 60;
  const textOpacity = Math.max(0, 1 - scrollY / 220);
  const textTranslateY = scrollY * 0.25;

  return (
    <>
      <header ref={headerRef} className={isScrolled ? 'scrolled' : ''}>
        <h2>CookShelf</h2>

        {isHomePage && (
          <FilterControls
            searchText={searchText}
            onSearchChange={onSearchChange}
            selectedCuisine={selectedCuisine}
            sortOrder={sortOrder}
            onApplyFilters={onApplyFilters}
            showFilters={showFilters}
            onToggleFilters={handleToggleFilters}
            onCloseFilters={() => setShowFilters(false)}
          />
        )}

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={handleToggleMenu}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={menuOpen ? 'open' : ''}>
          <NavLink to="/" end>Home</NavLink>
          {user ? (
            <>
              <NavLink to="/add-recipe">Add Recipe</NavLink>
              <span className="nav-user">Hi, {user.name}</span>
              <button type="button" className="nav-logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register">Register</NavLink>
            </>
          )}
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>

      {isHomePage && (
        <div className="headerPhoto">
          <img
            src="/images/Header.jpg"
            alt="CookShelf Delicious Dishes"
            className="headerPhoto-img"
          />
          <div className="headerPhoto-fade-overlay"></div>

          <div
            className="hero-caption"
            style={{
              opacity: textOpacity,
              transform: `translateY(-${textTranslateY}px)`,
            }}
          >
            <h1>Every Great Meal<br />Starts Here</h1>
            <p>Discover curated recipes and find your next favorite dish.</p>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;