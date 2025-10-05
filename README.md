# ✈️ AirTicketGo - Modern Airline Booking System

<div align="center">

![AirTicketGo Banner](https://img.shields.io/badge/AirTicketGo-Flight_Booking_Platform-blue?style=for-the-badge)

**A full-stack airline ticket booking system with real-world features, modern UI, and comprehensive passenger management.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Frontend](https://img.shields.io/badge/Frontend-Vanilla_JS-F7DF1E?logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Backend](https://img.shields.io/badge/Backend-Spring_Boot-6DB33F?logo=spring)](https://spring.io/projects/spring-boot)
[![Database](https://img.shields.io/badge/Database-Supabase-3ECF8E?logo=supabase)](https://supabase.com)
[![Auth](https://img.shields.io/badge/Auth-Firebase-FFCA28?logo=firebase)](https://firebase.google.com)

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [Tech Stack](#-tech-stack) • [Contributing](#-contributing)

</div>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Demo](#-demo)
- [Tech Stack](#-tech-stack)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [API Documentation](#-api-documentation)
- [Database Schema](#-database-schema)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 🎯 Overview

**AirTicketGo** is a comprehensive airline booking platform that simulates a real-world flight booking experience. Built with modern web technologies, it features Google OAuth authentication, detailed passenger information collection, interactive seat selection, and complete booking management.

### Why AirTicketGo?

- 🎨 **Modern UI/UX**: Clean, responsive design with smooth animations
- 🔐 **Secure Authentication**: Google OAuth via Firebase
- 📊 **Complete Data Management**: 30+ passenger fields per booking
- 💳 **Simulated Payment**: Full payment flow with error handling
- 🎫 **E-Ticket Generation**: PNR-based booking confirmations
- 🪑 **Interactive Seat Selection**: Visual seat map with real-time updates
- 📱 **Mobile Responsive**: Works seamlessly on all devices

---

## ✨ Features

### 🔐 **Authentication & User Management**
- Google OAuth 2.0 integration via Firebase
- Persistent user sessions
- User profile management
- Secure logout functionality

### 🔍 **Flight Search & Selection**
- Search flights by origin, destination, and date
- Real-time flight availability
- Price comparison
- Flight details with duration and stops

### 👥 **Passenger Management**
- Multi-passenger booking support
- Comprehensive passenger details:
  - Personal information (name, DOB, gender, nationality)
  - Contact details (email, phone, emergency contact)
  - Travel documents (passport, visa)
  - Special requirements (meal preferences, medical needs)
  - Frequent flyer information

### 🪑 **Seat Selection**
- Interactive visual seat map
- Real-time seat availability
- Multiple seat types (Economy, Premium, Business)
- Seat preferences (window, aisle, middle)

### 🎒 **Add-ons & Extras**
- Baggage options (cabin, check-in)
- Meal preferences
- Travel insurance
- Priority boarding

### 💳 **Payment Processing**
- Simulated payment gateway
- Secure card information handling
- Payment validation
- Booking confirmation

### 🎫 **Booking Management**
- PNR generation
- Booking history
- E-ticket viewing
- Booking cancellation
- Booking modification

### 🎨 **UI/UX Features**
- Responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Loading indicators
- Toast notifications
- Error handling with user-friendly messages
- Sticky progress bar during booking
- Hover effects and visual feedback

---

## 🖼️ Demo

### 🏠 Home Page
*Flight search interface with date pickers and destination selection*

### 🔐 Authentication
*Google OAuth login with Firebase*

### ✈️ Flight Selection
*Browse available flights with pricing and details*

### 👤 Passenger Details
*Comprehensive multi-passenger information form*

### 🪑 Seat Selection
*Interactive seat map with real-time availability*

### 💳 Payment
*Secure payment processing with validation*

### ✅ Confirmation
*Booking confirmation with PNR and e-ticket*

> **Note:** Add screenshots to `docs/screenshots/` folder and update links here

---

## 🛠️ Tech Stack

### **Frontend**
| Technology | Purpose |
|-----------|---------|
| **HTML5** | Structure and semantic markup |
| **CSS3** | Styling, animations, responsive design |
| **Vanilla JavaScript** | Client-side logic and interactivity |
| **Firebase Auth** | Google OAuth authentication |
| **Supabase JS Client** | Database operations and real-time updates |

### **Backend**
| Technology | Purpose |
|-----------|---------|
| **Java 17** | Programming language |
| **Spring Boot 3.x** | Application framework |
| **Spring Web** | REST API development |
| **Maven** | Dependency management and build tool |

### **Database & Services**
| Technology | Purpose |
|-----------|---------|
| **Supabase (PostgreSQL)** | Primary database for bookings, users, passengers |
| **Firebase** | Authentication provider (Google OAuth) |

### **Development Tools**
- Git & GitHub for version control
- VS Code / IntelliJ IDEA
- Postman for API testing
- Browser DevTools

---

## 📥 Installation

### Prerequisites

Before you begin, ensure you have the following installed:

- **Java 17+** ([Download](https://adoptium.net/))
- **Maven 3.8+** ([Download](https://maven.apache.org/download.cgi))
- **Node.js 16+** (for local server, optional) ([Download](https://nodejs.org/))
- **Git** ([Download](https://git-scm.com/downloads))
- **Firebase Account** ([Sign up](https://firebase.google.com/))
- **Supabase Account** ([Sign up](https://supabase.com/))

### 🚀 Quick Start

#### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/AirTicketGo.git
cd AirTicketGo
```

#### 2. Set Up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project (or use existing)
3. Enable **Google Authentication**:
   - Go to Authentication → Sign-in method
   - Enable Google provider
4. Get your Firebase config:
   - Go to Project Settings → General → Your apps
   - Copy the Firebase configuration object

#### 3. Set Up Supabase

1. Go to [Supabase Dashboard](https://app.supabase.com/)
2. Create a new project
3. Go to **Project Settings → API**
4. Copy your:
   - Project URL
   - Anon/Public API Key
5. Run the database schema:
   - Go to SQL Editor
   - Copy and paste schema from `airline-booking-system/backend/src/main/resources/schema.sql`
   - Run the script

#### 4. Configure Environment Variables

##### Frontend Configuration

Create `airline-booking-system/frontend/js/firebase-config.js`:

```javascript
// Firebase Configuration
const firebaseConfig = {
    apiKey: "YOUR_FIREBASE_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
window.auth = auth;

console.log('[DONE] Firebase Auth initialized');
```

Create `airline-booking-system/frontend/js/supabase-config.js`:

```javascript
// Supabase Configuration
const SUPABASE_URL = 'https://YOUR_PROJECT.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

// Initialize Supabase
function initializeSupabase() {
    const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    console.log('[DONE] Supabase initialized successfully');
    return supabase;
}

// ... rest of configuration
```

> **Security Note:** Never commit these files to Git. They're already in `.gitignore`.

##### Backend Configuration

Create `airline-booking-system/backend/src/main/resources/application.properties`:

```properties
# Server Configuration
server.port=8080

# Supabase Configuration
supabase.url=https://YOUR_PROJECT.supabase.co
supabase.key=YOUR_SUPABASE_ANON_KEY

# Firebase Configuration (if using Admin SDK)
firebase.config.path=classpath:serviceAccountKey.json
```

#### 5. Run the Application

##### Frontend

**Option A: Using Live Server (Recommended)**
1. Install Live Server extension in VS Code
2. Right-click on `airline-booking-system/frontend/index.html`
3. Select "Open with Live Server"

**Option B: Using Python**
```bash
cd airline-booking-system/frontend
python -m http.server 8000
# Open http://localhost:8000
```

**Option C: Using PowerShell script**
```powershell
cd airline-booking-system/frontend
.\start-server.ps1
```

##### Backend

```bash
cd airline-booking-system/backend
mvn clean install
mvn spring-boot:run
```

The backend API will be available at `http://localhost:8080`

#### 6. Access the Application

Open your browser and navigate to:
- **Frontend:** `http://localhost:8000` (or your Live Server URL)
- **Backend API:** `http://localhost:8080/api`

---

## ⚙️ Configuration

### Firebase Setup (Detailed)

1. **Create Firebase Project:**
   - Visit [Firebase Console](https://console.firebase.google.com/)
   - Click "Add project"
   - Follow the setup wizard

2. **Enable Google Authentication:**
   ```
   Authentication → Sign-in method → Google → Enable
   ```

3. **Add Web App:**
   ```
   Project Settings → General → Your apps → Web (</>) 
   ```

4. **Configure Authorized Domains:**
   ```
   Authentication → Settings → Authorized domains
   Add: localhost, your-domain.com
   ```

### Supabase Setup (Detailed)

1. **Create Project:**
   - Visit [Supabase Dashboard](https://app.supabase.com/)
   - Click "New project"
   - Choose organization and region

2. **Run Database Schema:**
   - Go to SQL Editor
   - Run the schema from backend resources
   - Verify tables are created

3. **Configure Row Level Security (RLS):**
   ```sql
   -- Enable RLS on tables
   ALTER TABLE users ENABLE ROW LEVEL SECURITY;
   ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
   ALTER TABLE passengers ENABLE ROW LEVEL SECURITY;
   
   -- Create policies as needed
   ```

4. **Get API Keys:**
   ```
   Project Settings → API
   Copy URL and anon key
   ```

### Environment Variables Reference

See `SETUP.md` for complete environment variable documentation.

---

## 📖 Usage

### For Users

1. **Login:**
   - Click "Login with Google"
   - Authorize with your Google account

2. **Search Flights:**
   - Enter origin and destination
   - Select travel date
   - Click "Search Flights"

3. **Select Flight:**
   - Browse available flights
   - Click "Select" on your preferred flight

4. **Enter Passenger Details:**
   - Fill in all passenger information
   - Add multiple passengers if needed
   - Click "Continue"

5. **Select Seats:**
   - Choose seats for all passengers
   - View seat map and availability
   - Click "Continue"

6. **Add Extras (Optional):**
   - Select baggage options
   - Choose meal preferences
   - Add travel insurance
   - Click "Continue"

7. **Enter Contact Details:**
   - Provide contact information
   - Add emergency contact
   - Click "Continue"

8. **Make Payment:**
   - Enter payment details (simulated)
   - Review booking summary
   - Click "Complete Payment"

9. **Get Confirmation:**
   - Receive PNR number
   - View e-ticket
   - Check "My Bookings"

### For Developers

See `CONTRIBUTING.md` for development guidelines.

---

## 📁 Project Structure

```
AirTicketGo/
├── .gitignore                          # Git ignore rules
├── README.md                           # This file
├── LICENSE                             # MIT License
├── CONTRIBUTING.md                     # Contribution guidelines
├── SETUP.md                            # Detailed setup guide
├── CHANGELOG.md                        # Version history
│
├── airline-booking-system/
│   ├── frontend/                       # Frontend application
│   │   ├── index.html                  # Main HTML file
│   │   ├── assets/
│   │   │   └── data/
│   │   │       └── indian-airports.json
│   │   ├── css/
│   │   │   ├── styles.css              # Main styles
│   │   │   └── responsive.css          # Responsive styles
│   │   ├── js/
│   │   │   ├── app.js                  # Main app logic
│   │   │   ├── auth.js                 # Authentication
│   │   │   ├── booking.js              # Booking logic
│   │   │   ├── booking-wizard.js       # Multi-step booking wizard
│   │   │   ├── chatbot.js              # AI chatbot
│   │   │   ├── firebase-config.js      # Firebase setup (not in repo)
│   │   │   └── supabase-config.js      # Supabase setup (not in repo)
│   │   ├── start-server.ps1            # PowerShell server script
│   │   └── start-server.bat            # Batch server script
│   │
│   ├── backend/                        # Spring Boot backend
│   │   ├── pom.xml                     # Maven configuration
│   │   └── src/
│   │       └── main/
│   │           ├── java/com/airline/
│   │           │   ├── Application.java
│   │           │   ├── config/         # Configuration classes
│   │           │   ├── controllers/    # REST API endpoints
│   │           │   ├── models/         # Entity models
│   │           │   ├── services/       # Business logic
│   │           │   └── utils/          # Utility classes
│   │           └── resources/
│   │               ├── application.properties  # App config (not in repo)
│   │               └── schema.sql      # Database schema
│   │
│   └── scripts/                        # Utility scripts
│       ├── run-backend.ps1
│       └── setup-maven-java.ps1
│
├── docs/                               # Documentation
│   ├── API.md                          # API documentation
│   ├── DATABASE.md                     # Database schema docs
│   ├── DEPLOYMENT.md                   # Deployment guide
│   └── screenshots/                    # Application screenshots
│
└── .github/                            # GitHub configuration
    ├── ISSUE_TEMPLATE/
    ├── PULL_REQUEST_TEMPLATE.md
    └── workflows/                      # CI/CD workflows
```

---

## 📚 API Documentation

### Base URL
```
http://localhost:8080/api
```

### Endpoints

#### **Authentication**
- `POST /auth/signup` - Register new user
- `POST /auth/login` - User login
- `POST /auth/logout` - User logout

#### **Flights**
- `GET /flights/search` - Search flights
- `GET /flights/{id}` - Get flight details

#### **Bookings**
- `POST /bookings` - Create new booking
- `GET /bookings` - Get user bookings
- `GET /bookings/{id}` - Get booking details
- `PUT /bookings/{id}` - Update booking
- `DELETE /bookings/{id}` - Cancel booking

#### **Users**
- `GET /users/profile` - Get user profile
- `PUT /users/profile` - Update profile

See `docs/API.md` for complete API documentation.

---

## 🗄️ Database Schema

### Main Tables

#### **users**
Stores user account information from Firebase Auth
```sql
- firebase_uid (PK)
- email
- display_name
- photo_url
- created_at
- last_login
```

#### **bookings**
Main booking records
```sql
- booking_id (PK)
- user_id (FK)
- flight_id
- pnr
- total_amount
- payment_status
- booking_status
- created_at
```

#### **passengers**
Detailed passenger information (30+ fields)
```sql
- passenger_id (PK)
- booking_id (FK)
- personal_info (title, name, dob, gender, nationality)
- contact_info (email, phone, emergency_contact)
- travel_docs (passport, visa)
- preferences (meal, seat, special_needs)
- frequent_flyer_info
```

#### **seats**
Seat assignments for bookings
```sql
- seat_id (PK)
- booking_id (FK)
- passenger_id (FK)
- seat_number
- seat_type
```

See `docs/DATABASE.md` for complete schema documentation.

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Quick Contribution Steps

1. **Fork the repository**
2. **Create a feature branch:**
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit your changes:**
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push to the branch:**
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open a Pull Request**

### Development Guidelines

- Follow existing code style
- Write meaningful commit messages
- Add comments for complex logic
- Test your changes thoroughly
- Update documentation as needed

---

## 📝 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2025 AirTicketGo

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software...
```

---

## 🎯 Roadmap

### ✅ Completed
- [x] Database schema design
- [x] Backend models and configuration
- [x] Firebase authentication integration
- [x] Supabase database integration
- [x] Multi-step booking wizard
- [x] Passenger details collection (30+ fields)
- [x] Seat selection interface
- [x] Payment simulation
- [x] Booking confirmation and PNR generation
- [x] Error handling and validation
- [x] Responsive UI with animations

### 🚧 In Progress
- [ ] REST API implementation
- [ ] Backend service layer
- [ ] API integration with frontend

### 📋 Planned
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Booking modification
- [ ] Real payment gateway integration
- [ ] Admin dashboard
- [ ] Analytics and reporting
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Currency conversion
- [ ] Loyalty program
- [ ] Review and rating system

---

## 🐛 Known Issues

- Payment is currently simulated (no real gateway)
- Backend API endpoints are in development
- Email notifications not yet implemented

See [GitHub Issues](https://github.com/YOUR_USERNAME/AirTicketGo/issues) for full list.

---

## 📞 Contact & Support

### Project Maintainer
- **GitHub:** [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)

### Get Help
- 📧 **Email:** your.email@example.com
- 💬 **Discussions:** [GitHub Discussions](https://github.com/YOUR_USERNAME/AirTicketGo/discussions)
- 🐛 **Bug Reports:** [GitHub Issues](https://github.com/YOUR_USERNAME/AirTicketGo/issues)

### Connect
- 🌐 **Website:** [your-website.com](https://your-website.com)
- 💼 **LinkedIn:** [Your Name](https://linkedin.com/in/yourname)
- 🐦 **Twitter:** [@yourhandle](https://twitter.com/yourhandle)

---

## 🙏 Acknowledgments

- **Firebase** for authentication services
- **Supabase** for database and backend services
- **Spring Boot** for backend framework
- **Font Awesome** for icons
- **Google Fonts** for typography
- All contributors and testers

---

## ⭐ Show Your Support

If you find this project helpful, please consider giving it a ⭐️ on GitHub!

[![GitHub stars](https://img.shields.io/github/stars/YOUR_USERNAME/AirTicketGo?style=social)](https://github.com/YOUR_USERNAME/AirTicketGo/stargazers)

---

<div align="center">

**Made with ❤️ by the AirTicketGo Team**

[⬆ Back to Top](#️-airticketgo---modern-airline-booking-system)

</div>
