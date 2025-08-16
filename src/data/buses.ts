export interface Bus {
    id: string;
    operator: string;
    origin: string;
    destination: string;
    departureTime: string;
    arrivalTime: string;
    duration: string;
    price: number;
    availableSeats: number;
    totalSeats: number;
    amenities: string[];
    busType: 'Standard' | 'Deluxe' | 'Luxury';
}

export interface Ticket {
    id: string;
    busId: string;
    passengerName: string;
    passengerEmail: string;
    passengerPhone: string;
    seatNumber: string;
    bookingDate: string;
    travelDate: string;
    status: 'Confirmed' | 'Cancelled' | 'Completed';
    totalAmount: number;
}

export const sampleBuses: Bus[] = [
    // Mumbai Routes
    {
        id: 'BUS001',
        operator: 'RedBus Express',
        origin: 'Mumbai, Maharashtra',
        destination: 'Pune, Maharashtra',
        departureTime: '06:00',
        arrivalTime: '09:30',
        duration: '3h 30m',
        price: 450,
        availableSeats: 28,
        totalSeats: 40,
        amenities: ['AC', 'Charging Port', 'Water Bottle'],
        busType: 'Standard'
    },
    {
        id: 'BUS002',
        operator: 'Volvo Luxury',
        origin: 'Mumbai, Maharashtra',
        destination: 'Pune, Maharashtra',
        departureTime: '14:00',
        arrivalTime: '17:00',
        duration: '3h 00m',
        price: 750,
        availableSeats: 15,
        totalSeats: 24,
        amenities: ['WiFi', 'AC', 'Charging Port', 'Meals', 'Reclining Seats'],
        busType: 'Luxury'
    },
    {
        id: 'BUS003',
        operator: 'VRL Travels',
        origin: 'Mumbai, Maharashtra',
        destination: 'Bangalore, Karnataka',
        departureTime: '20:00',
        arrivalTime: '12:30',
        duration: '16h 30m',
        price: 1200,
        availableSeats: 12,
        totalSeats: 28,
        amenities: ['WiFi', 'AC', 'Charging Port', 'Meals', 'Sleeper Berth'],
        busType: 'Luxury'
    },
    {
        id: 'BUS004',
        operator: 'Shivneri Travels',
        origin: 'Mumbai, Maharashtra',
        destination: 'Nashik, Maharashtra',
        departureTime: '08:30',
        arrivalTime: '12:30',
        duration: '4h 00m',
        price: 380,
        availableSeats: 32,
        totalSeats: 45,
        amenities: ['AC', 'Charging Port'],
        busType: 'Standard'
    },

    // Delhi Routes
    {
        id: 'BUS005',
        operator: 'SRS Travels',
        origin: 'Delhi, Delhi',
        destination: 'Jaipur, Rajasthan',
        departureTime: '08:00',
        arrivalTime: '13:30',
        duration: '5h 30m',
        price: 650,
        availableSeats: 22,
        totalSeats: 35,
        amenities: ['AC', 'Charging Port', 'Water Bottle'],
        busType: 'Standard'
    },
    {
        id: 'BUS006',
        operator: 'Parveen Travels',
        origin: 'Delhi, Delhi',
        destination: 'Lucknow, Uttar Pradesh',
        departureTime: '07:00',
        arrivalTime: '14:00',
        duration: '7h 00m',
        price: 700,
        availableSeats: 30,
        totalSeats: 45,
        amenities: ['AC', 'Charging Port', 'Water Bottle'],
        busType: 'Standard'
    },
    {
        id: 'BUS007',
        operator: 'Raj National Express',
        origin: 'Delhi, Delhi',
        destination: 'Agra, Uttar Pradesh',
        departureTime: '06:30',
        arrivalTime: '10:00',
        duration: '3h 30m',
        price: 420,
        availableSeats: 25,
        totalSeats: 40,
        amenities: ['AC', 'Charging Port'],
        busType: 'Standard'
    },
    {
        id: 'BUS008',
        operator: 'Volvo Express',
        origin: 'Delhi, Delhi',
        destination: 'Chandigarh, Punjab',
        departureTime: '09:00',
        arrivalTime: '14:30',
        duration: '5h 30m',
        price: 850,
        availableSeats: 18,
        totalSeats: 32,
        amenities: ['WiFi', 'AC', 'Charging Port', 'Meals'],
        busType: 'Deluxe'
    },

    // Bangalore Routes
    {
        id: 'BUS009',
        operator: 'Kallada Travels',
        origin: 'Bangalore, Karnataka',
        destination: 'Chennai, Tamil Nadu',
        departureTime: '22:00',
        arrivalTime: '05:30',
        duration: '7h 30m',
        price: 850,
        availableSeats: 18,
        totalSeats: 32,
        amenities: ['AC', 'Charging Port', 'Sleeper Berth'],
        busType: 'Deluxe'
    },
    {
        id: 'BUS010',
        operator: 'Orange Travels',
        origin: 'Bangalore, Karnataka',
        destination: 'Hyderabad, Telangana',
        departureTime: '23:30',
        arrivalTime: '08:00',
        duration: '8h 30m',
        price: 950,
        availableSeats: 25,
        totalSeats: 38,
        amenities: ['WiFi', 'AC', 'Charging Port', 'Sleeper Berth'],
        busType: 'Deluxe'
    },
    {
        id: 'BUS011',
        operator: 'KPN Travels',
        origin: 'Bangalore, Karnataka',
        destination: 'Mysore, Karnataka',
        departureTime: '07:00',
        arrivalTime: '10:30',
        duration: '3h 30m',
        price: 320,
        availableSeats: 35,
        totalSeats: 50,
        amenities: ['AC', 'Charging Port'],
        busType: 'Standard'
    },

    // Chennai Routes
    {
        id: 'BUS012',
        operator: 'Parveen Travels',
        origin: 'Chennai, Tamil Nadu',
        destination: 'Bangalore, Karnataka',
        departureTime: '21:30',
        arrivalTime: '05:00',
        duration: '7h 30m',
        price: 820,
        availableSeats: 20,
        totalSeats: 35,
        amenities: ['AC', 'Charging Port', 'Sleeper Berth'],
        busType: 'Deluxe'
    },
    {
        id: 'BUS013',
        operator: 'SRS Travels',
        origin: 'Chennai, Tamil Nadu',
        destination: 'Coimbatore, Tamil Nadu',
        departureTime: '22:00',
        arrivalTime: '06:30',
        duration: '8h 30m',
        price: 750,
        availableSeats: 22,
        totalSeats: 40,
        amenities: ['AC', 'Charging Port', 'Sleeper Berth'],
        busType: 'Deluxe'
    },

    // Hyderabad Routes
    {
        id: 'BUS014',
        operator: 'Jabbar Travels',
        origin: 'Hyderabad, Telangana',
        destination: 'Bangalore, Karnataka',
        departureTime: '22:00',
        arrivalTime: '06:30',
        duration: '8h 30m',
        price: 900,
        availableSeats: 16,
        totalSeats: 30,
        amenities: ['WiFi', 'AC', 'Charging Port', 'Sleeper Berth'],
        busType: 'Deluxe'
    },
    {
        id: 'BUS015',
        operator: 'Rajahmundry Express',
        origin: 'Hyderabad, Telangana',
        destination: 'Visakhapatnam, Andhra Pradesh',
        departureTime: '20:30',
        arrivalTime: '06:00',
        duration: '9h 30m',
        price: 980,
        availableSeats: 14,
        totalSeats: 28,
        amenities: ['AC', 'Charging Port', 'Sleeper Berth', 'Meals'],
        busType: 'Deluxe'
    },

    // Kolkata Routes
    {
        id: 'BUS016',
        operator: 'Shyamoli Paribahan',
        origin: 'Kolkata, West Bengal',
        destination: 'Bhubaneswar, Odisha',
        departureTime: '21:00',
        arrivalTime: '06:30',
        duration: '9h 30m',
        price: 850,
        availableSeats: 20,
        totalSeats: 36,
        amenities: ['AC', 'Charging Port', 'Sleeper Berth'],
        busType: 'Deluxe'
    },

    // Pune Routes
    {
        id: 'BUS017',
        operator: 'Neeta Travels',
        origin: 'Pune, Maharashtra',
        destination: 'Goa, Goa',
        departureTime: '21:00',
        arrivalTime: '08:00',
        duration: '11h 00m',
        price: 1100,
        availableSeats: 20,
        totalSeats: 36,
        amenities: ['WiFi', 'AC', 'Charging Port', 'Sleeper Berth'],
        busType: 'Luxury'
    },
    {
        id: 'BUS018',
        operator: 'Shivshahi Travels',
        origin: 'Pune, Maharashtra',
        destination: 'Mumbai, Maharashtra',
        departureTime: '18:00',
        arrivalTime: '21:30',
        duration: '3h 30m',
        price: 420,
        availableSeats: 30,
        totalSeats: 45,
        amenities: ['AC', 'Charging Port'],
        busType: 'Standard'
    },

    // Ahmedabad Routes
    {
        id: 'BUS019',
        operator: 'Gujarat Travels',
        origin: 'Ahmedabad, Gujarat',
        destination: 'Mumbai, Maharashtra',
        departureTime: '20:00',
        arrivalTime: '08:30',
        duration: '12h 30m',
        price: 950,
        availableSeats: 18,
        totalSeats: 32,
        amenities: ['AC', 'Charging Port', 'Sleeper Berth', 'Meals'],
        busType: 'Deluxe'
    },
    {
        id: 'BUS020',
        operator: 'Patel Travels',
        origin: 'Ahmedabad, Gujarat',
        destination: 'Surat, Gujarat',
        departureTime: '08:00',
        arrivalTime: '12:30',
        duration: '4h 30m',
        price: 380,
        availableSeats: 28,
        totalSeats: 42,
        amenities: ['AC', 'Charging Port'],
        busType: 'Standard'
    },

    // Jaipur Routes
    {
        id: 'BUS021',
        operator: 'Rajasthan Roadways',
        origin: 'Jaipur, Rajasthan',
        destination: 'Delhi, Delhi',
        departureTime: '15:30',
        arrivalTime: '21:00',
        duration: '5h 30m',
        price: 620,
        availableSeats: 25,
        totalSeats: 40,
        amenities: ['AC', 'Charging Port'],
        busType: 'Standard'
    },
    {
        id: 'BUS022',
        operator: 'Pink City Express',
        origin: 'Jaipur, Rajasthan',
        destination: 'Jodhpur, Rajasthan',
        departureTime: '07:00',
        arrivalTime: '12:30',
        duration: '5h 30m',
        price: 580,
        availableSeats: 22,
        totalSeats: 38,
        amenities: ['AC', 'Charging Port', 'Water Bottle'],
        busType: 'Standard'
    },

    // Additional Routes
    {
        id: 'BUS023',
        operator: 'Konduskar Travels',
        origin: 'Nagpur, Maharashtra',
        destination: 'Mumbai, Maharashtra',
        departureTime: '19:30',
        arrivalTime: '08:00',
        duration: '12h 30m',
        price: 1050,
        availableSeats: 16,
        totalSeats: 30,
        amenities: ['AC', 'Charging Port', 'Sleeper Berth', 'Meals'],
        busType: 'Deluxe'
    },
    {
        id: 'BUS024',
        operator: 'MP Travels',
        origin: 'Indore, Madhya Pradesh',
        destination: 'Mumbai, Maharashtra',
        departureTime: '18:00',
        arrivalTime: '08:30',
        duration: '14h 30m',
        price: 1150,
        availableSeats: 14,
        totalSeats: 28,
        amenities: ['WiFi', 'AC', 'Charging Port', 'Sleeper Berth', 'Meals'],
        busType: 'Luxury'
    },
    {
        id: 'BUS025',
        operator: 'Bihar Travels',
        origin: 'Patna, Bihar',
        destination: 'Delhi, Delhi',
        departureTime: '17:00',
        arrivalTime: '08:30',
        duration: '15h 30m',
        price: 1200,
        availableSeats: 12,
        totalSeats: 26,
        amenities: ['AC', 'Charging Port', 'Sleeper Berth', 'Meals'],
        busType: 'Deluxe'
    }
];