'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { sampleBuses, Bus, Ticket } from "@/data/buses";

function BookingForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const [bus, setBus] = useState<Bus | null>(null);
  const [passengers, setPassengers] = useState(1);
  const [travelDate, setTravelDate] = useState('');
  const [passengerDetails, setPassengerDetails] = useState([
    { name: '', email: '', phone: '' }
  ]);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const busId = searchParams.get('busId');
    const date = searchParams.get('date');
    const passengerCount = searchParams.get('passengers');
    
    if (busId) {
      const foundBus = sampleBuses.find(b => b.id === busId);
      setBus(foundBus || null);
    }
    
    if (date) {
      setTravelDate(date);
    }
    
    if (passengerCount) {
      const count = parseInt(passengerCount);
      setPassengers(count);
      setPassengerDetails(Array(count).fill(null).map(() => ({ name: '', email: '', phone: '' })));
      setSelectedSeats(Array(count).fill(''));
    }
  }, [searchParams]);

  const handlePassengerDetailChange = (index: number, field: string, value: string) => {
    const updated = [...passengerDetails];
    updated[index] = { ...updated[index], [field]: value };
    setPassengerDetails(updated);
  };

  const handleSeatSelection = (index: number, seat: string) => {
    const updated = [...selectedSeats];
    updated[index] = seat;
    setSelectedSeats(updated);
  };

  const generateSeatOptions = () => {
    if (!bus) return [];
    const seats = [];
    for (let i = 1; i <= bus.totalSeats; i++) {
      const seatNumber = `${String.fromCharCode(65 + Math.floor((i-1)/4))}${((i-1)%4)+1}`;
      seats.push(seatNumber);
    }
    return seats;
  };

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Validate form
    const isValid = passengerDetails.every(p => p.name && p.email && p.phone) &&
                   selectedSeats.every(seat => seat !== '');

    if (!isValid) {
      alert('Please fill in all passenger details and select seats');
      setIsLoading(false);
      return;
    }

    // Simulate booking process
    setTimeout(() => {
      const bookingId = 'BK' + Date.now();
      alert(`Booking confirmed! Your booking ID is: ${bookingId}`);
      router.push(`/booking/confirmation?id=${bookingId}`);
      setIsLoading(false);
    }, 2000);
  };

  if (!bus) {
    return (
      <div className="container mt-4">
        <div className="text-center">
          <h3>Bus not found</h3>
          <p>Please go back and select a valid bus.</p>
        </div>
      </div>
    );
  }

  const totalAmount = bus.price * passengers;

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-8">
          <div className="card mb-4">
            <div className="card-header">
              <h3>Bus Details</h3>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-6">
                  <h5>{bus.operator}</h5>
                  <p className="mb-1"><strong>Route:</strong> {bus.origin} → {bus.destination}</p>
                  <p className="mb-1"><strong>Date:</strong> {travelDate}</p>
                  <p className="mb-1"><strong>Departure:</strong> {bus.departureTime}</p>
                  <p className="mb-1"><strong>Arrival:</strong> {bus.arrivalTime}</p>
                </div>
                <div className="col-md-6">
                  <p className="mb-1"><strong>Duration:</strong> {bus.duration}</p>
                  <p className="mb-1"><strong>Bus Type:</strong> {bus.busType}</p>
                  <p className="mb-1"><strong>Price:</strong> ₹{bus.price} per person</p>
                  <p className="mb-1"><strong>Amenities:</strong> {bus.amenities.join(', ')}</p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleBooking}>
            <div className="card mb-4">
              <div className="card-header">
                <h3>Passenger Details</h3>
              </div>
              <div className="card-body">
                {passengerDetails.map((passenger, index) => (
                  <div key={index} className="mb-4">
                    <h5>Passenger {index + 1}</h5>
                    <div className="row g-3">
                      <div className="col-md-4">
                        <label className="form-label">Full Name</label>
                        <input
                          type="text"
                          className="form-control"
                          value={passenger.name}
                          onChange={(e) => handlePassengerDetailChange(index, 'name', e.target.value)}
                          required
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label">Email</label>
                        <input
                          type="email"
                          className="form-control"
                          value={passenger.email}
                          onChange={(e) => handlePassengerDetailChange(index, 'email', e.target.value)}
                          required
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label">Phone</label>
                        <input
                          type="tel"
                          className="form-control"
                          value={passenger.phone}
                          onChange={(e) => handlePassengerDetailChange(index, 'phone', e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <label className="form-label">Select Seat</label>
                      <select
                        className="form-select"
                        value={selectedSeats[index]}
                        onChange={(e) => handleSeatSelection(index, e.target.value)}
                        required
                      >
                        <option value="">Choose seat</option>
                        {generateSeatOptions().map(seat => (
                          <option 
                            key={seat} 
                            value={seat}
                            disabled={selectedSeats.includes(seat) && selectedSeats[index] !== seat}
                          >
                            {seat} {selectedSeats.includes(seat) && selectedSeats[index] !== seat ? '(Taken)' : ''}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="d-grid">
              <button 
                type="submit" 
                className="btn btn-success btn-lg"
                disabled={isLoading}
              >
                {isLoading ? 'Processing...' : `Confirm Booking - ₹${totalAmount}`}
              </button>
            </div>
          </form>
        </div>

        <div className="col-md-4">
          <div className="card">
            <div className="card-header">
              <h4>Booking Summary</h4>
            </div>
            <div className="card-body">
              <div className="d-flex justify-content-between mb-2">
                <span>Bus Fare ({passengers} passenger{passengers > 1 ? 's' : ''})</span>
                <span>₹{bus.price} × {passengers}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>₹{totalAmount}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-bold">
                <span>Total Amount</span>
                <span>₹{totalAmount}</span>
              </div>
              
              <div className="mt-3">
                <h6>Selected Seats:</h6>
                <div className="d-flex flex-wrap gap-1">
                  {selectedSeats.map((seat, index) => (
                    seat && (
                      <span key={index} className="badge bg-primary">
                        {seat}
                      </span>
                    )
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="container mt-4"><div className="text-center">Loading...</div></div>}>
      <BookingForm />
    </Suspense>
  );
}