# Online Reservation System

This repository contains a complete online reservation system with a Java Spring Boot backend and a React + Vite frontend.

## Project structure

- `online-reservation-system-backend/online-reservation-system`
  - Spring Boot backend application
  - Java 17
  - MySQL database
  - JWT authentication
  - Email-based password reset flow
- `online-reservation-system-frontend`
  - React frontend application
  - Vite build tool
  - React Router for navigation
  - Authentication, reservation, cancellation, and admin pages

## Main features

### User features
- Register and login
- Search trains
- Book reservations
- View user bookings and reservations
- Cancel reservations
- Reset password via email link
- View and edit user profile

### Admin features
- Admin dashboard
- Manage trains
- Manage reservations
- Manage cancellations
- Manage users
- View reports

## Backend details

The backend is implemented as a Spring Boot application.

### Key backend components
- `AuthController` for authentication, registration, forgot password, and reset password
- `TrainController` for train search and management APIs
- `ReservationController` for reservation operations
- `CancellationController` for cancellation operations
- `AdminController` for admin-specific endpoints
- `PasswordResetServiceImpl` for token creation and sending reset emails

### Backend configuration
The backend uses `src/main/resources/application.properties` to configure:
- MySQL database connection
- Spring JPA settings
- mail settings for password reset
- frontend reset URL

Example mail configuration in development mode:
```properties
spring.mail.host=localhost
spring.mail.port=1025
spring.mail.username=
spring.mail.password=
spring.mail.properties.mail.smtp.auth=false
spring.mail.properties.mail.smtp.starttls.enable=false
app.frontend-reset-url=http://localhost:5173/reset-password
```

> Note: For password reset email delivery, a local SMTP server or mail catcher must be running on `localhost:1025`, or you should configure a real SMTP provider.

## Frontend details

The frontend is implemented with React and Vite.

### Key pages and components
- `Home`, `Login`, `Register`
- `ForgotPassword`, `ResetPassword`
- `TrainSearch`, `Reservation`
- `MyBookings`, `MyReservations`
- `Profile`, `Dashboard`
- `AdminHome`, `AdminDashboard`, `AdminTrains`, `AdminReservations`, `AdminCancellations`, `AdminUsers`, `AdminReports`
- `Navbar`, `Footer`, `SideBar`

### Frontend services
- `authService.js` for login, registration, and auth requests
- `trainService.js` for train search and train data
- `reservationService.js` for reservation APIs
- `userService.js` for user profile APIs
- `adminService.js` for admin actions

## Setup and run

### Backend
1. Go to `online-reservation-system-backend/online-reservation-system`
2. Update `src/main/resources/application.properties` with your MySQL credentials and mail settings
3. Run the Spring Boot app using Maven:
```bash
./mvnw spring-boot:run
```

### Frontend
1. Go to `online-reservation-system-frontend`
2. Install dependencies:
```bash
npm install
```
3. Start the frontend server:
```bash
npm run dev
```

### Default URLs
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:8080`

## Important notes
- Password reset will only work if email delivery is configured correctly.
- The backend currently assumes a local SMTP server on `localhost:1025` for development.
- If you are using a real email provider, update `application.properties` with the SMTP host, port, username, password, and TLS settings.

## License
This project does not include a license file. Add one if you want to make the repository open source.
