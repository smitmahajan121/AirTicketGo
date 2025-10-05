document.addEventListener('DOMContentLoaded', async () => {
    try {
        const response = await fetch('./assets/data/indian-airports.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log('Flight data loaded:', data);

        initializeAirports(data.airports);
        initializeFlightSearch(data.flights);

        // Add event listeners to navigation links
        document.getElementById('searchLink').addEventListener('click', showSection('search'));
        document.getElementById('loginLink').addEventListener('click', showSection('login'));
        document.getElementById('signupLink').addEventListener('click', showSection('signup'));

    } catch (error) {
        console.error('Error loading flight data:', error);
    }

    // Toggle Login Section
    document.getElementById('loginBtn').addEventListener('click', () => {
        document.getElementById('login').classList.remove('hidden');
        document.getElementById('signup').classList.add('hidden');
    });

    // Toggle Signup Section
    document.getElementById('signupBtn').addEventListener('click', () => {
        document.getElementById('signup').classList.remove('hidden');
        document.getElementById('login').classList.add('hidden');
    });
});

function initializeAirports(airports) {
    const fromSelect = document.getElementById('fromCity');
    const toSelect = document.getElementById('toCity');

    if (!fromSelect || !toSelect) {
        console.error('Dropdown elements not found in the DOM.');
        return;
    }

    airports.forEach(airport => {
        const option = `<option value="${airport.code}">${airport.city} (${airport.code})</option>`;
        fromSelect.insertAdjacentHTML('beforeend', option);
        toSelect.insertAdjacentHTML('beforeend', option);
    });
}

function initializeFlightSearch(flights) {
    const searchBtn = document.getElementById('searchBtn');
    searchBtn.addEventListener('click', () => {
        const fromCity = document.getElementById('fromCity').value;
        const toCity = document.getElementById('toCity').value;
        const classType = document.getElementById('class').value;

        const filteredFlights = flights.filter(flight =>
            flight.origin === fromCity && flight.destination === toCity
        );

        displayFlightResults(filteredFlights, classType);
    });
}

function displayFlightResults(flights, classType) {
    const resultsContainer = document.getElementById('resultsContainer');
    resultsContainer.innerHTML = '';

    if (flights.length === 0) {
        resultsContainer.innerHTML = '<p>No flights available for the selected route.</p>';
        return;
    }

    flights.forEach(flight => {
        const flightClass = flight.classes[classType];
        const price = flightClass?.price || flight.price || 0;
        const availableSeats = flightClass?.availableSeats ?? flight.availableSeats ?? '-';
        const card = document.createElement('div');
        card.className = 'flight-card';
        card.innerHTML = `
            <h3>${flight.airline} - ${flight.id || flight.flightNumber || ''}</h3>
            <p>From: ${flight.origin} | To: ${flight.destination}</p>
            <p>Departure: ${flight.departureTime} | Arrival: ${flight.arrivalTime}</p>
            <p>Price: ₹${price}</p>
            <p>Available Seats: ${availableSeats}</p>
            <button class="book-btn">Book</button>
        `;
        const btn = card.querySelector('.book-btn');
        btn.addEventListener('click', () => {
            if (window.bookFlight) {
                window.bookFlight(flight, classType);
            } else {
                alert('Booking module not loaded');
            }
        });
        resultsContainer.appendChild(card);
    });

    document.getElementById('flightResults').classList.remove('hidden');
}

function showSection(sectionId) {
    return function(event) {
        event.preventDefault();

        // Hide all sections
        const sections = document.querySelectorAll('section');
        sections.forEach(section => section.classList.add('hidden'));

        // Show the selected section
        document.getElementById(sectionId).classList.remove('hidden');
    }
}

// Expose for other modules to navigate programmatically
window.showSection = showSection;