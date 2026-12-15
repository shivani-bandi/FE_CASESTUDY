# Front-End Development Case Study (React + Express + SQLite MVC)

A minimal React.js + Express + SQLite MVC application demonstrating registration, login, logout, routing, form validation, Axios API integration, and Git workflow basics.

# Folder Structure (MVC)
frontend-case-study/
# frontend (React + Vite + Axios)
> src/
> api.js
> Components/Navbar.jsx
> pages/ (Register, Login, UserDetails, Welcome, ThankYou)
# backend  Express + SQLite API
>server.js
> config/db.js        
> middleware/authMiddleware.js
> models/ (userModel.js, userDetailsModel.js)
> controllers/ (authController.js, userDetailsController.js)
> routes/ (authRoutes.js, userDetailsRoutes.js)

> Flow
1. Register Page — Validates Full Name, Email (`@example.com` or `@gmail.com`), Password, and Confirm Password, calls `POST /api/auth/register`, and routes to Login.
2. Login Page — Calls `POST /api/auth/login` to verify credentials against SQLite (`users` table) and routes to User Details.
3. User Details Page — Includes the `USER PORTFOLIO` navbar with user menu, validates Age (> 18), Phone Number (10 digits), Gender, City, and Hobbies, saves them to SQLite (`user_details` table via `POST /api/user-details`), and routes to Welcome.
4. *Welcome Page — Fetches sample user records from `https://jsonplaceholder.typicode.com/users` using Axios and renders them in a table (ID, Name, Username, Email, Phone, City). Clicking 'Continue to Thank You' routes to Thank You.
5. Thank You Page — Displays a personalized confirmation message with 'User Details' and 'Logout Application' (`POST /api/auth/logout`) buttons.

> Run Locally
Open two terminals:

> Terminal 1 — Backend (Express + SQLite on port 5000):**
powershell:
cd backend
npm install
npm start

> Terminal 2 — Frontend (React + Vite on port 5173):
powershell:
cd frontend
npm install
npm run dev
