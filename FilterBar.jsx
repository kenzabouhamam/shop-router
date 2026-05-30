import React from 'react';
import './FilterBar.css';

const SORT_OPTIONS = [
  { value: 'default',      label: 'Par défaut' },
  { value: 'price-asc',    label: 'Prix : bas → haut' },
  { value: 'price-desc',   label: 'Prix : haut → bas' },
  { value: 'rating-desc',  label: 'Meilleures notes' },
];

function FilterBar({ categories, activeCategory, onCategory, sortBy, onSort }) {
  return (
    <div className="filterbar">
      <div className="filterbar__cats">
        {categories.map(cat => (
          <button
            key={cat}
            className={`filterbar__btn ${activeCategory === cat ? 'filterbar__btn--active' : ''}`}
            onClick={() => onCategory(cat)}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      <div className="filterbar__sort">
        <label className="filterbar__sort-label">Trier par :</label>
        <select
          className="filterbar__select"
          value={sortBy}
          onChange={e => onSort(e.target.value)}
        >
          {SORT_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default FilterBar;
