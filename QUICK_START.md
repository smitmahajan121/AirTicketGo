# 🚀 Quick Start Guide - AirTicketGo Migration

## 📋 Project Overview

**Goal:** Transform basic flight booking system into a realistic airline ticket booking platform

**Key Changes:**
1. ✅ Migrate database from Firebase Firestore to Supabase PostgreSQL
2. ✅ Keep Firebase Auth for Google login only
3. ✅ Add complete passenger information collection
4. ✅ Implement realistic booking flow with all steps
5. ✅ Connect backend to frontend with REST APIs

---

## 🎯 What You're Starting With

### Current System Status:
```
Frontend:     ✅ Working UI (Google login, flight search)
Backend:      ❌ Disconnected (models exist, no logic)
Database:     ❌ Using localStorage (not Firebase!)
Booking Flow: ⚠️  Oversimplified (no passenger details)
```

### What Users See Now:
```
1. Login with Google ✅
2. Search flights ✅
3. Select flight ✅
4. Enter credit card → Booking done ❌ (Too simple!)
```

### What Users SHOULD See:
```
1. Login with Google ✅
2. Search flights ✅
3. Select flight ✅
4. Enter ALL passenger details ✨ NEW
5. Add contact information ✨ NEW
6. Select seats (optional) ✨ NEW
7. Add baggage/meals ✨ NEW
8. Review everything ✨ NEW
9. Payment (simulated)
10. Get proper e-ticket with PNR ✨ ENHANCED
```

---

## 📁 Documents Created

### 1. **PROJECT_ANALYSIS.md** (Detailed Technical Analysis)
- Complete architecture overview
- Current vs target state
- Database schema design
- Implementation phases
- File changes needed

### 2. **MIGRATION_SUMMARY.md** (Visual Overview)
- Executive summary
- Database migration plan
- UI mockups
- Quick reference

### 3. **MISSING_DATA_ANALYSIS.md** (Data Gap Analysis)
- What's currently captured
- What's missing
- Real booking data structure
- Validation requirements

### 4. **QUICK_START.md** (This Document)
- Getting started steps
- Priority order
- Quick commands
- Troubleshooting

---

## 🏁 Getting Started - Step by Step

### Prerequisites
```bash
✅ Node.js installed (for frontend)
✅ Java 17+ installed
✅ Maven installed
✅ VS Code or IntelliJ IDEA
✅ Supabase account (free tier)
✅ Firebase project (already exists)
```

### Step 1: Set Up Supabase (30 minutes)

1. **Create Supabase Project**
   - Go to https://supabase.com
   - Click "New Project"
   - Name: `airticketgo`
   - Database password: Save securely
   - Region: Choose closest to India

2. **Get Credentials**
   ```
   Project URL: https://[project-id].supabase.co
   Anon Key: eyJhbGciOiJ...
   Service Role Key: eyJhbGciOiJ...
   ```
   
   Save these in `.env` file!

3. **Create Database Schema**
   - Open SQL Editor in Supabase dashboard
   - Copy SQL from `database/schema.sql` (to be created)
   - Run the script
   - Verify tables created

4. **Seed Flight Data**
   - Run seed script to import flights
   - Verify data visible in Table Editor

### Step 2: Configure Backend (1 hour)

1. **Create pom.xml**
   ```bash
   cd airline-booking-system/backend
   # Create Maven configuration
   ```

2. **Add Dependencies**
   ```xml
   <!-- Spring Boot -->
   <dependency>
       <groupId>org.springframework.boot</groupId>
       <artifactId>spring-boot-starter-web</artifactId>
   </dependency>
   
   <!-- Supabase Client -->
   <dependency>
       <groupId>io.github.jan-tennert.supabase</groupId>
       <artifactId>supabase-kt</artifactId>
   </dependency>
   
   <!-- PostgreSQL Driver -->
   <dependency>
       <groupId>org.postgresql</groupId>
       <artifactId>postgresql</artifactId>
   </dependency>
   ```

