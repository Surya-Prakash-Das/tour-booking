import { Check, Calendar, Users, Mail, MapPin, Download } from 'lucide-react';
import { Booking } from '../types/booking';

interface BookingConfirmationProps {
  booking: Booking;
  onClose: () => void;
  onViewBookings: () => void;
}

export const BookingConfirmation = ({ booking, onClose, onViewBookings }: BookingConfirmationProps) => {
  const handleDownloadConfirmation = () => {
    const confirmationText = `
BOOKING CONFIRMATION
====================

Booking ID: ${booking.id}
Tour: ${booking.tourTitle}
Destination: ${booking.destination}, ${booking.country}
Date: ${new Date(booking.selectedDate).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })}
Number of Travelers: ${booking.numberOfTravelers}
Price per Person: $${booking.pricePerPerson}
Total Price: $${booking.totalPrice.toLocaleString()}

Customer Information:
Name: ${booking.customerInfo.firstName} ${booking.customerInfo.lastName}
Email: ${booking.customerInfo.email}
Phone: ${booking.customerInfo.phone}

${booking.specialRequests ? `Special Requests:\n${booking.specialRequests}` : ''}

Booking Date: ${new Date(booking.bookingDate).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })}
Status: ${booking.status.toUpperCase()}

Thank you for booking with us!
    `.trim();

    const blob = new Blob([confirmationText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `booking-confirmation-${booking.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-8">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="bg-green-100 p-4 rounded-full mb-4">
              <Check size={48} className="text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Booking Confirmed!</h2>
            <p className="text-gray-600">
              Your tour has been successfully booked. A confirmation email has been sent to{' '}
              <span className="font-semibold">{booking.customerInfo.email}</span>
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-800">Booking Details</h3>
              <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-semibold">
                {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
              </span>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-white p-2 rounded-lg">
                  <img
                    src={booking.tourImage}
                    alt={booking.tourTitle}
                    className="w-16 h-16 object-cover rounded"
                  />
                </div>
                <div>
                  <p className="font-bold text-gray-800">{booking.tourTitle}</p>
                  <p className="text-sm text-gray-600 flex items-center gap-1">
                    <MapPin size={14} />
                    {booking.destination}, {booking.country}
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Booking ID</p>
                    <p className="font-semibold text-gray-800">{booking.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Booking Date</p>
                    <p className="font-semibold text-gray-800">
                      {new Date(booking.bookingDate).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar size={18} className="text-tourism-600" />
                  <p className="text-sm font-semibold text-gray-700">Tour Date</p>
                </div>
                <p className="text-gray-800 ml-6">
                  {new Date(booking.selectedDate).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center gap-2 mb-2">
                  <Users size={18} className="text-tourism-600" />
                  <p className="text-sm font-semibold text-gray-700">Travelers</p>
                </div>
                <p className="text-gray-800 ml-6">{booking.numberOfTravelers} {booking.numberOfTravelers === 1 ? 'person' : 'people'}</p>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center gap-2 mb-2">
                  <Mail size={18} className="text-tourism-600" />
                  <p className="text-sm font-semibold text-gray-700">Contact Information</p>
                </div>
                <div className="ml-6 space-y-1">
                  <p className="text-gray-800">
                    {booking.customerInfo.firstName} {booking.customerInfo.lastName}
                  </p>
                  <p className="text-gray-600 text-sm">{booking.customerInfo.email}</p>
                  <p className="text-gray-600 text-sm">{booking.customerInfo.phone}</p>
                </div>
              </div>

              {booking.specialRequests && (
                <div className="border-t border-gray-200 pt-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Special Requests</p>
                  <p className="text-gray-600 text-sm ml-0">{booking.specialRequests}</p>
                </div>
              )}

              <div className="border-t border-gray-200 pt-4 bg-tourism-50 -mx-6 -mb-6 px-6 py-4 rounded-b-xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-700">Price per person</span>
                  <span className="font-semibold">${booking.pricePerPerson}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-700">Number of travelers</span>
                  <span className="font-semibold">{booking.numberOfTravelers}</span>
                </div>
                <div className="border-t border-tourism-200 pt-3 mt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-800">Total Paid</span>
                    <span className="text-2xl font-bold text-tourism-600">
                      ${booking.totalPrice.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={handleDownloadConfirmation}
              className="flex items-center justify-center gap-2 bg-gray-100 text-gray-800 py-3 px-6 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
            >
              <Download size={20} />
              Download Confirmation
            </button>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={onViewBookings}
                className="bg-tourism-600 text-white py-3 px-6 rounded-xl font-semibold hover:bg-tourism-700 transition-colors"
              >
                View All Bookings
              </button>
              <button
                onClick={onClose}
                className="border-2 border-gray-300 text-gray-700 py-3 px-6 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
              >
                Continue Browsing
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
