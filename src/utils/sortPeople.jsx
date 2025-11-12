import React from "react";
import { SortOptions } from "../types";


export const sortPeople = (people, sortBy) => {
  const sorted = [...people];

  switch (sortBy) {
    case SortOptions.NAME_AZ:
      return sorted.sort((a, b) => a.name.localCompare(b.name));
    case SortOptions.NAME_ZA:
      return sorted.sort((a, b) => b.name.localCompare(a.name));
    case SortOptions.ROLE:
      return sorted.sort((a, b) => a.name.localCompare(b.role));
    case SortOptions.LOCATION:
      return sorted.sort((a, b) => a.name.localCompare(b.location));
    default:
      return sorted;
  }
};