3. **Configure application.properties**
   ```properties
   # Server
   server.port=8080
   
   # Supabase
   supabase.url=${SUPABASE_URL}
   supabase.anon.key=${SUPABASE_ANON_KEY}
   supabase.service.key=${SUPABASE_SERVICE_KEY}
   
   # Firebase (Auth only)
   firebase.auth.domain=airticketgo-27643.firebaseapp.com
   ```

4. **Test Backend**
   ```bash
   mvn spring-boot:run
   ```
   Should start on http://localhost:8080

### Step 3: Update Frontend (2 hours)

1. **Add Supabase Client**
   ```html
   <!-- In index.html -->
   <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
   ```

2. **Create supabase-config.js**
   ```javascript
   const supabaseUrl = 'YOUR_SUPABASE_URL'
   const supabaseKey = 'YOUR_SUPABASE_ANON_KEY'
   const supabase = window.supabase.createClient(supabaseUrl, supabaseKey)
   ```

3. **Update auth.js**
   - Keep Firebase Google login
   - Add: Sync user to Supabase after login

4. **Create passenger-form.js**
   - Multi-step form
   - Validation logic
   - Store in sessionStorage

### Step 4: Implement Booking Flow (3 hours)

1. **Create Passenger Details Form**
   - Title, Name fields
   - Date of birth
   - Gender, Nationality
   - ID proof

2. **Add Contact Form**
   - Email, Phone
   - Emergency contact

3. **Create Booking Summary**
   - Show all collected data
   - Fare breakdown

4. **Update Payment Flow**
   - Validate all data
   - POST to backend API
   - Store in Supabase

### Step 5: Connect Everything (2 hours)

1. **Frontend → Backend API**
   ```javascript
   // In booking.js
   async function createBooking(bookingData) {
     const response = await fetch('http://localhost:8080/api/bookings', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify(bookingData)
     });
     return response.json();
   }
   ```

2. **Backend → Supabase**
   ```java
   // In BookingService.java
   public Booking createBooking(Booking booking) {
     // Validate
     // Generate PNR
     // Save to Supabase
     // Return booking with ID
   }
   ```

### Step 6: Test (1 hour)

1. **End-to-End Test**
   - Login with Google
   - Search flights
   - Select flight
   - Fill passenger details
   - Complete booking
   - Verify in Supabase

2. **Check Database**
   - Open Supabase Table Editor
   - Check `bookings` table
   - Check `passengers` table
   - Verify all data saved

---

## ⚡ Quick Commands

### Start Frontend (Development)
```bash
cd airline-booking-system/frontend
# Use Live Server extension in VS Code
# Or:
python -m http.server 5500
```

### Start Backend
```bash
cd airline-booking-system/backend
mvn clean install
mvn spring-boot:run
```

### View Database
```
Open Supabase Dashboard → Table Editor
```

### Check Logs
```bash
# Backend logs
tail -f logs/application.log

# Browser console
F12 → Console tab
```

---

## 📊 Implementation Priority

### Phase 1: Critical (Must Have) ⚠️
1. ✅ Supabase database setup
2. ✅ Passenger details form
3. ✅ Contact information form
4. ✅ Backend API for booking
5. ✅ Save to Supabase
6. ✅ Display bookings from database

### Phase 2: Important (Should Have) 📝
7. Seat selection UI
8. Baggage and meal options
9. Enhanced e-ticket with PNR
10. Booking history with details

### Phase 3: Nice to Have 🎁
11. Email notifications
12. PDF download
13. SMS confirmation
14. Travel insurance

---

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check Java version
java -version  # Should be 17+

# Check Maven
mvn -version

# Clean and rebuild
mvn clean install
```

### Supabase connection fails
```javascript
// Check credentials
console.log('Supabase URL:', supabaseUrl);
console.log('Key length:', supabaseKey.length);

// Test connection
const { data, error } = await supabase.from('users').select('count');
console.log('Connection test:', error || 'Success');
```

### CORS errors
```java
// In Application.java, add:
@Bean
public WebMvcConfigurer corsConfigurer() {
    return new WebMvcConfigurer() {
        @Override
        public void addCorsMappings(CorsRegistry registry) {
            registry.addMapping("/**")
                    .allowedOrigins("http://localhost:5500")
                    .allowedMethods("GET", "POST", "PUT", "DELETE");
        }
    };
}
```

### Firebase Auth not working
```javascript
// Check Firebase config
console.log('Firebase initialized:', !!window.firebase);
console.log('Auth available:', !!window.auth);

