# SKTravel - India's Bus Booking Platform 🚌

A comprehensive bus reservation system built with Next.js, designed specifically for the Indian market. SKTravel allows users to search, compare, and book bus tickets across major Indian cities with ease.

## 🌟 Features

- **Smart Search**: Find buses by origin, destination, and travel date
- **Comprehensive Routes**: 25+ major Indian cities with 25+ bus operators
- **Multiple Bus Types**: Standard, Deluxe, and Luxury options
- **Seat Selection**: Choose your preferred seats
- **Booking Management**: View and manage your bookings
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Indian Currency**: All pricing in Indian Rupees (₹)
- **Real Operators**: Features actual Indian bus operators like VRL, SRS, Kallada, etc.

## 🚀 Tech Stack

- **Framework**: Next.js 15.4.6
- **Language**: TypeScript
- **Styling**: Bootstrap 5.3.7 + Tailwind CSS 4
- **UI**: React 19.1.0
- **Development**: Turbopack for fast development

## 📱 Screenshots

### Homepage
![Homepage](public/Screenshot%20(158).png)

### Trip Planning
![Trip Planning](public/Screenshot%20(159).png)

### Bus Search Results
![Search Results](public/Screenshot%20(160).png)

### Booking Process
![Booking Process](public/Screenshot%20(161).png)

### Passenger Details
![Passenger Details](public/Screenshot%20(162).png)

### Booking Confirmation
![Booking Confirmation](public/Screenshot%20(163).png)

### My Bookings
![My Bookings](public/Screenshot%20(164).png)

### Mobile Responsive
![Mobile View](public/Screenshot%20(165).png)

### Additional Features
![Additional Features](public/Screenshot%20(166).png)

## 🗺️ Covered Routes

### Major Cities Included:
- **Maharashtra**: Mumbai, Pune, Nagpur, Nashik, Thane
- **Delhi**: Delhi NCR, Ghaziabad, Faridabad
- **Karnataka**: Bangalore, Mysore
- **Tamil Nadu**: Chennai, Coimbatore
- **Telangana**: Hyderabad
- **West Bengal**: Kolkata
- **Gujarat**: Ahmedabad, Surat, Vadodara, Rajkot
- **Rajasthan**: Jaipur, Jodhpur
- **Uttar Pradesh**: Lucknow, Kanpur, Agra, Varanasi, Meerut
- **Madhya Pradesh**: Indore, Bhopal
- **Punjab**: Ludhiana, Chandigarh
- **Bihar**: Patna
- **Andhra Pradesh**: Visakhapatnam
- **Odisha**: Bhubaneswar
- **Goa**: Panaji

### Popular Routes:
- Mumbai ↔ Pune (3-4 hours, ₹450+)
- Delhi ↔ Jaipur (5-6 hours, ₹620+)
- Bangalore ↔ Chennai (7-8 hours, ₹820+)
- Hyderabad ↔ Bangalore (8-9 hours, ₹900+)
- Mumbai ↔ Bangalore (16+ hours, ₹1200+)

## 🚌 Bus Categories

### Standard AC (₹400-800)
- Air Conditioning
- Charging Points
- Water Bottle
- Comfortable Seats

### Deluxe Sleeper (₹800-1200)
- All Standard Features
- Sleeper Berths
- Meals Included
- Extra Legroom

### Luxury Volvo (₹1200+)
- All Deluxe Features
- Premium Seats
- WiFi & Entertainment
- Blanket & Pillow

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/iamvivek1/sk_travel_app.git
   cd sk_travel_app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
sktravel/
├── src/
│   ├── app/
│   │   ├── booking/
│   │   │   ├── confirmation/
│   │   │   └── page.tsx
│   │   ├── plan/
│   │   │   └── page.tsx
│   │   ├── profile/
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   └── Navbar.tsx
│   └── data/
│       ├── buses.ts
│       └── locations.ts
├── public/
│   └── screenshots/
└── README.md
```

## 🎯 Key Features Implemented

### 1. Trip Planning (`/plan`)
- Search buses by route and date
- Filter by passenger count
- Real-time availability display
- Comprehensive bus information

### 2. Booking System (`/booking`)
- Detailed passenger information form
- Seat selection functionality
- Booking summary and pricing
- Secure booking confirmation

### 3. Booking Management (`/profile`)
- View booking history
- Track booking status
- Print/download tickets
- Cancel bookings

### 4. Responsive Design
- Mobile-first approach
- Bootstrap responsive grid
- Touch-friendly interface
- Cross-device compatibility

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm start
```

### Deploy on Vercel
The easiest way to deploy is using [Vercel Platform](https://vercel.com/new):

1. Push your code to GitHub
2. Import your repository in Vercel
3. Deploy with zero configuration

### Deploy on Other Platforms
- **Netlify**: Connect GitHub repository
- **Railway**: Deploy with `railway up`
- **Heroku**: Use Node.js buildpack

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Future Enhancements

- [ ] Payment gateway integration
- [ ] Real-time bus tracking
- [ ] User authentication system
- [ ] Email/SMS notifications
- [ ] Reviews and ratings
- [ ] Multi-language support
- [ ] Mobile app development
- [ ] API integration with real bus operators

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Vivek**
- GitHub: [@iamvivek1](https://github.com/iamvivek1)
- Project: [SK Travel App](https://github.com/iamvivek1/sk_travel_app)

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Bootstrap team for the UI components
- Indian bus operators for inspiration
- React community for continuous support

---

**Made with ❤️ for Indian travelers**
