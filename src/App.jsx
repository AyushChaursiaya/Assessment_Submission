import React, { useState } from 'react';
import SearchBar from './components/SearchBar/SearchBar';
import SortDropdown from './components/SortDropdown/SortDropdown';
import PeopleList from './components/PeopleList/PeopleList';
import DetailPanel from './components/DetailPanel/DetailPanel';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useFilteredPeople } from './hooks/useFilteredPeople';
import { useSortedPeople } from './hooks/useSortedPeople';
import { mockPeople } from './data/mockData';
import styles from './App.module.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useLocalStorage('nota-save-sort', 'name-az');
  const [selectedPerson, setSelectedPerson] = useState(null);
  
  const filteredPeople = useFilteredPeople(mockPeople, searchTerm);
  const sortedPeople = useSortedPeople(filteredPeople, sortBy);

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1>Nota Save</h1>
      </header>
      
      <div className={styles.controls}>
        <SearchBar 
          value={searchTerm}
          onChange={setSearchTerm}
        />
        <SortDropdown 
          value={sortBy}
          onChange={setSortBy}
        />
      </div>
      
      <div className={styles.content}>
        <div className={styles.listSection}>
          <PeopleList
            people={sortedPeople}
            selectedPerson={selectedPerson}
            onSelectPerson={setSelectedPerson}
          />
        </div>
        
        <div className={styles.detailSection}>
          {selectedPerson ? (
            <DetailPanel 
              person={selectedPerson}
              onClose={() => setSelectedPerson(null)}
            />
          ) : (
            <div className={styles.placeholder}>
              <p>Select a person to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;