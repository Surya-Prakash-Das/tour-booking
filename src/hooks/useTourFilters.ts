import { useState, useMemo } from 'react';
import { Tour, TourCategory } from '../types/tour';

export const useTourFilters = (tours: Tour[]) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TourCategory | 'All'>('All');
  const [sortBy, setSortBy] = useState<'price-low' | 'price-high' | 'rating' | 'duration'>('rating');

  const filteredTours = useMemo(() => {
    let filtered = [...tours];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (tour) =>
          tour.title.toLowerCase().includes(query) ||
          tour.destination.toLowerCase().includes(query) ||
          tour.country.toLowerCase().includes(query) ||
          tour.description.toLowerCase().includes(query)
      );
    }

    if (selectedCategory !== 'All') {
      filtered = filtered.filter((tour) => tour.category === selectedCategory);
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'duration':
          return a.duration - b.duration;
        default:
          return 0;
      }
    });

    return filtered;
  }, [tours, searchQuery, selectedCategory, sortBy]);

  return {
    filteredTours,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    sortBy,
    setSortBy,
  };
};
