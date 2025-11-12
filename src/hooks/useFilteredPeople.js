import { useMemo } from "react";
import { filterProple } from "../utils/filterProple";

import React from "react";

export const useFilteredPeople = (people, searchTerm) => {
  return useMemo(() => {
    console.log("filtering Search Term:", searchTerm);
    console.log("filtering all people:", people);
    const filtered = filterProple(people, searchTerm);
    console.log("filtered:", filtered)
    return filtered;
  }, [people, searchTerm]);
};
