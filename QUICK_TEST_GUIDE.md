# 🧪 Quick Testing Guide - Firebase & Payment Fixes

**Test these critical scenarios to verify all fixes are working:**

---

## 🔥 Critical Test 1: No More Firebase Errors (2 minutes)

### Steps:
1. Open `airline-booking-system/frontend/index.html` in browser
2. Open **Browser Console** (F12 → Console tab)
3. Watch for any errors during page load

### ✅ Expected Result:
```
[DONE] Firebase Auth initialized
[DONE] Supabase initialized successfully
```

### ❌ Should NOT see:
- ❌ "firebase-firestore" errors
- ❌ "window.db" undefined errors
- ❌ Red error messages about Firestore

### What This Proves:
- Firestore completely removed
- Clean Firebase Auth initialization
- No conflicts between Firebase and Supabase

---

## 🔥 Critical Test 2: Login & User Access (2 minutes)

### Steps:
1. Click **"Login with Google"**
2. Complete Google authentication
3. After redirect, open **Browser Console**
4. Type: `window.currentUser`
5. Press Enter

### ✅ Expected Result:
```javascript
{
  uid: "abc123...",
  email: "your@email.com",
  displayName: "Your Name",
  // ... other user properties
}
```

### ❌ Should NOT see:
- ❌ `undefined`
- ❌ `null` (after successful login)

### What This Proves:
- Global user variable accessible
- User properly synced across files
- Variable scoping fixed

---

## 🔥 Critical Test 3: Booking Wizard Opens (1 minute)

### Steps:
1. Make sure you're **logged in** (see Test 2)
2. Search for any flight (e.g., Delhi to Mumbai)
3. Click **"Select"** on any flight
4. Wizard modal should open

### ✅ Expected Result:
- Wizard opens immediately
- Shows flight details in Step 1
- No errors in console

### ❌ Should NOT see:
- ❌ "currentUser is undefined" error
- ❌ "supabaseClient not ready" toast
- ❌ Nothing happens when clicking Select

### What This Proves:
- Initialization checks working
- Wizard can access user and Supabase
- No race conditions

---

## 🔥 Critical Test 4: Complete Booking Flow (5 minutes)

### Steps:
1. Open wizard (see Test 3)
2. **Step 1:** Click "Continue"
3. **Step 2:** Fill ONE passenger's details:
   - Title: Mr/Ms
   - First Name: Test
   - Last Name: User
   - Date of Birth: Pick any date (must be positive age)
   - Gender: Male/Female
   - Nationality: Any
   - Passport: TEST123 (if needed)
   - Fill rest of visible fields
4. Click "Continue" → Should proceed to Step 3
5. **Step 3:** Select any seat
6. Click "Continue" → Should proceed to Step 4
7. **Step 4:** Fill contact details:
   - Email: test@test.com
   - Phone: 1234567890
