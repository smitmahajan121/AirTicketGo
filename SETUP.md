# 🚀 AirTicketGo Setup Guide

Complete step-by-step setup guide for developers and contributors.

---

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Firebase Setup](#firebase-setup)
- [Supabase Setup](#supabase-setup)
- [Frontend Configuration](#frontend-configuration)
- [Backend Configuration](#backend-configuration)
- [Running the Application](#running-the-application)
- [Troubleshooting](#troubleshooting)

---

## ✅ Prerequisites

### Required Software

Install the following before proceeding:

| Software | Version | Download Link | Purpose |
|----------|---------|---------------|---------|
| **Java JDK** | 17+ | [Adoptium](https://adoptium.net/) | Backend development |
| **Maven** | 3.8+ | [Apache Maven](https://maven.apache.org/download.cgi) | Build tool |
| **Git** | Latest | [Git SCM](https://git-scm.com/downloads) | Version control |
| **VS Code** | Latest | [VS Code](https://code.visualstudio.com/) | Code editor (recommended) |
| **Node.js** | 16+ (optional) | [Node.js](https://nodejs.org/) | For npm packages |

### Verify Installation

```bash
# Check Java version
java -version
# Expected: openjdk version "17.0.x" or higher

# Check Maven version
mvn -version
# Expected: Apache Maven 3.8.x or higher

# Check Git version
git --version
# Expected: git version 2.x.x or higher
```

### Create Accounts

1. **Firebase Account**: [console.firebase.google.com](https://console.firebase.google.com/)
2. **Supabase Account**: [app.supabase.com](https://app.supabase.com/)

---

## 🔥 Firebase Setup

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"**
3. Enter project name: `AirTicketGo` (or your preferred name)
4. Disable Google Analytics (optional for development)
5. Click **"Create project"**
6. Wait for project to be created

### Step 2: Enable Google Authentication

1. In Firebase Console, select your project
2. Go to **Build** → **Authentication**
3. Click **"Get started"**
4. Click on **"Sign-in method"** tab
5. Find **Google** provider
6. Click to enable it
7. Enter project support email
8. Click **"Save"**

### Step 3: Register Web App

1. In Firebase Console, go to **Project Overview**
2. Click the **Web icon** (`</>`) to add web app
3. Enter app nickname: `AirTicketGo Web`
4. Do NOT check "Also set up Firebase Hosting"
5. Click **"Register app"**
6. **Copy the Firebase configuration object** - you'll need this next!

It should look like this:
```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:..."
};
```

### Step 4: Configure Authorized Domains

1. Go to **Authentication** → **Settings** → **Authorized domains**
2. Add your domains:
   - `localhost` (should already be there)
   - Your production domain (e.g., `airticketgo.com`)
3. Click **"Add domain"** for each

### Step 5: (Optional) Download Service Account Key

If you're using Firebase Admin SDK in the backend:

1. Go to **Project Settings** (gear icon)
2. Click **"Service accounts"** tab
3. Click **"Generate new private key"**
4. Save the JSON file securely
5. Place it in `backend/src/main/resources/`
6. Rename it to `serviceAccountKey.json`
7. **Never commit this file to Git!** (Already in .gitignore)

---

## 🗄️ Supabase Setup

### Step 1: Create Supabase Project

1. Go to [Supabase Dashboard](https://app.supabase.com/)
2. Click **"New project"**
3. Select organization (or create new)
4. Enter project details:
   - **Name**: `AirTicketGo`
   - **Database Password**: Generate strong password (save it!)
   - **Region**: Choose closest to your users
   - **Pricing Plan**: Free tier is fine for development
5. Click **"Create new project"**
6. Wait 2-3 minutes for provisioning

### Step 2: Run Database Schema

1. In Supabase Dashboard, go to **SQL Editor**
2. Click **"New query"**
3. Open file: `airline-booking-system/backend/src/main/resources/schema.sql`
4. Copy ALL the SQL content
5. Paste into Supabase SQL Editor
6. Click **"Run"** (or press Ctrl/Cmd + Enter)
7. Verify tables are created:
   - Go to **Table Editor**
   - You should see tables: `users`, `bookings`, `passengers`, `seats`, etc.

### Step 3: Get API Credentials

1. Go to **Project Settings** (gear icon)
2. Click **"API"** tab
3. Copy the following (you'll need these):

```bash
# Project URL
Project URL: https://xxxxx.supabase.co

# Anon/Public Key
anon public key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Service Role Key (Backend only - keep secret!)
service_role key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Step 4: Configure Row Level Security (RLS)

For production, enable RLS:

```sql
-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE passengers ENABLE ROW LEVEL SECURITY;
ALTER TABLE seats ENABLE ROW LEVEL SECURITY;
ALTER TABLE booking_addons ENABLE ROW LEVEL SECURITY;

-- Create policies (example for users table)
CREATE POLICY "Users can view own data"
  ON users FOR SELECT
  USING (auth.uid()::text = firebase_uid);

CREATE POLICY "Users can update own data"
  ON users FOR UPDATE
  USING (auth.uid()::text = firebase_uid);

-- Add similar policies for other tables
```

---

## 💻 Frontend Configuration

### Step 1: Configure Firebase

Create file: `airline-booking-system/frontend/js/firebase-config.js`

```javascript
/**
 * Firebase Configuration for AirTicketGo
 * Authentication provider: Google OAuth
 */

const firebaseConfig = {
    apiKey: "YOUR_API_KEY_HERE",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

// Initialize Auth
const auth = firebase.auth();
window.auth = auth;

// Configure Auth settings
auth.useDeviceLanguage();

console.log('[DONE] Firebase Auth initialized');

// Export for use in other files
window.firebaseAuth = auth;
```

**Replace** `YOUR_*` placeholders with your actual Firebase config values from Step 3 above.

### Step 2: Configure Supabase

Create file: `airline-booking-system/frontend/js/supabase-config.js`

```javascript
/**
 * Supabase Configuration for AirTicketGo
 * Database and backend services
 */

// Supabase credentials
const SUPABASE_URL = 'https://YOUR_PROJECT.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY_HERE';

// Initialize Supabase client
function initializeSupabase() {
    try {
        const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        console.log('[DONE] Supabase initialized successfully');
        return supabase;
    } catch (error) {
        console.error('[ERROR] Failed to initialize Supabase:', error);
        return null;
    }
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.supabaseClient = initializeSupabase();
    });
} else {
    window.supabaseClient = initializeSupabase();
}

// Rest of your Supabase functions (syncUserToSupabase, saveBookingToSupabase, etc.)
// ... keep existing code ...
```

**Replace** `YOUR_PROJECT` and `YOUR_ANON_KEY_HERE` with your Supabase credentials from Step 3 above.

### Step 3: Verify Configuration Files

**✅ Checklist:**
- [ ] `firebase-config.js` created with your Firebase config
- [ ] `supabase-config.js` created with your Supabase credentials
- [ ] No placeholder values (YOUR_*) remaining
- [ ] Both files are in `.gitignore` (they are by default)

---

## ⚙️ Backend Configuration

### Step 1: Configure Application Properties

Create file: `airline-booking-system/backend/src/main/resources/application.properties`

```properties
# ========================================
# Server Configuration
# ========================================
server.port=8080
spring.application.name=AirTicketGo

# ========================================
# Supabase Configuration
# ========================================
supabase.url=https://YOUR_PROJECT.supabase.co
supabase.key=YOUR_SERVICE_ROLE_KEY_HERE

# ========================================
# Firebase Configuration (if using Admin SDK)
# ========================================
# Path to Firebase service account key JSON
firebase.config.path=classpath:serviceAccountKey.json

# ========================================
# Logging Configuration
# ========================================
logging.level.root=INFO
logging.level.com.airline=DEBUG
logging.pattern.console=%d{yyyy-MM-dd HH:mm:ss} - %msg%n

# ========================================
# CORS Configuration
# ========================================
# Allow frontend origin
cors.allowed-origins=http://localhost:8000,http://127.0.0.1:8000

# ========================================
# Database Connection (if using direct PostgreSQL)
# ========================================
# Uncomment if connecting directly to Supabase PostgreSQL
# spring.datasource.url=jdbc:postgresql://db.YOUR_PROJECT.supabase.co:5432/postgres
# spring.datasource.username=postgres
# spring.datasource.password=YOUR_DATABASE_PASSWORD
# spring.jpa.hibernate.ddl-auto=none
# spring.jpa.show-sql=true
```

**Replace:**
- `YOUR_PROJECT` with your Supabase project reference
- `YOUR_SERVICE_ROLE_KEY_HERE` with your service role key
- `YOUR_DATABASE_PASSWORD` with your database password (if using direct connection)

### Step 2: (Optional) Add Firebase Service Account

If using Firebase Admin SDK:

1. Download service account key from Firebase (see Firebase Step 5)
2. Place in `backend/src/main/resources/`
3. Name it `serviceAccountKey.json`
4. Update path in `application.properties` if different

### Step 3: Verify Dependencies

Check `pom.xml` has all required dependencies:

```xml
<dependencies>
    <!-- Spring Boot Starter Web -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    
    <!-- Firebase Admin SDK (if needed) -->
    <dependency>
        <groupId>com.google.firebase</groupId>
        <artifactId>firebase-admin</artifactId>
        <version>9.2.0</version>
    </dependency>
    
    <!-- Add other dependencies as needed -->
</dependencies>
```

---

## 🚀 Running the Application

### Frontend

**Method 1: Using Live Server (VS Code)**

1. Install "Live Server" extension in VS Code
2. Open `airline-booking-system/frontend/index.html`
3. Right-click in editor
4. Select "Open with Live Server"
5. Browser opens automatically at `http://127.0.0.1:5500` or similar

**Method 2: Using Python**

```bash
cd airline-booking-system/frontend
python -m http.server 8000
```

Open browser: `http://localhost:8000`

**Method 3: Using PowerShell Script**

```powershell
cd airline-booking-system/frontend
.\start-server.ps1
```

### Backend

```bash
# Navigate to backend directory
cd airline-booking-system/backend

# Clean and install dependencies
mvn clean install

# Run the application
mvn spring-boot:run
```

Backend API available at: `http://localhost:8080`

### Verify Everything Works

1. **Frontend:** Open `http://localhost:8000` in browser
2. **Browser Console:** Press F12, check for:
   ```
   [DONE] Firebase Auth initialized
   [DONE] Supabase initialized successfully
   ```
3. **Backend:** Check terminal for:
   ```
   Started Application in X.XXX seconds
   ```
4. **Test:** Click "Login with Google" - should redirect to Google OAuth

---

## 🔧 Troubleshooting

### Common Issues

#### ❌ "Firebase: Error (auth/invalid-api-key)"

**Solution:**
- Check `firebase-config.js` has correct `apiKey`
- Verify API key in Firebase Console → Project Settings

#### ❌ "Supabase connection failed" or timeout errors

**Solution:**
- Check `SUPABASE_URL` is correct
- Verify `SUPABASE_ANON_KEY` is the anon/public key (not service role)
- Check internet connection
- Verify Supabase project is active

#### ❌ "currentUser is undefined"

**Solution:**
- Make sure you're logged in
- Check browser console for auth errors
- Clear browser cache and cookies
- Try incognito/private window

#### ❌ "Backend port already in use"

**Solution:**
```bash
# Find process using port 8080
netstat -ano | findstr :8080

# Kill process (Windows)
taskkill /PID <PID_NUMBER> /F

# Or change port in application.properties
server.port=8081
```

#### ❌ Maven build fails

**Solution:**
```bash
# Clear Maven cache
mvn clean

# Force update dependencies
mvn clean install -U

# Skip tests if failing
mvn clean install -DskipTests
```

#### ❌ "Access-Control-Allow-Origin" CORS error

**Solution:**
- Add frontend URL to `cors.allowed-origins` in `application.properties`
- Make sure backend is running
- Check network tab in browser DevTools

### Getting Help

If you're still stuck:

1. **Check existing issues:** [GitHub Issues](https://github.com/YOUR_USERNAME/AirTicketGo/issues)
2. **Ask in discussions:** [GitHub Discussions](https://github.com/YOUR_USERNAME/AirTicketGo/discussions)
3. **Contact maintainers:** See README for contact info

---

## 📝 Environment Variables Summary

### Frontend (`firebase-config.js`)
- `firebaseConfig.apiKey`
- `firebaseConfig.authDomain`
- `firebaseConfig.projectId`
- `firebaseConfig.storageBucket`
- `firebaseConfig.messagingSenderId`
- `firebaseConfig.appId`

### Frontend (`supabase-config.js`)
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`

### Backend (`application.properties`)
- `server.port` (default: 8080)
- `supabase.url`
- `supabase.key` (service role key for backend)
- `firebase.config.path` (path to service account JSON)

---

## ✅ Setup Checklist

Complete this checklist to verify your setup:

### Firebase
- [ ] Firebase project created
- [ ] Google authentication enabled
- [ ] Web app registered
- [ ] Configuration copied to `firebase-config.js`
- [ ] Authorized domains configured
- [ ] Can login with Google

### Supabase
- [ ] Supabase project created
- [ ] Database schema executed successfully
- [ ] Tables visible in Table Editor
- [ ] API credentials copied
- [ ] Configuration in `supabase-config.js`
- [ ] Configuration in `application.properties`

### Frontend
- [ ] `firebase-config.js` created and configured
- [ ] `supabase-config.js` created and configured
- [ ] No `YOUR_*` placeholders remaining
- [ ] Frontend starts without errors
- [ ] Can see home page in browser
- [ ] No console errors (check F12)

### Backend
- [ ] `application.properties` created and configured
- [ ] Dependencies installed (`mvn clean install`)
- [ ] Backend starts without errors
- [ ] Can access `http://localhost:8080`
- [ ] No compilation errors

### Integration
- [ ] Frontend can connect to Firebase
- [ ] Frontend can connect to Supabase
- [ ] Google login works
- [ ] Can search flights
- [ ] Can create booking (when implemented)

---

**Setup Complete! 🎉 You're ready to start developing!**

For development guidelines, see [CONTRIBUTING.md](CONTRIBUTING.md)
