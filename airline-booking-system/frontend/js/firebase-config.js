// Firebase configuration file for the Indian Airplane Ticket Booking System

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDcp5W5DbHNzDs_1v_s3Avl_jhx9j-DYoE",
    authDomain: "airticketgo-27643.firebaseapp.com",
    projectId: "airticketgo-27643",
    storageBucket: "airticketgo-27643.appspot.com",
    messagingSenderId: "200414325092",
    appId: "1:200414325092:web:eb483e1d1f3cb469313271",
    measurementId: "G-7S1RFM0GNY"
};

// Check if Firebase is available
if (typeof firebase === 'undefined') {
    console.error('Firebase SDK not loaded. Please check your internet connection.');
} else {
    try {
        // Initialize Firebase (Auth only - Database is Supabase)
        const app = firebase.initializeApp(firebaseConfig);
        const auth = firebase.auth();

        // Make auth globally accessible
        window.auth = auth;
        
        console.log('[DONE] Firebase Auth initialized successfully');
    } catch (error) {
        console.error('[ERROR] Error initializing Firebase:', error);
        console.error('Please ensure you are running this application on a web server (http:// or https://)');
        console.error('If opening locally, use Live Server extension or run: python -m http.server 5500');
    }
}