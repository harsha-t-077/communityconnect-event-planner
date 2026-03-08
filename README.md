# CommunityConnect – Community Event Planner App

CommunityConnect is a full-stack platform for organizing community volunteering events like Blood Donation Camps, Tree Plantation Drives, and more.

## Tech Stack
- **Frontend:** React, Tailwind CSS, Lucide Icons, React Router
- **Backend:** Node.js, Express, MongoDB, JWT
- **Auth:** Custom JWT Authentication

## Run with Docker (Recommended if you don't have MongoDB)

If you have Docker installed, you can start the entire stack (Database, Backend, Frontend) with one command:

1.  Open terminal in project root.
2.  Run: `docker compose up --build`
3.  Backend will be at `http://localhost:5000`
4.  Frontend will be at `http://localhost:5173`

## Setup Instructions (Manual)
1. Navigate to the `backend` folder: `cd backend`
2. Install dependencies: `npm install`
3. Create a `.env` file (copied from `.env` in this repo if available) or set:
   - `PORT=5000`
   - `MONGODB_URI=your_mongodb_uri`
   - `JWT_SECRET=your_secret_key`
4. Start the server: `npm start` (or `node server.js`)

### Frontend
1. Navigate to the `frontend` folder: `cd frontend`
2. Install dependencies: `npm install`
3. Start the React app: `npm run dev`

## Core Features
- User Auth (Register/Login)
- Event CRUD (Create, Read, Update, Delete)
- RSVP System (Join/Cancel)
- Search & Filter by Title, Category, and Date
- Responsive modern UI design
