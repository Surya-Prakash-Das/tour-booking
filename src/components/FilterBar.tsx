import { Filter, SlidersHorizontal } from 'lucide-react';
import { TourCategory } from '../types/tour';

interface FilterBarProps {
  onCategoryChange: (category: TourCategory | 'All') => void;
  onSortChange: (sort: 'price-low' | 'price-high' | 'rating' | 'duration') => void;
  selectedCategory: TourCategory | 'All';
}

export const FilterBar = ({ onCategoryChange, onSortChange, selectedCategory }: FilterBarProps) => {
  const categories: (TourCategory | 'All')[] = [
    'All',
    'Adventure',
    'Beach',
    'Cultural',
    'Wildlife',
    'City',
    'Mountain',
    'Cruise',
    'Food & Wine'
  ];

  return (
    <div className="bg-white shadow-md py-6 sticky top-[140px] z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Filter className="text-tourism-600" size={20} />
            <h3 className="font-semibold text-gray-800">Filter Tours</h3>
          </div>

          <div className="flex items-center gap-3">
            <SlidersHorizontal className="text-tourism-600" size={20} />
            <select
              onChange={(e) => onSortChange(e.target.value as any)}
              className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-tourism-500 focus:outline-none cursor-pointer"
            >
              <option value="rating">Sort by Rating</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="duration">Duration</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-tourism-600 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-tourism-100 hover:text-tourism-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
