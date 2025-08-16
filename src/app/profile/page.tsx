'use client';

import { useState } from 'react';
import { Ticket } from "@/data/buses";

export default function ProfilePage() {
  // Mock booking data - in a real app, this would come from an API
  const [bookings] = useState<Ticket[]>([
    {
      id: 'BK1703123456789',
      busId: 'BUS001',
      passengerName: 'Rahul Sharma',
      passengerEmail: 'rahul.sharma@example.com',
      passengerPhone: '+91-9876543210',
      seatNumber: 'A1',
      bookingDate: '2024-12-20',
      travelDate: '2024-12-25',
      status: 'Confirmed',
      totalAmount: 450
    },
    {
      id: 'BK1703123456790',
      busId: 'BUS002',
      passengerName: 'Rahul Sharma',
      passengerEmail: 'rahul.sharma@example.com',
      passengerPhone: '+91-9876543210',
      seatNumber: 'B2',
      bookingDate: '2024-12-15',
      travelDate: '2024-12-20',
      status: 'Completed',
      totalAmount: 750
    }
  ]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-success';
      case 'Cancelled':
        return 'bg-danger';
      case 'Completed':
        return 'bg-secondary';
      default:
        return 'bg-primary';
    }
  };

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <h1 className="mb-4">My Bookings</h1>
          
          {bookings.length === 0 ? (
            <div className="text-center py-5">
              <h4>No bookings found</h4>
              <p className="text-muted">You haven't made any bookings yet.</p>
              <a href="/plan" className="btn btn-primary">Book Your First Trip</a>
            </div>
          ) : (
            <div className="row">
              {bookings.map((booking) => (
                <div key={booking.id} className="col-12 mb-4">
                  <div className="card">
                    <div className="card-header d-flex justify-content-between align-items-center">
                      <h5 className="mb-0">Booking ID: {booking.id}</h5>
                      <span className={`badge ${getStatusBadge(booking.status)}`}>
                        {booking.status}
                      </span>
                    </div>
                    <div className="card-body">
                      <div className="row">
                        <div className="col-md-6">
                          <h6>Passenger Details</h6>
                          <p className="mb-1"><strong>Name:</strong> {booking.passengerName}</p>
                          <p className="mb-1"><strong>Email:</strong> {booking.passengerEmail}</p>
                          <p className="mb-1"><strong>Phone:</strong> {booking.passengerPhone}</p>
                          <p className="mb-1"><strong>Seat:</strong> {booking.seatNumber}</p>
                        </div>
                        <div className="col-md-6">
                          <h6>Trip Details</h6>
                          <p className="mb-1"><strong>Bus ID:</strong> {booking.busId}</p>
                          <p className="mb-1"><strong>Travel Date:</strong> {new Date(booking.travelDate).toLocaleDateString()}</p>
                          <p className="mb-1"><strong>Booking Date:</strong> {new Date(booking.bookingDate).toLocaleDateString()}</p>
                          <p className="mb-1"><strong>Amount Paid:</strong> ₹{booking.totalAmount}</p>
                        </div>
                      </div>
                      
                      <div className="mt-3">
                        <div className="btn-group" role="group">
                          <button 
                            className="btn btn-outline-primary btn-sm"
                            onClick={() => window.print()}
                          >
                            Print Ticket
                          </button>
                          <button className="btn btn-outline-info btn-sm">
                            Download PDF
                          </button>
                          {booking.status === 'Confirmed' && (
                            <button className="btn btn-outline-danger btn-sm">
                              Cancel Booking
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          <div className="text-center mt-4">
            <a href="/plan" className="btn btn-primary">Book Another Trip</a>
          </div>
        </div>
      </div>
    </div>
  );
}