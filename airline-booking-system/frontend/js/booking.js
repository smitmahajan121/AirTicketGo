// Booking logic using Firestore

document.addEventListener('DOMContentLoaded', () => {
	if (!window.db) {
		console.error('Firestore not initialized. Ensure firebase-config.js is loaded before booking.js');
		return;
	}

	const bookingsContainer = document.getElementById('bookingsContainer');

	async function createBooking(bookingPayload) {
		const user = window.requireAuthOrRedirect && window.requireAuthOrRedirect();
		if (!user) return null;
		try {
			const docRef = await window.db.collection('bookings').add({
				...bookingPayload,
				userId: user.uid,
				status: 'CONFIRMED',
				createdAt: new Date()
			});
			alert('Booking confirmed! Reference: ' + docRef.id);
			return docRef.id;
		} catch (err) {
			console.error('Booking failed', err);
			alert(err.message || 'Booking failed');
			return null;
		}
	}

	function renderUserBookings(bookingDocs) {
		if (!bookingsContainer) return;
		bookingsContainer.innerHTML = '';
		if (bookingDocs.length === 0) {
			bookingsContainer.innerHTML = '<p>No bookings yet.</p>';
			return;
		}
		bookingDocs.forEach((doc) => {
			const data = doc.data();
			const item = document.createElement('div');
			item.className = 'booking-card';
			item.innerHTML = `
				<h4>${data.airline || 'Flight'} - ${data.flightId || data.flightNumber || ''}</h4>
				<p>${data.origin} → ${data.destination}</p>
				<p>Departure: ${data.departureTime || ''}</p>
				<p>Class: ${data.classType || 'economy'} | Passengers: ${data.passengerCount || 1}</p>
				<p>Total: ₹${data.totalAmount || data.price || 0}</p>
				<p>Status: ${data.status}</p>
			`;
			bookingsContainer.appendChild(item);
		});
	}

	// Expose to global for navigation hooks
	window.loadUserBookings = async function loadUserBookings(userId) {
		try {
			const snap = await window.db.collection('bookings')
				.where('userId', '==', userId)
				.orderBy('createdAt', 'desc')
				.get();
			renderUserBookings(snap.docs);
		} catch (err) {
			console.error('Failed to load bookings', err);
			if (bookingsContainer) bookingsContainer.innerHTML = '<p>Failed to load bookings.</p>';
		}
	}

	// Expose booking API used by search results
	window.bookFlight = async function bookFlight(flight, classType) {
		const user = window.requireAuthOrRedirect && window.requireAuthOrRedirect();
		if (!user) return;
		const selectedClass = flight.classes && flight.classes[classType];
		const price = selectedClass ? selectedClass.price : flight.price;
		const bookingPayload = {
			flightId: flight.id || flight.flightNumber || '',
			airline: flight.airline,
			origin: flight.origin,
			destination: flight.destination,
			departureTime: flight.departureTime,
			arrivalTime: flight.arrivalTime,
			classType,
			passengerCount: parseInt(document.getElementById('passengers')?.value || '1', 10),
			totalAmount: price * parseInt(document.getElementById('passengers')?.value || '1', 10)
		};
		await createBooking(bookingPayload);
	};
});

// This file is intentionally left blank.