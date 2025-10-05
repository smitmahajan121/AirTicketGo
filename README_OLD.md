# ✈️ AirTicketGo - Airline Booking System

> A complete airline ticket booking platform with realistic booking flow, passenger management, and Supabase integration.

[![Status](https://img.shields.io/badge/status-in_development-yellow)](https://github.com)
[![Frontend](https://img.shields.io/badge/frontend-vanilla_js-brightgreen)](https://github.com)
[![Backend](https://img.shields.io/badge/backend-spring_boot-green)](https://github.com)
[![Database](https://img.shields.io/badge/database-supabase-blue)](https://supabase.com)

---

## 🎯 Project Overview

AirTicketGo is a comprehensive airline booking system that simulates real-world ticket booking with:
- **Google OAuth Authentication** (Firebase)
- **Complete Passenger Details** collection
- **Seat Selection** with visual seat map
- **Add-ons** (baggage, meals, insurance)
- **PNR Generation** for booking confirmation
- **E-Tickets** with all passenger information

### Current Status: **Foundation Complete** (40% Done)

✅ Database schema designed and ready  
✅ Backend models created  
✅ Configuration files prepared  
⏳ Backend services (in progress)  
⏳ REST API controllers (pending)  
⏳ Frontend booking wizard (pending)  

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │  HTML5   │  │   CSS3   │  │ Vanilla  │  │ Firebase │  │
│  │          │  │          │  │    JS    │  │   Auth   │  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │           Supabase JS Client                        │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                             │
                    REST API │ (HTTP)
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                         Backend                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │  Spring  │  │  Maven   │  │  HTTP    │  │  Lombok  │  │
│  │   Boot   │  │          │  │  Client  │  │          │  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │           Supabase Client Service                   │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                             │
                    REST API │ (HTTPS)
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                      Supabase PostgreSQL                    │
│  ┌─────────┐ ┌──────────┐ ┌──────────┐ ┌────────────────┐ │
│  │  users  │ │ flights  │ │ bookings │ │   passengers   │ │
│  └─────────┘ └──────────┘ └──────────┘ └────────────────┘ │
│  ┌─────────────────────┐ ┌────────────────────────────────┐ │
│  │  bookings_addons    │ │          seats                 │ │
│  └─────────────────────┘ └────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js or Python (for local web server)
- Java 17+ and Maven (for backend)
- Supabase account
- Firebase project (already configured)

### 1. Execute Database Schema

```bash
# Go to Supabase Dashboard
1. Open https://supabase.com/dashboard
2. Navigate to SQL Editor
3. Execute: database/schema.sql
4. Execute: database/seed-flights.sql
5. Verify: SELECT COUNT(*) FROM flights; (should return 44)
```

### 2. Run Setup Script

```powershell
cd d:\AirTicketGo
.\setup.ps1
```

The script will:
- Prompt for Supabase credentials
- Create environment files
- Update configuration
- Prepare the project for running

### 3. Start Frontend

```powershell
cd airline-booking-system\frontend
.\start-server.ps1
```

Visit: http://localhost:5500

### 4. Start Backend (Optional - after services are implemented)

```powershell
cd airline-booking-system\backend
mvn clean install
mvn spring-boot:run
```

Backend will run on: http://localhost:8080

---

## 📁 Project Structure

```
AirTicketGo/
├── airline-booking-system/
│   ├── frontend/                    # Frontend application
│   │   ├── index.html               # Main HTML file
│   │   ├── js/
│   │   │   ├── app.js               # Main app logic
│   │   │   ├── auth.js              # Authentication
│   │   │   ├── booking.js           # Booking management
│   │   │   ├── firebase-config.js   # Firebase setup
│   │   │   └── supabase-config.js   # Supabase setup
│   │   ├── css/
│   │   │   └── styles.css           # Styling
│   │   └── assets/
│   │       └── data/
│   │           └── indian-airports.json
│   │
│   └── backend/                     # Spring Boot backend
│       ├── pom.xml                  # Maven configuration
│       ├── src/main/
│       │   ├── java/com/airline/
│       │   │   ├── Application.java
│       │   │   ├── config/
│       │   │   │   ├── FirebaseConfig.java
│       │   │   │   └── SupabaseConfig.java
│       │   │   ├── models/
│       │   │   │   ├── User.java
│       │   │   │   ├── Flight.java
│       │   │   │   ├── Booking.java
│       │   │   │   ├── Passenger.java
│       │   │   │   ├── BookingAddon.java
│       │   │   │   └── Seat.java
│       │   │   ├── services/
│       │   │   │   └── SupabaseClientService.java
│       │   │   └── controllers/
│       │   │       └── (to be implemented)
│       │   └── resources/
│       │       └── application.properties
│       └── .env                     # Environment variables
│
├── database/
│   ├── schema.sql                   # Database schema (405 lines)
│   ├── seed-flights.sql             # Seed data (40+ flights)
│   ├── README.md                    # Database documentation
│   ├── SETUP_GUIDE.md               # Setup instructions
│   └── EXECUTE_NOW.md               # Quick execution guide
│
├── setup.ps1                        # Setup wizard
├── IMPLEMENTATION_GUIDE.md          # Complete implementation guide
├── MIGRATION_SESSION_SUMMARY.md     # Session summary
└── README.md                        # This file
```

---

## 📊 Database Schema

### Tables Overview

| Table | Description | Key Columns |
|-------|-------------|-------------|
| **users** | User profiles linked to Firebase | firebase_uid, email, full_name, phone |
| **flights** | Master flight schedule | flight_number, origin, destination, base_fare |
| **bookings** | Main booking records | pnr, user_id, flight_id, total_amount, status |
| **passengers** | Individual passenger details | booking_id, first_name, date_of_birth, seat_number |
| **bookings_addons** | Additional services | booking_id, addon_type (baggage/meal/insurance), price |
| **seats** | Seat inventory per flight/date | flight_id, travel_date, seat_number, is_available |

### Relationships

```
users (1) ──────< (N) bookings
bookings (1) ───< (N) passengers
bookings (1) ───< (N) bookings_addons
flights (1) ────< (N) bookings
flights (1) ────< (N) seats
```

### Sample Flights (44 Total)

- **Air India**: 8 flights (DEL-BOM, DEL-BLR, DEL-CCU, HYD-BOM)
- **IndiGo**: 8 flights (DEL-MAA, BOM-BLR, CCU-HYD, GOI-PNQ)
- **SpiceJet**: 8 flights (BLR-CCU, BLR-MAA, DEL-AMD, BOM-COK)
- **Vistara**: 6 flights (DEL-HYD, BOM-MAA, BLR-PNQ)
- **Go First**: 4 flights (DEL-GOI, BOM-AMD)
- **Akasa Air**: 6 flights (BLR-DEL, BOM-CCU, MAA-HYD)

---

## 🔐 Environment Variables

### Frontend (.env)
```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGc...
VITE_BACKEND_API_URL=http://localhost:8080/api
```

### Backend (.env)
```env
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
SUPABASE_ANON_KEY=eyJhbGc...
FIREBASE_PROJECT_ID=airticketgo-27643
CORS_ALLOWED_ORIGINS=http://localhost:5500,http://127.0.0.1:5500
```

---

## 🎯 Features

### ✅ Implemented
- [x] Firebase Google OAuth login
- [x] User profile management
- [x] Flight search (mock data)
- [x] Basic booking flow
- [x] Database schema with 6 tables
- [x] Backend models (6 models)
- [x] Supabase configuration
- [x] Environment setup

### 🚧 In Progress
- [ ] Backend services (UserService, FlightService, BookingService)
- [ ] REST API controllers
- [ ] Supabase integration

### 📅 Planned
- [ ] Multi-step booking wizard (7 steps)
- [ ] Passenger details form
- [ ] Seat selection UI
- [ ] Add-ons selection (baggage, meals, insurance)
- [ ] Booking confirmation with PNR
- [ ] E-ticket generation
- [ ] Email notifications
- [ ] Booking history

---

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with responsive design
- **Vanilla JavaScript** - No frameworks
- **Firebase Auth 9.22.0** - Google OAuth
- **Supabase JS Client 2.x** - Database access

### Backend
- **Java 17** - Programming language
- **Spring Boot 3.2.0** - Framework
- **Maven** - Build tool
- **Apache HTTP Client 5.3** - Supabase API calls
- **Jackson** - JSON processing
- **Lombok** - Boilerplate reduction
- **Firebase Admin SDK 9.2.0** - Token verification

### Database
- **Supabase PostgreSQL** - Cloud database
- **Row Level Security (RLS)** - Data protection
- **UUID** - Primary keys
- **Triggers** - Automatic timestamps

---

## 📖 Documentation

| Document | Description |
|----------|-------------|
| [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md) | Complete implementation roadmap |
| [MIGRATION_SESSION_SUMMARY.md](MIGRATION_SESSION_SUMMARY.md) | Session summary and progress |
| [PROJECT_ANALYSIS.md](PROJECT_ANALYSIS.md) | Comprehensive project analysis |
| [MIGRATION_SUMMARY.md](MIGRATION_SUMMARY.md) | Migration strategy |
| [MISSING_DATA_ANALYSIS.md](MISSING_DATA_ANALYSIS.md) | Data gaps identified |
| [QUICK_START.md](QUICK_START.md) | Getting started guide |
| [database/README.md](database/README.md) | Database documentation |
| [database/SETUP_GUIDE.md](database/SETUP_GUIDE.md) | Database setup instructions |

---

## 🤝 Contributing

This is a learning project. Contributions are welcome!

### Development Workflow

1. **Pick a task** from IMPLEMENTATION_GUIDE.md
2. **Create a branch**: `git checkout -b feature/your-feature`
3. **Make changes** and test locally
4. **Commit**: `git commit -m "Add feature"`
5. **Push**: `git push origin feature/your-feature`

---

## 📝 License

This project is for educational purposes.

---

## 🙏 Acknowledgments

- **Firebase** - Authentication
- **Supabase** - Database and backend
- **Spring Boot** - Backend framework
- **Lombok** - Code simplification

---

## 📞 Support

For questions or issues:
1. Check the [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md)
2. Review [database/SETUP_GUIDE.md](database/SETUP_GUIDE.md)
3. Read the documentation files

---

## 🗺️ Roadmap

### Phase 1-6 (Complete) ✅
- [x] Project analysis
- [x] Database design
- [x] Configuration setup
- [x] Backend models

### Phase 7-8 (Next) 🚧
- [ ] Backend services
- [ ] REST API controllers

### Phase 9-11 (Future) 📅
- [ ] Frontend booking wizard
- [ ] Authentication integration
- [ ] Booking features

### Phase 12-14 (Final) 🎯
- [ ] E-ticket generation
- [ ] Testing
- [ ] Deployment

---

**Status**: Foundation Complete (40%)  
**Last Updated**: October 5, 2025  
**Version**: 1.0.0-dev

---

Made with ❤️ by the AirTicketGo Team
