# Indian Airplane Ticket Booking System

## Project Overview
The Indian Airplane Ticket Booking System is a full-stack web application designed for booking flights within India. This project serves as a college assignment, showcasing modern web development practices and technologies.

## Technologies Used
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Java, Spring Boot
- **Database**: Firebase Firestore
- **Authentication**: Firebase Authentication with Google OAuth

## Features
- User authentication (signup, login, logout)
- Flight search functionality with filters
- Booking management (create, view, and update bookings)
- Chatbot for user assistance
- Responsive design for various devices
- Payment simulation for booking confirmation

## Project Structure
```
airline-booking-system
├── frontend
│   ├── assets
│   │   └── data
│   │       └── indian-airports.json
│   ├── css
│   │   ├── styles.css
│   │   └── responsive.css
│   ├── js
│   │   ├── app.js
│   │   ├── auth.js
│   │   ├── booking.js
│   │   ├── chatbot.js
│   │   └── firebase-config.js
│   └── index.html
├── backend
│   └── src
│       └── main
│           ├── java
│           │   └── com
│           │       └── airline
│           │           ├── Application.java
│           │           ├── controllers
│           │           │   ├── AuthController.java
│           │           │   ├── BookingController.java
│           │           │   ├── FlightController.java
│           │           │   └── UserController.java
│           │           ├── models
│           │           │   ├── Booking.java
│           │           │   ├── Flight.java
│           │           │   └── User.java
│           │           ├── services
│           │           │   ├── AuthService.java
│           │           │   ├── BookingService.java
│           │           │   └── FlightService.java
│           │           ├── config
│           │           │   └── FirebaseConfig.java
│           │           └── utils
│           │               └── ResponseUtil.java
│           └── resources
│               └── application.properties
├── .gitignore
└── README.md
```

## Setup Instructions
1. **Clone the repository**: 
   ```
   git clone <repository-url>
   ```
2. **Frontend Setup**:
   - Open the `frontend` directory.
   - Open `index.html` in a web browser to view the application.

3. **Backend Setup**:
   - Navigate to the `backend` directory.
   - Ensure you have Java and Maven installed.
   - Run the Spring Boot application using:
     ```
     mvn spring-boot:run
     ```

4. **Firebase Configuration**:
   - Set up a Firebase project and configure Firestore and Authentication.
   - Update the `FirebaseConfig.java` file with your Firebase credentials.

## Testing
- Test user registration and login functionalities.
- Search for flights and make bookings.
- Interact with the chatbot for assistance.

## Additional Features
- Email booking confirmation (simulated).
- Download ticket as PDF (using jsPDF).
- Print boarding pass option.
- Multi-language support (English/Hindi).
- Dark mode toggle.

## License
This project is for educational purposes only.