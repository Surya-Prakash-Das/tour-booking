import { useState } from 'react';
import { X, Star, Clock, Users, MapPin, Calendar, Check } from 'lucide-react';
import { Tour } from '../types/tour';

interface TourModalProps {
  tour: Tour | null;
  onClose: () => void;
  onBookNow: (tour: Tour) => void;
}

export const TourModal = ({ tour, onClose, onBookNow }: TourModalProps) => {
  const [addedToWishlist, setAddedToWishlist] = useState(false);

  if (!tour) return null;

  const handleAddToWishlist = () => {
    const wishlist = JSON.parse(localStorage.getItem('tour-wishlist') || '[]');
    const isAlreadyInWishlist = wishlist.some((item: Tour) => item.id === tour.id);

    if (!isAlreadyInWishlist) {
      wishlist.push(tour);
      localStorage.setItem('tour-wishlist', JSON.stringify(wishlist));
      setAddedToWishlist(true);
      setTimeout(() => setAddedToWishlist(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-800">{tour.title}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="relative h-96">
          <img
            src={tour.image}
            alt={tour.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-6 left-6 bg-white px-6 py-3 rounded-full shadow-lg">
            <span className="text-3xl font-bold text-tourism-600">${tour.price}</span>
            <span className="text-gray-600"> / person</span>
          </div>
        </div>

        <div className="p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2 bg-tourism-100 px-4 py-2 rounded-full">
              <MapPin size={18} className="text-tourism-600" />
              <span className="font-semibold">{tour.destination}, {tour.country}</span>
            </div>
            <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full">
              <Star size={18} className="fill-yellow-400 text-yellow-400" />
              <span className="font-semibold">{tour.rating}</span>
              <span className="text-gray-600">({tour.reviewCount} reviews)</span>
            </div>
            <div className="bg-tourism-600 text-white px-4 py-2 rounded-full font-semibold">
              {tour.category}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 mb-8 p-6 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="bg-tourism-600 p-3 rounded-lg">
                <Clock className="text-white" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-600">Duration</p>
                <p className="font-bold text-lg">{tour.duration} Days</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-tourism-600 p-3 rounded-lg">
                <Users className="text-white" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-600">Max Group Size</p>
                <p className="font-bold text-lg">{tour.maxGroupSize} People</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-tourism-600 p-3 rounded-lg">
                <Calendar className="text-white" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-600">Available Dates</p>
                <p className="font-bold text-lg">{tour.startDates.length} Options</p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Description</h3>
            <p className="text-gray-700 leading-relaxed">{tour.description}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Highlights</h3>
              <ul className="space-y-3">
                {tour.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="text-green-500 mt-1 flex-shrink-0" size={20} />
                    <span className="text-gray-700">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">What's Included</h3>
              <ul className="space-y-3">
                {tour.included.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="text-green-500 mt-1 flex-shrink-0" size={20} />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Available Start Dates</h3>
            <div className="flex flex-wrap gap-3">
              {tour.startDates.map((date, index) => (
                <button
                  key={index}
                  className="px-6 py-3 border-2 border-tourism-600 text-tourism-600 rounded-lg font-semibold hover:bg-tourism-600 hover:text-white transition-colors"
                >
                  {new Date(date).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => onBookNow(tour)}
              className="flex-1 bg-tourism-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-tourism-700 transition-colors shadow-lg"
            >
              Book This Tour - ${tour.price}
            </button>
            <button
              onClick={handleAddToWishlist}
              className={`px-8 border-2 py-4 rounded-xl font-bold transition-colors ${
                addedToWishlist
                  ? 'bg-green-100 border-green-600 text-green-600'
                  : 'border-tourism-600 text-tourism-600 hover:bg-tourism-50'
              }`}
            >
              {addedToWishlist ? 'Added!' : 'Add to Wishlist'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
