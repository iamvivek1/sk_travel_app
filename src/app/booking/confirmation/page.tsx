'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense } from 'react';
import Link from 'next/link';

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const bookingId = searchParams.get('id');

  if (!bookingId) {
    return (
      <div className="container mt-4">
        <div className="text-center">
          <h3>Invalid booking reference</h3>
          <Link href="/plan" className="btn btn-primary">Plan New Trip</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-body text-center">
              <div className="mb-4">
                <div className="text-success mb-3">
                  <svg width="64" height="64" fill="currentColor" className="bi bi-check-circle" viewBox="0 0 16 16">
                    <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                    <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.061L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z"/>
                  </svg>
                </div>
                <h2 className="text-success">Booking Confirmed!</h2>
                <p className="lead">Your bus ticket has been successfully booked.</p>
              </div>

              <div className="card bg-light mb-4">
                <div className="card-body">
                  <h4>Booking Details</h4>
                  <div className="row text-start">
                    <div className="col-6">
                      <p><strong>Booking ID:</strong> {bookingId}</p>
                      <p><strong>Status:</strong> <span className="badge bg-success">Confirmed</span></p>
                    </div>
                    <div className="col-6">
                      <p><strong>Booking Date:</strong> {new Date().toLocaleDateString()}</p>
                      <p><strong>Payment:</strong> <span className="badge bg-success">Completed</span></p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="alert alert-info">
                <h6>Important Information:</h6>
                <ul className="text-start mb-0">
                  <li>Please arrive at the boarding point 30 minutes before departure</li>
                  <li>Carry a valid ID proof during travel</li>
                  <li>Your e-ticket has been sent to your registered email</li>
                  <li>For any queries, contact our support team</li>
                </ul>
              </div>

              <div className="d-grid gap-2 d-md-flex justify-content-md-center">
                <button 
                  className="btn btn-outline-primary"
                  onClick={() => window.print()}
                >
                  Print Ticket
                </button>
                <Link href="/profile" className="btn btn-primary">
                  View My Bookings
                </Link>
                <Link href="/plan" className="btn btn-success">
                  Book Another Trip
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div className="container mt-4"><div className="text-center">Loading...</div></div>}>
      <ConfirmationContent />
    </Suspense>
  );
}