# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Planned
- REST API implementation
- Email notification system
- Booking modification feature
- Admin dashboard
- Real payment gateway integration

---

## [1.0.0] - 2025-10-06

### Added
- ✨ Initial release of AirTicketGo
- 🔐 Google OAuth authentication via Firebase
- 🗄️ Complete database schema with Supabase
- 📝 Multi-step booking wizard (5 steps)
- 👥 Comprehensive passenger details collection (30+ fields per passenger)
- 🪑 Interactive seat selection with visual seat map
- 💳 Simulated payment processing with validation
- 🎫 PNR generation and booking confirmation
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🎨 Modern UI with smooth animations
- ⚡ Real-time form validation
- 🔔 Toast notification system
- 📊 User booking history
- 🏗️ Spring Boot backend structure
- 📚 Complete documentation (README, CONTRIBUTING, SETUP)

### Features Detail

#### Authentication
- Google OAuth 2.0 integration
- Persistent user sessions
- Secure logout functionality
- User profile management
- Auto-sync with Supabase database

#### Flight Booking
- Flight search by origin, destination, and date
- Flight details display (duration, stops, price)
- Multi-passenger booking support
- Passenger information:
  - Personal details (title, name, DOB, gender, nationality)
  - Contact information (email, phone, emergency contact)
  - Travel documents (passport number, issue/expiry dates, visa)
  - Preferences (meal, seat, special requirements)
  - Frequent flyer information
  - Disability assistance options
  - Medical conditions

#### Seat Selection
- Visual seat map with real-time availability
- Multiple seat types (Economy, Premium, Business)
- Seat preferences (window, aisle, middle)
- Multi-passenger seat assignment

#### Add-ons & Extras
- Baggage options (cabin, check-in with weight selection)
- Meal preferences
- Travel insurance
- Priority boarding

#### Payment & Confirmation
- Simulated payment gateway
- Card validation
- Booking summary with total calculation
- PNR generation (format: PNR{timestamp})
- E-ticket display
- Booking confirmation screen

#### UI/UX
- Sticky header and progress bar in booking wizard
- Smooth CSS animations (fadeIn, slideUp, scaleIn)
- Hover effects on interactive elements
- Focus transformations on form inputs
- Loading indicators
- Error handling with user-friendly messages
- Retry/back options on payment errors
- Mobile-responsive layout
- Scrollable content areas for long forms

#### Error Handling
- Comprehensive validation at each step
- User authentication checks before booking
- Database connection verification
- Result validation after operations
- Detailed error messages
- Recovery options (retry, go back)
- Console logging for debugging

### Backend Structure
- Spring Boot 3.x application
- Models for User, Booking, Passenger, Seat, Flight, BookingAddon
- Configuration for Firebase and Supabase
- Service layer structure (AuthService, BookingService, FlightService)
- REST API controllers (AuthController, BookingController, FlightController, UserController)
- Utility classes (ResponseUtil)
- Maven build configuration

### Database Schema
- `users` table with Firebase UID integration
- `bookings` table with PNR and payment status
- `passengers` table with 30+ fields
- `seats` table for seat assignments
- `booking_addons` table for extras
- Foreign key relationships
- Timestamp tracking (created_at, updated_at)

### Documentation
- Comprehensive README with installation guide
- CONTRIBUTING.md with development guidelines
- SETUP.md with detailed configuration steps
- LICENSE (MIT)
- Code comments throughout

### Security
- `.gitignore` for sensitive files
- Environment variables for credentials
- Firebase Auth for secure authentication
- Supabase Row Level Security ready
- No hardcoded credentials in codebase

---

## Version History Summary

| Version | Date | Description |
|---------|------|-------------|
| 1.0.0 | 2025-10-06 | Initial release with booking wizard and Firebase/Supabase integration |

---

## Migration Notes

### From No Version to 1.0.0
- This is the first stable release
- Database schema must be initialized
- Firebase and Supabase configuration required
- See SETUP.md for complete setup instructions

---

## Known Issues

### Current Limitations
- Backend API endpoints are structure-only (not fully implemented)
- Payment is simulated (no real gateway)
- Email notifications not yet available
- Booking modification not implemented
- No admin dashboard

### Workarounds
- For testing bookings: Use simulated payment with any card details
- For viewing bookings: Check "My Bookings" section after login

---

## Contributors

- Initial development and architecture
- Database schema design
- Frontend booking wizard implementation
- Firebase and Supabase integration
- Documentation and setup guides

---

## Links

- [GitHub Repository](https://github.com/YOUR_USERNAME/AirTicketGo)
- [Issue Tracker](https://github.com/YOUR_USERNAME/AirTicketGo/issues)
- [Discussions](https://github.com/YOUR_USERNAME/AirTicketGo/discussions)

---

**Note:** For detailed changes in future versions, see individual release notes.
