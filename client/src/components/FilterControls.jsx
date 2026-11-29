import { useState, useEffect, useRef } from 'react';

const CUISINES = [
  'Italian',
  'Japanese',
  'Russian',
  'Indian',
  'Mexican',
  'French',
  'Middle Eastern',
  'Jordanian',
  'Palestinian',
];

function FilterControls({
  searchText,
  onSearchChange,
  selectedCuisine,
  sortOrder,
  onApplyFilters,
  showFilters,
  onToggleFilters,
  onCloseFilters,
}) {
  const [draftCuisine, setDraftCuisine] = useState(selectedCuisine);
  const [draftSort, setDraftSort] = useState(sortOrder);
  const wrapperRef = useRef(null);

  useEffect(() => {
    setDraftCuisine(selectedCuisine);
    setDraftSort(sortOrder);
  }, [selectedCuisine, sortOrder, showFilters]);

  useEffect(() => {
    if (!showFilters) return;

    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        onCloseFilters();
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onCloseFilters();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [showFilters, onCloseFilters]);

  const hasActiveFilter = selectedCuisine.length > 0 || sortOrder !== 'none';
  const hasDraftFilter = draftCuisine.length > 0 || draftSort !== 'none';

  const handleCuisineToggle = (cuisine) => {
    setDraftCuisine((prev) =>
      prev.includes(cuisine) ? prev.filter((item) => item !== cuisine) : [...prev, cuisine]
    );
  };

  const handleReset = () => {
    setDraftCuisine([]);
    setDraftSort('none');
  };

  const handleApply = () => {
    onApplyFilters(draftCuisine, draftSort);
    onCloseFilters();
  };

  return (
    <div className="header-filter-wrapper" ref={wrapperRef}>
      <div className="search-capsule">
        <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
        </svg>

        <input
          type="search"
          enterKeyHint="search"
          placeholder="Search recipes..."
          value={searchText}
          onChange={(e) => onSearchChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') e.target.blur();
          }}
        />

        {searchText && (
          <button
            type="button"
            className="clear-search-btn"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}

        <button
          type="button"
          className={`filter-toggle-btn ${showFilters ? 'active' : ''}`}
          onClick={onToggleFilters}
          aria-label="Toggle filters"
          aria-expanded={showFilters}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6h16M7 12h10M10 18h4" strokeLinecap="round" />
          </svg>
          {hasActiveFilter && <span className="filter-dot"></span>}
        </button>
      </div>

      {showFilters && (
        <div className="filter-popover">
          <div className="filter-popover-header">
            <span>Filter & Sort</span>
            {hasDraftFilter && (
              <button type="button" className="reset-filters-btn" onClick={handleReset}>
                Reset all
              </button>
            )}
          </div>

          <div className="filter-popover-group">
            <label>Cuisine (Select one or more)</label>
            <div className="filter-pills">
              <button
                type="button"
                className={`filter-pill ${draftCuisine.length === 0 ? 'selected' : ''}`}
                onClick={() => setDraftCuisine([])}
              >
                All Cuisines
              </button>

              {CUISINES.map((cuisine) => (
                <button
                  key={cuisine}
                  type="button"
                  className={`filter-pill ${draftCuisine.includes(cuisine) ? 'selected' : ''}`}
                  onClick={() => handleCuisineToggle(cuisine)}
                >
                  {cuisine}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-popover-group">
            <label>Prep Time</label>
            <div className="filter-pills">
              <button
                type="button"
                className={`filter-pill ${draftSort === 'none' ? 'selected' : ''}`}
                onClick={() => setDraftSort('none')}
              >
                Default
              </button>
              <button
                type="button"
                className={`filter-pill ${draftSort === 'fast' ? 'selected' : ''}`}
                onClick={() => setDraftSort('fast')}
              >
                Shortest first
              </button>
              <button
                type="button"
                className={`filter-pill ${draftSort === 'slow' ? 'selected' : ''}`}
                onClick={() => setDraftSort('slow')}
              >
                Longest first
              </button>
            </div>
          </div>

          <button type="button" className="apply-filters-btn" onClick={handleApply}>
            Apply
          </button>
        </div>
      )}
    </div>
  );
}

export default FilterControls;