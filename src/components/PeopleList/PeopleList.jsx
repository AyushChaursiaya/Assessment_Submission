import React from "react";
import PersonItem from "../PersonItem/PersonItem";
import styles from "./PeopleList.module.css";
import EmptyState from "../EmptyState/EmptyState";
const PeopleList = ({ people, selectedPerson, onSelectPerson }) => {
  if (people.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className={styles.listContainer} aria-label="List of People">
      {people.map((person) => (
        <PersonItem
          key={person.id}
          person={person}
          isSelected={selectedPerson?.id === person.id}
          onSelect={onSelectPerson}
        />
      ))}
    </div>
  );
};

export default PeopleList;