8. Click "Continue" → Should proceed to Step 5
9. **Step 5:** Fill payment details (any values, it's simulated)
10. Click **"Complete Payment"**
11. Wait for loading (1.5 seconds)

### ✅ Expected Result:
- Loading indicator appears
- After 1.5s, **SUCCESS screen** shows with:
  - Green checkmark icon
  - "Booking Confirmed!" message
  - Booking details (PNR, amount)
  - Animation plays (scaleIn)
- After 3s, wizard closes automatically
- You return to home page
- **Check "My Bookings"** → New booking should appear

### ❌ Should NOT see:
- ❌ Error screen (red X icon)
- ❌ "User not logged in" error
- ❌ "Database connection not available" error
- ❌ Wizard stays stuck on payment step
- ❌ Console errors about saving booking

### What This Proves:
- Complete payment flow works
- Error handling not triggered (good!)
- Booking saves to Supabase successfully
- All validations passing
- UI animations working

---

## 🔥 Critical Test 5: Error Handling (3 minutes)

### Test 5A: Missing Fields Validation
1. Open wizard
2. Step 2: **Leave first name EMPTY**
3. Click "Continue"

**✅ Expected:** Toast appears: "Please fill all required fields for Passenger 1"

### Test 5B: Invalid Age
1. Open wizard
2. Step 2: Leave DOB empty or pick future date
3. Click "Continue"

**✅ Expected:** Toast appears: "Please enter valid DOB for Passenger 1"

### Test 5C: Booking When Logged Out
1. **Open wizard** while logged in
2. **In another tab**, logout (or simulate by typing in console: `window.currentUser = null`)
3. **In first tab**, complete wizard to payment step
4. Click "Complete Payment"

**✅ Expected:** 
- Error screen appears (red X)
- Message: "User not logged in. Please login and try again."
- **"Try Again"** and **"Go Back"** buttons visible

### What This Proves:
- Validation catching invalid data
- Error UI showing correctly
- User authentication validated before payment
- Recovery options available

---

## 🎨 Visual/UI Test (2 minutes)

### Steps:
1. Open wizard with **3 passengers**
2. **Check:**
   - [ ] Header stays visible when scrolling down
   - [ ] Progress bar stays below header (sticky)
   - [ ] Content area scrolls smoothly
   - [ ] Passenger cards show hover effect (border color change)
3. Complete to payment step
4. **Check:**
   - [ ] Success screen plays scaleIn animation
   - [ ] Form inputs show focus effect when clicked

### ✅ Expected Result:
- Modern, smooth, interactive UI
- Sticky elements work on scroll
- Animations play smoothly

### What This Proves:
- CSS enhancements working
- UI properly designed and interactive
- Mobile-friendly layout

---

## 📊 Quick Checklist Summary

**Run these 5 tests in order:**

- [ ] **Test 1:** No Firebase errors in console (2 min)
- [ ] **Test 2:** Login sets window.currentUser (2 min)
- [ ] **Test 3:** Wizard opens without errors (1 min)
- [ ] **Test 4:** Complete booking successfully (5 min)
- [ ] **Test 5:** Error handling works (3 min)
- [ ] **Visual Test:** UI enhancements visible (2 min)

**Total Time:** ~15 minutes

---

## 🐛 If Something Fails

### Check Console First:
- Look for `[ERROR]` messages
- They will tell you exactly what went wrong

### Common Issues & Fixes:

**"Please login to book flights" toast:**
- ➡️ You're not logged in
- ➡️ Click "Login with Google" first

**"Database connection not ready" toast:**
- ➡️ Page still loading
- ➡️ Wait 2 seconds and try again
- ➡️ Or refresh page

**Validation errors:**
- ➡️ Fill ALL required fields
- ➡️ Check for red * marks
- ➡️ Make sure DOB gives positive age

**Network error during booking:**
- ➡️ Check internet connection
- ➡️ Click "Try Again" button in error UI
- ➡️ Or click "Go Back" to fix data

---

## ✅ Success Criteria

**All tests passed if:**
1. ✅ Console shows no Firebase/Firestore errors
2. ✅ Can login and `window.currentUser` is set
3. ✅ Wizard opens without errors
4. ✅ Can complete full booking flow
5. ✅ Validation catches empty fields
6. ✅ Error handling shows proper UI
7. ✅ UI animations work smoothly

**You're ready to use the booking system! 🎉**

---

## 🔍 Advanced Debug Commands (If Needed)

Open browser console and type:

```javascript
// Check current user
window.currentUser

// Check Supabase client
window.supabaseClient

// Check Firebase Auth
window.auth

// Check if user logged in
window.auth.currentUser

// Manually trigger booking wizard (if flight selected)
bookingWizard.init({id: 1, from: 'DEL', to: 'BOM', price: 5000})
```

---

**Document Purpose:** Quick verification that all 30+ fixes are working  
**Time Required:** 15 minutes  
**Status:** Ready for testing
