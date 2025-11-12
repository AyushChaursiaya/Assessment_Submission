import React, { useMemo, useState } from "react";
import SearchBar from "./components/SearchBar/SearchBar";
import SortDropdown from "./components/SortDropdown/SortDropdown";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useFilteredPeople } from "./hooks/useFilteredPeople";
import { useSortedPeople } from "./hooks/useSortedPeople";
import { mockPeople } from "./types/mockData";
import PeopleList from "./components/PeopleList/PeopleList";

import styles from "./App.module.css";
import DetailPanel from "./components/DetailPanel/DetailPanel";
import { filterProple } from "./utils/filterProple";
import { sortPeople } from "./utils/sortPeople";

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useLocalStorage("nota-save-sort", "name-az");
  const [selectedPerson, setSelectedPerson] = useState(null);

  const filteredPeople = useFilteredPeople(mockPeople, searchTerm);
  const sortedPeople = useSortedPeople(mockPeople, searchTerm);


  // const filteredAndSortPeople = useMemo(() => {
  //   const filtered = filterProple(mockPeople, searchTerm);
  //   console.log("filtered app :", filtered);
  //   const sorted = sortPeople(filterProple.sortBy);
  //   console.log("after sorted: ", sorted);
  //   return sorted;
  // }, [searchTerm, sortBy])

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1>Nota save</h1>
      </header>
      <div className={styles.controls}>
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        <SortDropdown value={sortBy} onChange={setSortBy} />
      </div>
      <div className={styles.content}>
        <div className={styles.listSection}>
          <PeopleList 
            people={filteredPeople}
            selectedPerson={selectedPerson}
            onSelectedPerson={setSelectedPerson}
          />
        </div>

        {/* <div className={styles.detailSection}>
          {selectedPerson ? (
            <DetailPanel
              person={selectedPerson}
              onClick={() => setSelectedPerson(null)}
            />
          ) : (
            <div className={styles.placeholder}>
              <p>Select a person to view details</p>
            </div>
          )}
        </div> */}
      </div>
    </div>
  );
};

export default App;
