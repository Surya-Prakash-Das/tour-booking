import { useState } from 'react';
import { useBookings } from '../context/BookingContext';
import { Calendar, Users, MapPin, XCircle, CheckCircle, Clock } from 'lucide-react';
import { Booking } from '../types/booking';

export const MyBookings = () => {
  const { bookings, cancelBooking } = useBookings();
  const [filter, setFilter] = useState<'all' | 'confirmed' | 'cancelled'>('all');
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const filteredBookings = bookings.filter(booking => {
    if (filter === 'all') return true;
    return booking.status === filter;
  });

  const handleCancelBooking = (bookingId: string) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      cancelBooking(bookingId);
      setCancellingId(null);
    }
  };

  const getStatusIcon = (status: Booking['status']) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle size={20} className="text-green-600" />;
      case 'pending':
        return <Clock size={20} className="text-yellow-600" />;
      case 'cancelled':
        return <XCircle size={20} className="text-red-600" />;
    }
  };

  const getStatusColor = (status: Booking['status']) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">My Bookings</h1>
          <p className="text-gray-600">Manage and view all your tour bookings</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
                filter === 'all'
                  ? 'bg-tourism-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Bookings ({bookings.length})
            </button>
            <button
              onClick={() => setFilter('confirmed')}
              className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
                filter === 'confirmed'
                  ? 'bg-tourism-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Confirmed ({bookings.filter(b => b.status === 'confirmed').length})
            </button>
            <button
              onClick={() => setFilter('cancelled')}
              className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
                filter === 'cancelled'
                  ? 'bg-tourism-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Cancelled ({bookings.filter(b => b.status === 'cancelled').length})
            </button>
          </div>
        </div>

        {filteredBookings.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <div className="text-gray-400 mb-4">
              <Calendar size={64} className="mx-auto" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">No bookings found</h3>
            <p className="text-gray-600 mb-6">
              {filter === 'all'
                ? "You haven't made any bookings yet. Start exploring amazing tours!"
                : `You don't have any ${filter} bookings.`}
            </p>
            <a
              href="/"
              className="inline-block bg-tourism-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-tourism-700 transition-colors"
            >
              Browse Tours
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredBookings
              .sort((a, b) => new Date(b.bookingDate).getTime() - new Date(a.bookingDate).getTime())
              .map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="md:flex">
                    <div className="md:w-64 h-48 md:h-auto">
                      <img
                        src={booking.tourImage}
                        alt={booking.tourTitle}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-800 mb-1">
                            {booking.tourTitle}
                          </h3>
                          <p className="text-gray-600 flex items-center gap-1">
                            <MapPin size={16} />
                            {booking.destination}, {booking.country}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(booking.status)}
                          <span
                            className={`px-4 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                              booking.status
                            )}`}
                          >
                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                          </span>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                          <Calendar className="text-tourism-600" size={20} />
                          <div>
                            <p className="text-xs text-gray-600">Tour Date</p>
                            <p className="font-semibold text-gray-800">
                              {new Date(booking.selectedDate).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric'
                              })}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                          <Users className="text-tourism-600" size={20} />
                          <div>
                            <p className="text-xs text-gray-600">Travelers</p>
                            <p className="font-semibold text-gray-800">
                              {booking.numberOfTravelers} {booking.numberOfTravelers === 1 ? 'person' : 'people'}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                          <div className="bg-tourism-600 p-2 rounded">
                            <span className="text-white font-bold text-sm">ID</span>
                          </div>
                          <div>
                            <p className="text-xs text-gray-600">Booking ID</p>
                            <p className="font-semibold text-gray-800 text-sm">{booking.id}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Total Price</p>
                          <p className="text-2xl font-bold text-tourism-600">
                            ${booking.totalPrice.toLocaleString()}
                          </p>
                          <p className="text-xs text-gray-500">
                            Booked on{' '}
                            {new Date(booking.bookingDate).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </p>
                        </div>

                        {booking.status !== 'cancelled' && (
                          <div className="flex gap-3">
                            {cancellingId === booking.id ? (
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleCancelBooking(booking.id)}
                                  className="px-6 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
                                >
                                  Confirm Cancel
                                </button>
                                <button
                                  onClick={() => setCancellingId(null)}
                                  className="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                                >
                                  Keep Booking
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => setCancellingId(booking.id)}
                                className="px-6 py-2 border-2 border-red-600 text-red-600 rounded-lg font-semibold hover:bg-red-50 transition-colors"
                              >
                                Cancel Booking
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};
