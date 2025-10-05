// Firebase Authentication and UI state management

document.addEventListener('DOMContentLoaded', () => {
	if (!window.auth) {
		console.error('Firebase auth not initialized. Ensure firebase-config.js is loaded before auth.js');
		return;
	}

	const loginForm = document.getElementById('loginForm');
	const signupForm = document.getElementById('signupForm');
	const logoutLink = document.getElementById('logoutLink');
	const loginLink = document.getElementById('loginLink');
	const signupLink = document.getElementById('signupLink');
	const myBookingsLink = document.getElementById('myBookingsLink');
	const userBadge = document.getElementById('userBadge');

	// Handle auth state changes
	window.auth.onAuthStateChanged((user) => {
		updateAuthUI(user);
		if (user && window.loadUserBookings) {
			// Preload bookings when navigating to My Bookings
			// Do not auto-switch section here; just ensure data loads on demand
		}
	});

	// Login
	if (loginForm) {
		loginForm.addEventListener('submit', async (e) => {
			e.preventDefault();
			const email = /** @type {HTMLInputElement} */(document.getElementById('email')).value;
			const password = /** @type {HTMLInputElement} */(document.getElementById('password')).value;
			try {
				await window.auth.signInWithEmailAndPassword(email, password);
				// Navigate to search or bookings after login
				const navigate = window.showSection ? window.showSection('search') : null;
				if (navigate) navigate(new Event('navigate'));
				loginForm.reset();
			} catch (err) {
				alert(err.message || 'Login failed');
			}
		});
	}

	// Signup
	if (signupForm) {
		signupForm.addEventListener('submit', async (e) => {
			e.preventDefault();
			const fullName = /** @type {HTMLInputElement} */(document.getElementById('fullName')).value;
			const email = /** @type {HTMLInputElement} */(document.getElementById('signupEmail')).value;
			const password = /** @type {HTMLInputElement} */(document.getElementById('signupPassword')).value;
			try {
				const { user } = await window.auth.createUserWithEmailAndPassword(email, password);
				await user.updateProfile({ displayName: fullName });
				// Optionally store minimal profile in Firestore
				if (window.db) {
					await window.db.collection('users').doc(user.uid).set({
						uid: user.uid,
						displayName: fullName,
						email: user.email,
						createdAt: new Date()
					}, { merge: true });
				}
				const navigate = window.showSection ? window.showSection('search') : null;
				if (navigate) navigate(new Event('navigate'));
				signupForm.reset();
			} catch (err) {
				alert(err.message || 'Signup failed');
			}
		});
	}

	// Logout
	if (logoutLink) {
		logoutLink.addEventListener('click', async (e) => {
			e.preventDefault();
			try {
				await window.auth.signOut();
				const navigate = window.showSection ? window.showSection('home') : null;
				if (navigate) navigate(new Event('navigate'));
			} catch (err) {
				alert(err.message || 'Logout failed');
			}
		});
	}

	// My Bookings navigation
	if (myBookingsLink) {
		myBookingsLink.addEventListener('click', (e) => {
			e.preventDefault();
			const user = window.auth.currentUser;
			if (!user) {
				alert('Please login to view your bookings.');
				const nav = window.showSection ? window.showSection('login') : null;
				if (nav) nav(new Event('navigate'));
				return;
			}
			const nav = window.showSection ? window.showSection('myBookings') : null;
			if (nav) nav(new Event('navigate'));
			if (window.loadUserBookings) {
				window.loadUserBookings(user.uid);
			}
		});
	}

	function updateAuthUI(user) {
		if (userBadge) {
			userBadge.textContent = user ? (user.displayName || user.email) : '';
			userBadge.style.display = user ? 'inline-flex' : 'none';
		}
		if (loginLink) loginLink.style.display = user ? 'none' : 'inline-block';
		if (signupLink) signupLink.style.display = user ? 'none' : 'inline-block';
		if (logoutLink) logoutLink.style.display = user ? 'inline-block' : 'none';
		if (myBookingsLink) myBookingsLink.style.display = user ? 'inline-block' : 'none';
	}
});

// Utility to require auth before booking
window.requireAuthOrRedirect = function requireAuthOrRedirect() {
	const user = window.auth && window.auth.currentUser;
	if (!user) {
		alert('Please login to continue.');
		const nav = window.showSection ? window.showSection('login') : null;
		if (nav) nav(new Event('navigate'));
		return null;
	}
	return user;
}

// This file is intentionally left blank.