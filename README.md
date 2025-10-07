~# Symptom Checker App

This is a MERN mini-project: Symptom Checker App.

Overview
- Backend: Node.js + Express + MongoDB (Mongoose)
- Frontend: React + Bootstrap
- Authentication: JWT

Structure
- `server/` - Express backend, models, routes, seed script
- `client/` - React frontend

Quick start

1. Start MongoDB (e.g., mongod for a local server).
2. Server
	- cd server
	- npm install
	- copy `.env.example` to `.env` and set values
	- npm run seed   # seeds sample symptoms
	- npm run dev    # starts server on PORT (default 5000)
3. Client
	- cd client
	- npm install
	- npm start      # starts frontend on http://localhost:3000

API endpoints
- POST /api/auth/register
- POST /api/auth/login
- POST /api/symptoms/check (requires Authorization: Bearer <token>)
- GET  /api/user/history (requires Authorization)

Requirements coverage
- Project description: Implemented (symptom input, suggestions, doctor warning, history) - Done
- Tech stack: MongoDB, Express, Node.js, React, JWT - Done
- DB schemas: `User`, `Symptom` - Done
- Backend APIs: register, login, check, history - Done
- Frontend pages: Login, Register, Symptom Input, Results, History - Done
- Extra: Bootstrap UI and seed data - Done

See `server/README.md` and `client/README.md` for more details.