import React from "react";

export const filterProple = (people, searchTeam) => {
  if (!searchTeam || !searchTeam.trim()) return people;

  const term = searchTeam.toLowerCase().trim();
  return people.filter((person) => {
    if (!person) return false;
    return (
      (person.name && person.name.toLowerCase().includes(term)) ||
      (person.role && person.role.toLowerCase().includes(term)) ||
      (person.location && person.location.toLowerCase().includes(term))
    );
  });
};
