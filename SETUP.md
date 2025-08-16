# SKTravel Setup Guide

Quick setup guide to get SKTravel running on your local machine.

## 📋 Prerequisites

- **Node.js** 18.0 or higher
- **npm** or **yarn** package manager
- **Git** for version control

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/iamvivek1/sk_travel_app.git
cd sk_travel_app
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Run Development Server
```bash
npm run dev
# or
yarn dev
```

### 4. Open in Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Available Scripts

```bash
# Development server with Turbopack
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## 📁 Project Structure Overview

```
sktravel/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── booking/         # Booking flow pages
│   │   ├── plan/           # Trip planning page
│   │   ├── profile/        # User bookings page
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Homepage
│   ├── components/         # Reusable components
│   │   └── Navbar.tsx      # Navigation component
│   └── data/              # Static data
│       ├── buses.ts        # Bus data and interfaces
│       └── locations.ts    # Indian cities list
├── public/                # Static assets
│   └── Screenshot (*.png) # App screenshots
├── README.md              # Project documentation
├── CONTRIBUTING.md        # Contribution guidelines
├── DEPLOYMENT.md          # Deployment guide
└── package.json          # Dependencies and scripts
```

## 🛠️ Technology Stack

- **Framework**: Next.js 15.4.6 with App Router
- **Language**: TypeScript
- **Styling**: Bootstrap 5.3.7 + Tailwind CSS 4
- **UI Library**: React 19.1.0
- **Development**: Turbopack for fast builds

## 🚌 Features Included

### Core Functionality
- ✅ Bus search by route and date
- ✅ 25+ Indian cities coverage
- ✅ 25+ realistic bus routes
- ✅ Multiple bus operators
- ✅ Seat selection system
- ✅ Booking management
- ✅ Responsive design

### Bus Categories
- **Standard AC** (₹400-800): Basic comfort
- **Deluxe Sleeper** (₹800-1200): Overnight travel
- **Luxury Volvo** (₹1200+): Premium experience

### Major Routes
- Mumbai ↔ Pune, Bangalore, Nashik
- Delhi ↔ Jaipur, Lucknow, Agra, Chandigarh
- Bangalore ↔ Chennai, Hyderabad, Mysore
- Plus 15+ additional routes

## 🎨 Customization

### Adding New Routes
Edit `src/data/buses.ts`:
```typescript
{
  id: 'BUS026',
  operator: 'Your Operator',
  origin: 'Origin City, State',
  destination: 'Destination City, State',
  departureTime: '08:00',
  arrivalTime: '14:00',
  duration: '6h 00m',
  price: 650,
  availableSeats: 25,
  totalSeats: 40,
  amenities: ['AC', 'WiFi', 'Charging Port'],
  busType: 'Standard'
}
```

### Adding New Cities
Edit `src/data/locations.ts`:
```typescript
export const locations = [
  // ... existing cities
  'New City, State',
];
```

### Styling Changes
- Bootstrap classes in components
- Custom CSS in `src/app/globals.css`
- Tailwind utilities for quick styling

## 🔧 Development Tips

### Hot Reload
- Changes auto-refresh in development
- TypeScript errors show in terminal
- Component changes reflect immediately

### Debugging
- Use React Developer Tools
- Check browser console for errors
- TypeScript provides compile-time checks

### Performance
- Next.js optimizes automatically
- Images are optimized by default
- Code splitting happens automatically

## 📱 Testing

### Manual Testing Checklist
- [ ] Homepage loads correctly
- [ ] Search functionality works
- [ ] Booking flow completes
- [ ] Responsive on mobile
- [ ] All routes have buses
- [ ] Pricing displays correctly

### Browser Compatibility
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 🚨 Common Issues

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000
# or use different port
npm run dev -- -p 3001
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
```bash
# Check TypeScript configuration
npx tsc --noEmit
```

## 📞 Getting Help

1. **Documentation**: Check README.md and other guides
2. **Issues**: Create GitHub issue for bugs
3. **Discussions**: Use GitHub Discussions for questions
4. **Contributing**: See CONTRIBUTING.md for guidelines

## 🎉 Next Steps

After setup:
1. Explore the codebase
2. Try the booking flow
3. Check responsive design
4. Read contribution guidelines
5. Start building features!

---

**Happy Coding! 🚀**