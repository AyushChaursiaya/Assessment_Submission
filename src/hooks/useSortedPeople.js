import { useMemo } from 'react'
import { sortPeople } from '../utils/sortPeople'

export const useSortedPeople = (people, sortBy) => {
  return (
    useMemo(() => {
        return sortPeople(people, sortBy);
    }, [people, sortBy])
  )
}