import { MapPin, Facebook, Instagram, Twitter, Mail, Phone } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <MapPin size={28} className="text-tourism-400" />
              <h3 className="text-2xl font-bold">TourBooking</h3>
            </div>
            <p className="text-gray-400 mb-4">
              Your trusted partner for unforgettable travel experiences around the world.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-tourism-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-tourism-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-tourism-600 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-tourism-400 transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-tourism-400 transition-colors">Our Tours</a></li>
              <li><a href="#" className="text-gray-400 hover:text-tourism-400 transition-colors">Destinations</a></li>
              <li><a href="#" className="text-gray-400 hover:text-tourism-400 transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-tourism-400 transition-colors">Reviews</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-tourism-400 transition-colors">FAQs</a></li>
              <li><a href="#" className="text-gray-400 hover:text-tourism-400 transition-colors">Booking Terms</a></li>
              <li><a href="#" className="text-gray-400 hover:text-tourism-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-tourism-400 transition-colors">Cancellation Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-tourism-400 transition-colors">Contact Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone size={20} className="text-tourism-400 mt-1" />
                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="text-gray-400">+1 (555) 123-4567</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={20} className="text-tourism-400 mt-1" />
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-gray-400">info@tourbooking.com</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-tourism-400 mt-1" />
                <div>
                  <p className="font-semibold">Address</p>
                  <p className="text-gray-400">123 Travel Street, NY 10001</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2024 TourBooking. All rights reserved. Made with ❤️ for travelers.</p>
        </div>
      </div>
    </footer>
  );
};
