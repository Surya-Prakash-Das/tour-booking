import { Star, Clock, Users, MapPin, Calendar } from 'lucide-react';
import { Tour } from '../types/tour';

interface TourCardProps {
  tour: Tour;
  onSelect: (tour: Tour) => void;
}

export const TourCard = ({ tour, onSelect }: TourCardProps) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover cursor-pointer" onClick={() => onSelect(tour)}>
      <div className="relative h-64 overflow-hidden">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-lg">
          <span className="text-tourism-600 font-bold">${tour.price}</span>
        </div>
        <div className="absolute top-4 left-4 bg-tourism-600 text-white px-3 py-1 rounded-full shadow-lg text-sm font-semibold">
          {tour.category}
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-1">{tour.title}</h3>
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin size={16} />
              <span className="text-sm">{tour.destination}, {tour.country}</span>
            </div>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{tour.description}</p>

        <div className="grid grid-cols-3 gap-4 mb-4 py-4 border-y border-gray-100">
          <div className="flex items-center gap-2">
            <Clock size={18} className="text-tourism-600" />
            <div>
              <p className="text-xs text-gray-500">Duration</p>
              <p className="text-sm font-semibold">{tour.duration} days</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Users size={18} className="text-tourism-600" />
            <div>
              <p className="text-xs text-gray-500">Max Size</p>
              <p className="text-sm font-semibold">{tour.maxGroupSize} ppl</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Calendar size={18} className="text-tourism-600" />
            <div>
              <p className="text-xs text-gray-500">Dates</p>
              <p className="text-sm font-semibold">{tour.startDates.length} avail</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Star size={18} className="fill-yellow-400 text-yellow-400" />
              <span className="font-bold text-gray-800">{tour.rating}</span>
            </div>
            <span className="text-sm text-gray-500">({tour.reviewCount} reviews)</span>
          </div>

          <button className="bg-tourism-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-tourism-700 transition-colors">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};