// Test auth
window.auth.onAuthStateChanged(user => {
    console.log('Auth state:', user ? user.email : 'Not logged in');
});
```

---

## 📈 Progress Tracking

### Checklist:
- [ ] Supabase project created
- [ ] Database schema created
- [ ] Backend pom.xml configured
- [ ] Backend connected to Supabase
- [ ] Frontend Supabase config added
- [ ] Passenger form created
- [ ] Contact form created
- [ ] Backend API endpoints working
- [ ] Frontend calling backend APIs
- [ ] Bookings saving to Supabase
- [ ] Bookings displaying from database
- [ ] Complete flow tested
- [ ] All passenger data captured
- [ ] E-tickets generated with PNR

---

## 🎓 Learning Resources

### Supabase:
- Docs: https://supabase.com/docs
- JavaScript Client: https://supabase.com/docs/reference/javascript
- Database Guide: https://supabase.com/docs/guides/database

### Spring Boot:
- Getting Started: https://spring.io/guides/gs/spring-boot/
- REST API: https://spring.io/guides/gs/rest-service/
- Data JPA: https://spring.io/guides/gs/accessing-data-jpa/

### Firebase Auth:
- Web Setup: https://firebase.google.com/docs/auth/web/start
- Google Sign-In: https://firebase.google.com/docs/auth/web/google-signin

---

## 🆘 Need Help?

### Common Issues:

**Issue:** "Cannot connect to Supabase"
```javascript
// Solution: Check URL and key
const supabaseUrl = 'https://YOUR-PROJECT.supabase.co'  // Must include https://
const supabaseKey = 'eyJhbGc...'  // Must be anon key, not service key
```

**Issue:** "Backend returns 404"
```java
// Solution: Check controller mapping
@RestController
@RequestMapping("/api/bookings")  // ← Must match frontend URL
public class BookingController {
    @PostMapping("")  // POST /api/bookings
    public Booking create(@RequestBody Booking booking) { ... }
}
```

**Issue:** "Data not saving"
```javascript
// Solution: Check data structure
const bookingData = {
    user_id: userId,  // ← Must match column names in Supabase
    flight_id: flightId,
    // Not userId, flightId (JavaScript camelCase won't match!)
}
```

---

## 🎯 Success Criteria

### You're Done When:
1. ✅ User can login with Google
2. ✅ User can search and select flights
3. ✅ User enters complete passenger details (name, DOB, gender, ID)
4. ✅ User enters contact information
5. ✅ User completes simulated payment
6. ✅ Booking saves to Supabase with PNR
7. ✅ User sees booking in "My Bookings"
8. ✅ E-ticket shows all details
9. ✅ Can access booking from any device (same Google account)
10. ✅ Data persists after browser close

### Test Scenario:
```
1. Login as test@example.com
2. Search: DEL → BOM, Oct 15, 2 passengers
3. Select Air India AI101
4. Enter details:
   - Passenger 1: John Sharma, Male, DOB: 1990-05-15, Aadhaar: 1234-5678-9012
   - Passenger 2: Jane Sharma, Female, DOB: 1995-08-20, Aadhaar: 9876-5432-1098
5. Contact: john@email.com, +91-9876543210
6. Payment: Simulated
7. Confirm: PNR generated (e.g., ABC123)
8. Logout and login again
9. Check "My Bookings" → Booking visible with all details ✅
```

---

## 📞 Contact & Support

- **Documentation:** See PROJECT_ANALYSIS.md for detailed technical specs
- **Data Reference:** See MISSING_DATA_ANALYSIS.md for required fields
- **Visual Guide:** See MIGRATION_SUMMARY.md for UI mockups

---

**Ready to start? Begin with Step 1: Set Up Supabase!** 🚀

Good luck! 🎉
