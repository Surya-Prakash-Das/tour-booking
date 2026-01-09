import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FilterBar } from './components/FilterBar';
import { TourGrid } from './components/TourGrid';
import { TourModal } from './components/TourModal';
import { Footer } from './components/Footer';
import { BookingForm } from './components/BookingForm';
import { BookingConfirmation } from './components/BookingConfirmation';
import { MyBookings } from './pages/MyBookings';
import { BookingProvider, useBookings } from './context/BookingContext';
import { useTourFilters } from './hooks/useTourFilters';
import { tours } from './data/tours';
import { Tour } from './types/tour';
import { Booking, BookingFormData } from './types/booking';
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [currentBooking, setCurrentBooking] = useState<Booking | null>(null);
  const { addBooking } = useBookings();

  const {
    filteredTours,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    setSortBy,
  } = useTourFilters(tours);

  const handleTourSelect = (tour: Tour) => {
    setSelectedTour(tour);
  };

  const handleCloseModal = () => {
    setSelectedTour(null);
  };

  const handleBookNow = (tour: Tour) => {
    setSelectedTour(tour);
    setShowBookingForm(true);
  };

  const handleBookingSubmit = (formData: BookingFormData) => {
    const newBooking: Booking = {
      id: uuidv4(),
      tourId: formData.tourId,
      tourTitle: selectedTour!.title,
      tourImage: selectedTour!.image,
      destination: selectedTour!.destination,
      country: selectedTour!.country,
      selectedDate: formData.selectedDate,
      numberOfTravelers: formData.numberOfTravelers,
      pricePerPerson: selectedTour!.price,
      totalPrice: selectedTour!.price * formData.numberOfTravelers,
      bookingDate: new Date().toISOString(),
      status: 'confirmed',
      customerInfo: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone
      },
      specialRequests: formData.specialRequests
    };

    addBooking(newBooking);
    setCurrentBooking(newBooking);
    setShowBookingForm(false);
    setSelectedTour(null);
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <Routes>
          <Route path="/" element={
            <>
              <Hero onSearchChange={setSearchQuery} />
              <FilterBar
                onCategoryChange={setSelectedCategory}
                onSortChange={setSortBy}
                selectedCategory={selectedCategory}
              />
              <main className="flex-1">
                <TourGrid tours={filteredTours} onTourSelect={handleTourSelect} />
              </main>
              <Footer />
              <TourModal
                tour={selectedTour}
                onClose={handleCloseModal}
                onBookNow={handleBookNow}
              />
              {showBookingForm && selectedTour && (
                <BookingForm
                  tour={selectedTour}
                  onClose={() => setShowBookingForm(false)}
                  onSubmit={handleBookingSubmit}
                />
              )}
              {currentBooking && (
                <BookingConfirmation
                  booking={currentBooking}
                  onClose={() => setCurrentBooking(null)}
                  onViewBookings={() => window.location.href = '/my-bookings'}
                />
              )}
            </>
          } />
          <Route path="/my-bookings" element={<MyBookings />} />
        </Routes>
      </div>
    </Router>
  );
}

function AppWrapper() {
  return (
    <BookingProvider>
      <App />
    </BookingProvider>
  );
}

export default AppWrapper;
