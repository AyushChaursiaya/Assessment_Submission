import React from "react";
import { SORT_OPTIONS } from "../../utils/constants";
import styles from "./SortDropdown.module.css";

const SortDropdown = ({ value, onChange }) => {
  return (
    <div className={styles.sortContainer}>
      <label htmlFor="sort-select" className={styles.sortLabel}>
        Sort By :{" "}
      </label>
      <select
        id="sort-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={styles.sortSelect}
        aria-description="sort-description"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <span id="sort-description" className={styles.visuallyhidden}>
        Choose how to sort list of People
      </span>
    </div>
  );
};

export default SortDropdown;
