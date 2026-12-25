# CookShelf - Full-Stack Recipe Browsing & Management App
 
CookShelf is a full-stack MERN web application built for the Web Applications Programming and Engineering (WAPE) course (Milestone 2). Building on the Milestone 1 responsive React interface, it adds a Node.js/Express/MongoDB backend with cookie-based authentication, full recipe CRUD operations, and owner-only authorization.
 
## Team Members
- **Tasneem Murad**
- **Sawsan Ahmad**
 
## Features
- **Recipe Browsing & Discovery:** Responsive grid displaying recipe cards (title, cuisine, difficulty, prep time, rating, and author) with real-time search by title, cuisine filtering, and preparation time sorting.
- **Full Recipe CRUD & Ownership:** Authenticated users can create recipes; only the recipe owner can edit or delete their recipes (enforced on both the client UI and server routes).
- **Authentication & Sessions:** Registration with `bcryptjs` password hashing, login, logout, and current-user (`/api/auth/me`) endpoints backed by `express-session` and `connect-mongo`.
- **Navigation & Error Handling:** Shared header reflecting auth state (Login/Register for guests; user greeting and Logout for authenticated users), `/about` page, and `404` handling.
 
## Tech Stack
- **Frontend:** React (hooks), React Router DOM, Vite, CSS3 (Grid & Flexbox)
- **Backend:** Node.js, Express, Mongoose, `express-session`, `connect-mongo`, `bcryptjs`, `cors`, `dotenv`
- **Database & Hosting:** MongoDB Atlas, Render (Web Service for API + Static Site for Frontend)
 
## Local Setup Instructions
 
### 1. Backend (`server/`)
1. Navigate to the server directory:
   ```bash
   cd server
2. Install dependencies:
   ```bash
   npm install
3. Create a local server/.env file(do not commit it) with the backend environment variable names listed below.
4. Start the API server:
   ```bash
   node index.js
### 2. Frontend (`client/`)
1. Navigate to the client directory:
   ```bash
   cd client
2. Install dependencies:
   ```bash
   npm install
3. Create local client/.env file if needed (do not commit it),then start Vite:
   ```bash
   npm run dev
4. Open the local URL shown in the terminal (usually http://localhost:5173).

## Environment Variables (Names Only)
 Backend (server/): MONGO_URI, PORT, CLIENT_URL, SESSION_SECRET, NODE_ENV 
 Frontend (client/): VITE_API_URL 
## Deployed URLs & Reference
GitHub Repository: https://github.com/TasneemMurad/mealboard
Deployed Front End (Render Static Site): https://cookshelf-frontend.onrender.com
Deployed API Base URL (Render Web Service): https://cookshelf-backend.onrender.com
 Submitted Commit Hash: 0bc15fa 
## Contributions Summary
 Tasneem Murad: Implemented authentication model and routes (User, /api/auth/*), requireAuth middleware, session/cookie setup in index.js, AuthContext, API-connected LoginPage/RegisterPage, header auth state, and deployment/integration support. 
 Sawsan Ahmad: Implemented Recipe schema and CRUD routes with owner checks, MongoDB Atlas setup, recipe UI integration/forms, and review/testing collaboration.

## AI Use
AI assistance is documented in AI-USE.md.
 