'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="bg-primary text-white py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <h1 className="display-4 fw-bold mb-3">SKTravel - India's Bus Booking Platform</h1>
              <p className="lead mb-4">
                Book bus tickets across India with ease. Compare prices, choose your seats, and travel comfortably.
              </p>
              <div className="d-flex flex-wrap gap-2 mb-4">
                <span className="badge bg-light text-dark px-3 py-2">25+ States Covered</span>
                <span className="badge bg-light text-dark px-3 py-2">Safe & Secure</span>
                <span className="badge bg-light text-dark px-3 py-2">24/7 Support</span>
              </div>
              <div className="d-flex gap-3">
                <Link href="/plan" className="btn btn-warning btn-lg px-4">
                  Book Now
                </Link>
                <Link href="/profile" className="btn btn-outline-light btn-lg px-4">
                  My Bookings
                </Link>
              </div>
            </div>
            <div className="col-lg-4 text-center">
              <div className="bg-white rounded p-4 text-dark">
                <h4 className="mb-3">Quick Search</h4>
                <div className="mb-3">
                  <select className="form-select mb-2">
                    <option>From City</option>
                    <option>Mumbai</option>
                    <option>Delhi</option>
                    <option>Bangalore</option>
                  </select>
                  <select className="form-select mb-2">
                    <option>To City</option>
                    <option>Pune</option>
                    <option>Jaipur</option>
                    <option>Chennai</option>
                  </select>
                  <input type="date" className="form-control mb-2" />
                </div>
                <Link href="/plan" className="btn btn-primary w-100">
                  Search Buses
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-5">
        {/* Popular Routes */}
        <div className="row mb-5">
          <div className="col-12 text-center mb-4">
            <h2 className="h1 mb-3">Popular Routes</h2>
            <p className="text-muted">Most booked bus routes across India</p>
          </div>
          
          <div className="col-md-4 mb-4">
            <div className="card h-100">
              <div className="card-body text-center">
                <h5 className="card-title">Mumbai → Pune</h5>
                <p className="text-muted">3-4 hours journey</p>
                <p className="h5 text-success">Starting ₹450</p>
                <p className="small text-muted">50+ buses daily</p>
                <Link href="/plan" className="btn btn-outline-primary">View Buses</Link>
              </div>
            </div>
          </div>
          
          <div className="col-md-4 mb-4">
            <div className="card h-100">
              <div className="card-body text-center">
                <h5 className="card-title">Delhi → Jaipur</h5>
                <p className="text-muted">5-6 hours journey</p>
                <p className="h5 text-success">Starting ₹620</p>
                <p className="small text-muted">40+ buses daily</p>
                <Link href="/plan" className="btn btn-outline-primary">View Buses</Link>
              </div>
            </div>
          </div>
          
          <div className="col-md-4 mb-4">
            <div className="card h-100">
              <div className="card-body text-center">
                <h5 className="card-title">Bangalore → Chennai</h5>
                <p className="text-muted">7-8 hours journey</p>
                <p className="h5 text-success">Starting ₹820</p>
                <p className="small text-muted">30+ buses daily</p>
                <Link href="/plan" className="btn btn-outline-primary">View Buses</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="row mb-5">
          <div className="col-12 text-center mb-4">
            <h2 className="h1 mb-3">Why Choose SKTravel?</h2>
          </div>
          
          <div className="col-md-4 mb-4">
            <div className="text-center">
              <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '80px', height: '80px'}}>
                <i className="bi bi-search fs-2"></i>
              </div>
              <h5>Easy Search</h5>
              <p className="text-muted">Find and compare buses from multiple operators. Filter by price, timing, and amenities.</p>
            </div>
          </div>
          
          <div className="col-md-4 mb-4">
            <div className="text-center">
              <div className="bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '80px', height: '80px'}}>
                <i className="bi bi-shield-check fs-2"></i>
              </div>
              <h5>Secure Booking</h5>
              <p className="text-muted">Safe and secure payment gateway. Instant booking confirmation and mobile tickets.</p>
            </div>
          </div>
          
          <div className="col-md-4 mb-4">
            <div className="text-center">
              <div className="bg-info text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '80px', height: '80px'}}>
                <i className="bi bi-headset fs-2"></i>
              </div>
              <h5>24/7 Support</h5>
              <p className="text-muted">Round-the-clock customer support for all your travel needs and queries.</p>
            </div>
          </div>
        </div>

        {/* Bus Types */}
        <div className="row mb-5">
          <div className="col-12 text-center mb-4">
            <h2 className="h1 mb-3">Bus Categories</h2>
            <p className="text-muted">Choose the right bus type for your journey</p>
          </div>
          
          <div className="col-md-4 mb-4">
            <div className="card h-100">
              <div className="card-header text-center bg-light">
                <h5 className="mb-0">Standard AC</h5>
              </div>
              <div className="card-body">
                <ul className="list-unstyled">
                  <li>✓ Air Conditioning</li>
                  <li>✓ Charging Points</li>
                  <li>✓ Water Bottle</li>
                  <li>✓ Comfortable Seats</li>
                </ul>
                <div className="text-center">
                  <p className="h4 text-success mb-1">₹400-800</p>
                  <small className="text-muted">Budget-friendly option</small>
                </div>
              </div>
            </div>
          </div>
          
          <div className="col-md-4 mb-4">
            <div className="card h-100 border-warning">
              <div className="card-header text-center bg-warning">
                <h5 className="mb-0">Deluxe Sleeper</h5>
              </div>
              <div className="card-body">
                <ul className="list-unstyled">
                  <li>✓ All Standard Features</li>
                  <li>✓ Sleeper Berths</li>
                  <li>✓ Meals Included</li>
                  <li>✓ Extra Legroom</li>
                </ul>
                <div className="text-center">
                  <p className="h4 text-success mb-1">₹800-1200</p>
                  <small className="text-muted">Perfect for overnight travel</small>
                </div>
              </div>
            </div>
          </div>
          
          <div className="col-md-4 mb-4">
            <div className="card h-100 border-success">
              <div className="card-header text-center bg-success text-white">
                <h5 className="mb-0">Luxury Volvo</h5>
              </div>
              <div className="card-body">
                <ul className="list-unstyled">
                  <li>✓ All Deluxe Features</li>
                  <li>✓ Premium Seats</li>
                  <li>✓ WiFi & Entertainment</li>
                  <li>✓ Blanket & Pillow</li>
                </ul>
                <div className="text-center">
                  <p className="h4 text-success mb-1">₹1200+</p>
                  <small className="text-muted">Premium travel experience</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="bg-light rounded p-5 text-center">
          <div className="row">
            <div className="col-md-3 col-6 mb-3">
              <h3 className="text-primary">5M+</h3>
              <p className="mb-0">Happy Customers</p>
            </div>
            <div className="col-md-3 col-6 mb-3">
              <h3 className="text-primary">25K+</h3>
              <p className="mb-0">Routes Available</p>
            </div>
            <div className="col-md-3 col-6 mb-3">
              <h3 className="text-primary">500+</h3>
              <p className="mb-0">Bus Operators</p>
            </div>
            <div className="col-md-3 col-6 mb-3">
              <h3 className="text-primary">24/7</h3>
              <p className="mb-0">Customer Support</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

