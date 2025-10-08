# BookSwap Marketplace (Level 2) - Starter MERN App

## What this contains
- `server/` - Express + Mongoose backend with JWT auth, book posting, and request endpoints.
- `client/` - Minimal React (Vite) frontend skeleton with auth and basic pages.
- `.env.example` files and instructions.

## How to run (locally)
1. Install dependencies for server and client:
   - `cd server && npm install`
   - `cd ../client && npm install`
2. Create a `.env` file in `server/` using `server/.env.example` and set values.
3. Start backend: `cd server && npm run dev`
4. Start frontend: `cd client && npm run dev`
5. Open the frontend URL printed by Vite (usually http://localhost:5173)

This is a starter scaffold for the assessment. Image upload uses Cloudinary if you set CLOUDINARY_URL.
