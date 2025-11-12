import React from "react";
import styles from "./PersonItem.module.css";

const PersonItem = ({ person, isSelected, onSelect }) => {
  const handleClick = () => {
    onSelect(person);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(person);
    }
  };
  return (
    <div
      className={`${styles.personItem} ${isSelected ? styles.selected : ""}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      //   aria-label={`Select ${person.name}, ${person.role} in ${person.location}}`
      aria-pressed={isSelected}
    >
      <div className={styles.personHeader}>
        <h2 className={styles.personName}>{person.name}</h2>
        <span className={styles.personRate}>${person.rate}</span>
      </div>
      <div className={styles.personDetails}>
        <span className={styles.personRole}>{person.role}</span>
        <span className={styles.personLocation}>{person.location}</span>
      </div>
    </div>
  );
};

export default PersonItem;
