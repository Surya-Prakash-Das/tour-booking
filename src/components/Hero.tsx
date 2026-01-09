import { Search, Calendar, MapPin as MapPinIcon } from 'lucide-react';

interface HeroProps {
  onSearchChange: (value: string) => void;
}

export const Hero = ({ onSearchChange }: HeroProps) => {
  return (
    <section className="relative h-[600px] bg-gradient-to-r from-tourism-800 to-tourism-600 overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-20"></div>

      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1920&q=80')"
        }}
      ></div>

      <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-white">
        <h1 className="text-5xl md:text-7xl font-bold text-center mb-4 drop-shadow-lg">
          Discover Your Next Adventure
        </h1>
        <p className="text-xl md:text-2xl text-center mb-12 max-w-2xl drop-shadow-md">
          Explore amazing destinations around the world with our curated tours
        </p>

        <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3">
              <Search className="text-tourism-600" size={24} />
              <input
                type="text"
                placeholder="Search destinations..."
                className="bg-transparent flex-1 outline-none text-gray-800"
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </div>

            <div className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3">
              <MapPinIcon className="text-tourism-600" size={24} />
              <select className="bg-transparent flex-1 outline-none text-gray-800 cursor-pointer">
                <option>All Destinations</option>
                <option>Asia</option>
                <option>Europe</option>
                <option>Americas</option>
                <option>Africa</option>
                <option>Oceania</option>
              </select>
            </div>

            <div className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3">
              <Calendar className="text-tourism-600" size={24} />
              <select className="bg-transparent flex-1 outline-none text-gray-800 cursor-pointer">
                <option>Any Date</option>
                <option>Next Month</option>
                <option>Next 3 Months</option>
                <option>Next 6 Months</option>
              </select>
            </div>
          </div>

          <button className="w-full mt-6 bg-tourism-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-tourism-700 transition-colors shadow-lg">
            Search Tours
          </button>
        </div>
      </div>
    </section>
  );
};
