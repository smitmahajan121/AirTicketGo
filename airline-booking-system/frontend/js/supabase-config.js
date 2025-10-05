/**
 * Supabase Client Configuration and Helper Functions
 * This file provides all database operations for the booking system
 */

// Supabase configuration
const SUPABASE_CONFIG = {
    url: 'https://mspdswjehgremyxaattz.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1zcGRzd2plaGdyZW15eGFhdHR6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk2NjgwMTYsImV4cCI6MjA3NTI0NDAxNn0.LMUCOZbOOlAfT0fuT_evyu5LV9JORT0n1_hr62Ah-sE'
};

// Initialize Supabase client
let supabaseClient = null;

const initializeSupabase = () => {
    if (typeof supabase === 'undefined') {
        console.error('Supabase library not loaded');
        return null;
    }
    
    try {
        supabaseClient = supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
        console.log('[DONE] Supabase client initialized');
        return supabaseClient;
    } catch (error) {
        console.error('[ERROR] Error initializing Supabase:', error);
        return null;
    }
};

// Initialize on load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.supabaseClient = initializeSupabase();
    });
} else {
    window.supabaseClient = initializeSupabase();
}

// Export for global access
window.SUPABASE_CONFIG = SUPABASE_CONFIG;

/**
 * Sync Firebase user to Supabase users table
 */
async function syncUserToSupabase(firebaseUser) {
    if (!supabaseClient) return null;
    
    try {
        const { data: existingUser } = await supabaseClient
            .from('users')
            .select('*')
            .eq('firebase_uid', firebaseUser.uid)
            .single();
        
        if (existingUser) {
            return existingUser;
        }
        
        const { data: newUser, error } = await supabaseClient
            .from('users')
            .insert({
                firebase_uid: firebaseUser.uid,
                email: firebaseUser.email,
                full_name: firebaseUser.displayName || 'User',
                phone: firebaseUser.phoneNumber || null
            })
            .select()
            .single();
        
        if (error) throw error;
        return newUser;
    } catch (error) {
        console.error('[ERROR] Error syncing user:', error);
        return null;
    }
}

/**
 * Save booking with passenger details to Supabase
 */
async function saveBookingToSupabase(bookingData, passengers) {
    if (!supabaseClient) {
        throw new Error('Supabase client not initialized');
    }
    
    try {
        // 1. Insert booking record
        const { data: booking, error: bookingError } = await supabaseClient
            .from('bookings')
            .insert(bookingData)
            .select()
            .single();
        
        if (bookingError) throw bookingError;
        
        console.log('[DONE] Booking created:', booking);
        
        // 2. Insert all passenger records
        const passengersWithBookingId = passengers.map(p => ({
            ...p,
            bookingId: booking.id,
            pnr: booking.pnr
        }));
        
        const { data: insertedPassengers, error: passengersError } = await supabaseClient
            .from('passengers')
            .insert(passengersWithBookingId)
            .select();
        
        if (passengersError) throw passengersError;
        
        console.log('[DONE] Passengers inserted:', insertedPassengers.length);
        
        return { booking, passengers: insertedPassengers };
    } catch (error) {
        console.error('[ERROR] Error saving booking:', error);
        throw error;
    }
}

/**
 * Load user's bookings with passenger details from Supabase
 */
async function loadUserBookings() {
    const currentUser = window.currentUser || (window.auth && window.auth.currentUser);
    if (!currentUser || !supabaseClient) {
        console.warn('User not logged in or Supabase not initialized');
        return [];
    }
    
    try {
        // Get bookings for the current user
        const { data: bookings, error } = await supabaseClient
            .from('bookings')
            .select(`
                *,
                passengers (*)
            `)
            .eq('userId', currentUser.uid)
            .order('createdAt', { ascending: false });
        
        if (error) throw error;
        
        console.log('[DONE] Loaded bookings:', bookings.length);
        
        // Display bookings
        displayUserBookings(bookings);
        
        return bookings;
    } catch (error) {
        console.error('[ERROR] Error loading bookings:', error);
        return [];
    }
}

/**
 * Display user bookings on the page
 */
function displayUserBookings(bookings) {
    const bookingsList = document.getElementById('bookingsList');
    
    if (!bookings || bookings.length === 0) {
        bookingsList.innerHTML = `
            <div class="empty-state" style="grid-column:1/-1;">
                <svg viewBox="0 0 24 24"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
                <h3>No bookings yet</h3>
                <p>Start by searching for flights above</p>
            </div>`;
        return;
    }
    
    bookingsList.innerHTML = '';
    bookings.forEach(booking => {
        const card = document.createElement('div');
        card.className = 'booking-card';
        card.innerHTML = `
            <div class="booking-header">
                <span style="font-weight:bold;">${booking.airline}</span>
                <span style="color:var(--success);">₹${Number(booking.totalAmount).toLocaleString()}</span>
            </div>
            <div class="flight-route">
                <div class="city">${booking.origin}</div>
                <div class="arrow">→</div>
                <div class="city">${booking.destination}</div>
            </div>
            <div class="booking-details">
                <div class="detail-item">
                    <span class="detail-label">PNR</span>
                    <span class="detail-value">${booking.pnr}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Status</span>
                    <span class="detail-value">${booking.bookingStatus}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Departure</span>
                    <span class="detail-value">${new Date(booking.departureTime).toLocaleString()}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Passengers</span>
                    <span class="detail-value">${booking.passengerCount}</span>
                </div>
            </div>
            <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border);">
                <strong>Passengers:</strong>
                ${booking.passengers ? booking.passengers.map(p => 
                    `<div style="font-size: 0.875rem; color: var(--text-secondary);">
                        ${p.title} ${p.firstName} ${p.lastName} - ${p.seatClass}
                    </div>`
                ).join('') : ''}
            </div>
        `;
        bookingsList.appendChild(card);
    });
}

// Export functions globally
window.syncUserToSupabase = syncUserToSupabase;
window.saveBookingToSupabase = saveBookingToSupabase;
window.loadUserBookings = loadUserBookings;
window.displayUserBookings = displayUserBookings;

console.log('[PACKAGE] Supabase helper functions loaded');
