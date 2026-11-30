#  CookShelf - Recipe Browsing App
 
CookShelf is a responsive React web application built as part of the Web Applications Programming and Engineering (WAPE) course (Milestone 1). It allows users to browse, search, filter, and sort recipes seamlessly across desktop and mobile devices. Recipes come from a local mock data file; there is no backend in this milestone.
 
## Team Members
- **Tasneem Murad**
- **Sawsan Ahmad**
 
## Features (Milestone 1)
- **Recipe Browsing Grid:** Responsive card layout displaying recipe images, titles, cuisine types, difficulty levels, prep times, ratings, and authors.
- **Search & Filter Controls:** Real-time search by recipe title, filtering by cuisine, and sorting by preparation time (shortest/longest first). Search/filter and sort work together on the same result set.
- **Navigation & Routing:** Client-side routing using `react-router-dom` with a shared header and active link highlighting (`/`, `/login`, `/register`, `/about`).
- **Authentication UI (placeholders):** `Login` and `Register` forms with controlled inputs, basic validation, confirmation views, and a back arrow to return to the home page. The Login page also includes a "Forgot Password" notice. These are front-end placeholders only; real authentication will be implemented in Milestone 2.
- **About Page:** Overview of the application and development team.
 
## Tech Stack
- **Frontend:** React (functional components and hooks), React Router DOM, Vite, CSS3 (Grid & Flexbox)
 
## Mock Data
15 recipes are stored in `src/mockData.js` (fields: `id`, `title`, `cuisine`, `description`, `difficulty`, `prepTime`, `rating`, `ingredients`, `authorName`, `imageUrl`) and loaded into React state.
 
## How to Run Locally
1. Navigate to the client directory:
   bash
   cd client

2. Install dependencies:
   bash
   npm install
   
3. Start the development server:
   bash
   npm run dev

4. Open the local URL shown in the terminal (usually `http://localhost:5173`).
 
## Links
- **GitHub Repository:** https://github.com/TasneemMurad/mealboard
- **Deployed Front End (Render Static Site):** https://mealboard.onrender.com
 
## AI Use
Significant AI-assisted work is declared in [AI-USE.md](./AI-USE.md).
 
