# 🚀 How to Run the Frontend Application

## ⚠️ IMPORTANT: You MUST run this app on a web server!

Firebase Authentication requires the app to run on `http://` or `https://` protocol.
Opening `index.html` directly with `file://` protocol will cause authentication errors.

---

## 🎯 Quick Start Options

### Option 1: VS Code Live Server (RECOMMENDED ✅)

1. **Install Live Server Extension:**
   - Open VS Code
   - Go to Extensions (Ctrl+Shift+X)
   - Search for "Live Server"
   - Install by Ritwick Dey

2. **Start the Server:**
   - Right-click on `index.html`
   - Select "Open with Live Server"
   - Browser will open at `http://127.0.0.1:5500/`

3. **Or use the shortcut:**
   - Open `index.html`
   - Click "Go Live" button in bottom-right corner of VS Code

---

### Option 2: Python HTTP Server

If you have Python installed:

```powershell
# Navigate to frontend directory
cd d:\AirTicketGo\airline-booking-system\frontend

# Python 3
python -m http.server 5500

# Or Python 2
python -m SimpleHTTPServer 5500
```

Then open: `http://localhost:5500/`

---

### Option 3: Node.js HTTP Server

If you have Node.js installed:

```powershell
# Install http-server globally (one-time)
npm install -g http-server

# Navigate to frontend directory
cd d:\AirTicketGo\airline-booking-system\frontend

# Start server
http-server -p 5500
```

Then open: `http://localhost:5500/`

---

### Option 4: PHP Built-in Server

If you have PHP installed:

```powershell
# Navigate to frontend directory
cd d:\AirTicketGo\airline-booking-system\frontend

# Start server
php -S localhost:5500
```

Then open: `http://localhost:5500/`

---

## ✅ Verify Firebase is Working

Once the server is running:

1. Open browser console (F12)
2. You should see: `"Firebase initialized successfully"`
3. Try logging in with Google
4. No errors should appear!

---

## 🐛 Troubleshooting

### Error: "location.protocol must be http, https..."

**Cause:** You're opening the file directly (file:// protocol)

**Solution:** Use one of the server options above

---

### Error: "Firebase SDK not loaded"

**Cause:** No internet connection or Firebase CDN blocked

**Solution:** 
- Check internet connection
- Try different network
- Check firewall settings

---

### Error: "Failed to load resource: net::ERR_FILE_NOT_FOUND"

**Cause:** Wrong path to firebase-config.js

**Solution:** Make sure file structure is:
```
frontend/
  ├── index.html
  └── js/
      └── firebase-config.js
```

---

## 📁 File Structure Required

```
airline-booking-system/frontend/
├── index.html
├── js/
│   ├── firebase-config.js
│   ├── app.js
│   ├── auth.js
│   ├── booking.js
│   └── chatbot.js
├── css/
│   ├── styles.css
│   └── responsive.css
└── assets/
    └── data/
        └── indian-airports.json
```

---

## 🎉 Success!

When everything is working:
- ✅ Page loads without errors
- ✅ "Firebase initialized successfully" in console
- ✅ Google login button works
- ✅ Can search and book flights

---

**Need more help?** Check the browser console (F12) for specific error messages!
