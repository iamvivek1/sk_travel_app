'use client';

import { useState } from 'react';
import { locations } from "@/data/locations";
import { sampleBuses, Bus } from "@/data/buses";
import Link from 'next/link';

export default function PlanTrip() {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [searchResults, setSearchResults] = useState<Bus[]>([]);
  const [isSearched, setIsSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!origin || !destination || !travelDate) {
      alert('Please fill in all required fields');
      return;
    }

    // Filter buses based on origin and destination
    const results = sampleBuses.filter(
      bus => bus.origin === origin && bus.destination === destination
    );
    
    setSearchResults(results);
    setIsSearched(true);
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <h1 className="text-center mb-4">Plan Your Bus Journey</h1>
          
          {/* Search Form */}
          <div className="card mb-4">
            <div className="card-body">
              <form onSubmit={handleSearch}>
                <div className="row g-3">
                  <div className="col-md-3">
                    <label htmlFor="origin" className="form-label">From</label>
                    <select
                      className="form-select"
                      id="origin"
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                      required
                    >
                      <option value="">Select Origin</option>
                      {locations.map((location) => (
                        <option key={location} value={location}>
                          {location}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="col-md-3">
                    <label htmlFor="destination" className="form-label">To</label>
                    <select
                      className="form-select"
                      id="destination"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      required
                    >
                      <option value="">Select Destination</option>
                      {locations.map((location) => (
                        <option key={location} value={location}>
                          {location}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="col-md-2">
                    <label htmlFor="date" className="form-label">Travel Date</label>
                    <input 
                      type="date" 
                      className="form-control" 
                      id="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      min={getTomorrowDate()}
                      required
                    />
                  </div>
                  
                  <div className="col-md-2">
                    <label htmlFor="passengers" className="form-label">Passengers</label>
                    <select
                      className="form-select"
                      id="passengers"
                      value={passengers}
                      onChange={(e) => setPassengers(Number(e.target.value))}
                    >
                      {[1,2,3,4,5,6].map(num => (
                        <option key={num} value={num}>{num}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="col-md-2 align-self-end">
                    <button type="submit" className="btn btn-primary w-100">
                      Search Buses
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Search Results */}
          {isSearched && (
            <div className="card">
              <div className="card-header">
                <h3>Available Buses</h3>
                {searchResults.length > 0 && (
                  <p className="mb-0 text-muted">
                    {searchResults.length} bus(es) found from {origin} to {destination}
                  </p>
                )}
              </div>
              <div className="card-body">
                {searchResults.length === 0 ? (
                  <div className="text-center py-4">
                    <h5>No buses found</h5>
                    <p className="text-muted">Try searching for a different route or date.</p>
                  </div>
                ) : (
                  <div className="row">
                    {searchResults.map((bus) => (
                      <div key={bus.id} className="col-12 mb-3">
                        <div className="card border">
                          <div className="card-body">
                            <div className="row align-items-center">
                              <div className="col-md-3">
                                <h5 className="mb-1">{bus.operator}</h5>
                                <span className={`badge ${
                                  bus.busType === 'Luxury' ? 'bg-warning' :
                                  bus.busType === 'Deluxe' ? 'bg-info' : 'bg-secondary'
                                }`}>
                                  {bus.busType}
                                </span>
                              </div>
                              
                              <div className="col-md-3">
                                <div className="d-flex align-items-center">
                                  <div className="text-center">
                                    <div className="fw-bold">{bus.departureTime}</div>
                                    <small className="text-muted">{bus.origin.split(',')[0]}</small>
                                  </div>
                                  <div className="mx-3">
                                    <div className="text-center">
                                      <small className="text-muted">{bus.duration}</small>
                                      <div>→</div>
                                    </div>
                                  </div>
                                  <div className="text-center">
                                    <div className="fw-bold">{bus.arrivalTime}</div>
                                    <small className="text-muted">{bus.destination.split(',')[0]}</small>
                                  </div>
                                </div>
                              </div>
                              
                              <div className="col-md-2">
                                <div className="text-center">
                                  <div className="fw-bold text-success">₹{bus.price}</div>
                                  <small className="text-muted">per person</small>
                                </div>
                              </div>
                              
                              <div className="col-md-2">
                                <div className="text-center">
                                  <div className="fw-bold">{bus.availableSeats}</div>
                                  <small className="text-muted">seats left</small>
                                </div>
                              </div>
                              
                              <div className="col-md-2">
                                <Link 
                                  href={`/booking?busId=${bus.id}&date=${travelDate}&passengers=${passengers}`}
                                  className="btn btn-primary w-100"
                                >
                                  Book Now
                                </Link>
                              </div>
                            </div>
                            
                            <div className="mt-2">
                              <small className="text-muted">
                                Amenities: {bus.amenities.join(', ')}
                              </small>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}