import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FilterBar } from './components/FilterBar';
import { TourGrid } from './components/TourGrid';
import { TourModal } from './components/TourModal';
import { Footer } from './components/Footer';
import { useTourFilters } from './hooks/useTourFilters';
import { tours } from './data/tours';
import { Tour } from './types/tour';

function App() {
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);

  const {
    filteredTours,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    setSortBy,
  } = useTourFilters(tours);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Hero onSearchChange={setSearchQuery} />
      <FilterBar
        onCategoryChange={setSelectedCategory}
        onSortChange={setSortBy}
        selectedCategory={selectedCategory}
      />
      <main className="flex-1">
        <TourGrid tours={filteredTours} onTourSelect={setSelectedTour} />
      </main>
      <Footer />
      <TourModal tour={selectedTour} onClose={() => setSelectedTour(null)} />
    </div>
  );
}

export default App;
