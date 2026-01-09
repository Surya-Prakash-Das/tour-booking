import { useState } from 'react';
import { X, Calendar, Users, Mail, Phone, User, MessageSquare } from 'lucide-react';
import { Tour } from '../types/tour';
import { BookingFormData } from '../types/booking';

interface BookingFormProps {
  tour: Tour;
  onClose: () => void;
  onSubmit: (formData: BookingFormData) => void;
}

export const BookingForm = ({ tour, onClose, onSubmit }: BookingFormProps) => {
  const [formData, setFormData] = useState<BookingFormData>({
    tourId: tour.id,
    selectedDate: tour.startDates[0] || '',
    numberOfTravelers: 1,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specialRequests: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormData, string>>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof BookingFormData, string>> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    if (!formData.selectedDate) {
      newErrors.selectedDate = 'Please select a date';
    }
    if (formData.numberOfTravelers < 1 || formData.numberOfTravelers > tour.maxGroupSize) {
      newErrors.numberOfTravelers = `Number must be between 1 and ${tour.maxGroupSize}`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleChange = (field: keyof BookingFormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const totalPrice = tour.price * formData.numberOfTravelers;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-800">Book Your Tour</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 bg-gray-50 border-b">
          <div className="flex gap-4">
            <img
              src={tour.image}
              alt={tour.title}
              className="w-24 h-24 object-cover rounded-lg"
            />
            <div>
              <h3 className="font-bold text-lg text-gray-800">{tour.title}</h3>
              <p className="text-gray-600">{tour.destination}, {tour.country}</p>
              <p className="text-tourism-600 font-semibold mt-1">${tour.price} per person</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <Calendar size={18} />
                Select Date *
              </label>
              <select
                value={formData.selectedDate}
                onChange={(e) => handleChange('selectedDate', e.target.value)}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-tourism-600 ${
                  errors.selectedDate ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Choose a date</option>
                {tour.startDates.map((date) => (
                  <option key={date} value={date}>
                    {new Date(date).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </option>
                ))}
              </select>
              {errors.selectedDate && (
                <p className="text-red-500 text-sm mt-1">{errors.selectedDate}</p>
              )}
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <Users size={18} />
                Number of Travelers *
              </label>
              <input
                type="number"
                min="1"
                max={tour.maxGroupSize}
                value={formData.numberOfTravelers}
                onChange={(e) => handleChange('numberOfTravelers', parseInt(e.target.value) || 1)}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-tourism-600 ${
                  errors.numberOfTravelers ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.numberOfTravelers && (
                <p className="text-red-500 text-sm mt-1">{errors.numberOfTravelers}</p>
              )}
              <p className="text-sm text-gray-500 mt-1">Maximum {tour.maxGroupSize} travelers</p>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Personal Information</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <User size={18} />
                  First Name *
                </label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => handleChange('firstName', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-tourism-600 ${
                    errors.firstName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="John"
                />
                {errors.firstName && (
                  <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
                )}
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <User size={18} />
                  Last Name *
                </label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => handleChange('lastName', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-tourism-600 ${
                    errors.lastName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Doe"
                />
                {errors.lastName && (
                  <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
                )}
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <Mail size={18} />
                  Email Address *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-tourism-600 ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="john.doe@example.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <Phone size={18} />
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-tourism-600 ${
                    errors.phone ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="+1 (555) 123-4567"
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                )}
              </div>
            </div>
          </div>

          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <MessageSquare size={18} />
              Special Requests (Optional)
            </label>
            <textarea
              value={formData.specialRequests}
              onChange={(e) => handleChange('specialRequests', e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-tourism-600"
              placeholder="Any dietary restrictions, accessibility needs, or special requests..."
            />
          </div>

          <div className="bg-tourism-50 p-6 rounded-xl mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-700">Price per person:</span>
              <span className="font-semibold">${tour.price}</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-700">Number of travelers:</span>
              <span className="font-semibold">{formData.numberOfTravelers}</span>
            </div>
            <div className="border-t border-tourism-200 mt-4 pt-4">
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-gray-800">Total Price:</span>
                <span className="text-2xl font-bold text-tourism-600">${totalPrice.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-tourism-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-tourism-700 transition-colors shadow-lg"
            >
              Confirm Booking - ${totalPrice.toLocaleString()}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
