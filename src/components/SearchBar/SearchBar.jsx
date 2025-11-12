import React from 'react';
import styles from './SearchBar.module.css';

const SearchBar = ({ value, onChange }) => {
  return (
    <div className={styles.searchContainer}>
      <label htmlFor="search-input" className={styles.visuallyHidden}>
        Search by name, role, or location
      </label>
      <input
        id="search-input"
        type="text"
        placeholder="Search by name, role, or location..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={styles.searchInput}
        aria-describedby="search-description"
      />
      <span id="search-description" className={styles.visuallyHidden}>
        Search will filter results as you type
      </span>
    </div>
  );
};

export default SearchBar;