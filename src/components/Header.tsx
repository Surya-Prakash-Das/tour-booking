import { MapPin, Phone, Mail } from 'lucide-react';

export const Header = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="bg-tourism-700 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <Phone size={16} />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={16} />
              <span>info@tourbooking.com</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={16} />
            <span>Book Your Dream Vacation Today</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <MapPin className="text-tourism-600" size={32} />
            <div>
              <h1 className="text-2xl font-bold text-tourism-800">TourBooking</h1>
              <p className="text-xs text-gray-600">Explore the World</p>
            </div>
          </div>

          <nav className="hidden md:flex gap-8">
            <a href="#" className="text-gray-700 hover:text-tourism-600 font-semibold transition-colors">Home</a>
            <a href="#tours" className="text-gray-700 hover:text-tourism-600 font-semibold transition-colors">Tours</a>
            <a href="#about" className="text-gray-700 hover:text-tourism-600 font-semibold transition-colors">About</a>
            <a href="#contact" className="text-gray-700 hover:text-tourism-600 font-semibold transition-colors">Contact</a>
          </nav>

          <button className="bg-tourism-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-tourism-700 transition-colors">
            Book Now
          </button>
        </div>
      </div>
    </header>
  );
};
