import React from "react";
import styles from './searchBar.module.css';

const SearchBar = ({ value, onChange }) => {
  return (
    <div className={styles.searchContainer}>
      <label htmlFor="search-input" className={styles.visuallyhidden}>
        Search by Name
      </label>
      <input
        id="search-input"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={styles.searchInput}
        aria-describedby="search-description"
      />
      <span id="search-description" className={styles.visuallyhidden}>
        {" "}
        Search will filter{" "}
      </span>
    </div>
  );
};

export default SearchBar;
