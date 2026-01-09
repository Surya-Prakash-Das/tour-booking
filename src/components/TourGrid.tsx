import { Tour } from '../types/tour';
import { TourCard } from './TourCard';

interface TourGridProps {
  tours: Tour[];
  onTourSelect: (tour: Tour) => void;
}

export const TourGrid = ({ tours, onTourSelect }: TourGridProps) => {
  if (tours.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-md mx-auto">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">No tours found</h3>
          <p className="text-gray-600">Try adjusting your filters or search criteria</p>
        </div>
      </div>
    );
  }

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Available Tours</h2>
        <p className="text-gray-600">Found {tours.length} amazing tour{tours.length !== 1 ? 's' : ''} for you</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tours.map((tour) => (
          <TourCard key={tour.id} tour={tour} onSelect={onTourSelect} />
        ))}
      </div>
    </section>
  );
};
