# AirTicketGo Frontend

## 🚀 Quick Start

### Easy Start (Double-Click):
1. **Windows:** Double-click `start-server.bat`
2. **PowerShell:** Right-click `start-server.ps1` → Run with PowerShell

The server will automatically:
- ✅ Detect installed runtime (Python/Node/PHP)
- ✅ Start local web server on port 5500
- ✅ Open your browser automatically
- ✅ Show the application at `http://localhost:5500`

---

## ⚠️ IMPORTANT

**You MUST run this on a web server!**

Firebase Authentication will NOT work if you open `index.html` directly (file:// protocol).

### Why?
- Firebase Auth requires `http://` or `https://` protocol
- Opening files directly uses `file://` protocol
- This causes the error: "location.protocol must be http, https..."

---

## 📋 Alternative Methods

### VS Code Live Server (Recommended for Development)
1. Install "Live Server" extension by Ritwick Dey
2. Right-click `index.html` → "Open with Live Server"
3. Or click "Go Live" in bottom-right corner

### Manual Server Start

**Python:**
```bash
python -m http.server 5500
```

**Node.js:**
```bash
npx http-server -p 5500
```

**PHP:**
```bash
php -S localhost:5500
```

Then open: `http://localhost:5500/`

---

## ✅ Features

- 🔐 Google OAuth Login (Firebase)
- ✈️ Flight Search
- 📅 Date-based Search
- 👥 Multi-passenger Booking
- 💳 Simulated Payment
- 📱 Responsive Design
- 🌙 Dark Mode
- 💾 Booking History

---

## 🗂️ File Structure

```
frontend/
├── index.html              # Main application file
├── start-server.bat        # Windows batch file to start server
├── start-server.ps1        # PowerShell script to start server
├── HOW_TO_RUN.md          # Detailed running instructions
├── README.md              # This file
├── js/
│   ├── firebase-config.js # Firebase initialization
│   ├── app.js             # Flight search logic
│   ├── auth.js            # Authentication logic
│   ├── booking.js         # Booking management
│   └── chatbot.js         # Chatbot functionality
├── css/
│   ├── styles.css         # Main styles
│   └── responsive.css     # Responsive styles
└── assets/
    └── data/
        └── indian-airports.json  # Airport and flight data
```

---

## 🐛 Troubleshooting

### Firebase Auth Error
**Error:** "location.protocol must be http, https..."

**Fix:** Use one of the server methods above. Don't open HTML file directly.

### Port Already in Use
**Error:** Port 5500 is already in use

**Fix:** Change port in start scripts:
```bash
python -m http.server 8080  # Use port 8080 instead
```

### Firebase Not Initialized
**Error:** "Firebase not initialized"

**Fix:** 
1. Check internet connection
2. Verify Firebase SDK scripts are loading
3. Check browser console for errors

---

## 🔧 Configuration

### Firebase Configuration
Edit `js/firebase-config.js` to update Firebase credentials:
```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    // ... other config
};
```

---

## 📞 Need Help?

1. Check `HOW_TO_RUN.md` for detailed instructions
2. See browser console (F12) for error messages
3. Verify all files are in correct locations
4. Ensure you're using a web server (not file://)

---

## 🎯 Coming Soon

The application is being upgraded with:
- ✨ Complete passenger details collection
- ✨ Supabase database integration
- ✨ Enhanced booking flow (7 steps)
- ✨ Seat selection
- ✨ Baggage and meal options
- ✨ Proper PNR generation
- ✨ Detailed e-tickets

See `d:\AirTicketGo\PROJECT_ANALYSIS.md` for full migration plan.

---

**Happy Booking! ✈️**
