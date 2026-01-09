export interface BookingFormData {
  tourId: string;
  selectedDate: string;
  numberOfTravelers: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialRequests: string;
}

export interface Booking {
  id: string;
  tourId: string;
  tourTitle: string;
  tourImage: string;
  destination: string;
  country: string;
  selectedDate: string;
  numberOfTravelers: number;
  pricePerPerson: number;
  totalPrice: number;
  bookingDate: string;
  status: BookingStatus;
  customerInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  specialRequests: string;
}

export type BookingStatus = 'confirmed' | 'pending' | 'cancelled';
