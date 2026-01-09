export interface Tour {
  id: string;
  title: string;
  destination: string;
  country: string;
  description: string;
  duration: number;
  price: number;
  image: string;
  rating: number;
  reviewCount: number;
  category: TourCategory;
  startDates: string[];
  included: string[];
  highlights: string[];
  maxGroupSize: number;
}

export type TourCategory =
  | 'Adventure'
  | 'Beach'
  | 'Cultural'
  | 'Wildlife'
  | 'City'
  | 'Mountain'
  | 'Cruise'
  | 'Food & Wine';

export interface FilterOptions {
  searchQuery: string;
  category: TourCategory | 'All';
  destination: string;
  priceRange: [number, number];
  duration: string;
  sortBy: 'price-low' | 'price-high' | 'rating' | 'duration';
}
