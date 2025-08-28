# Velvet Vogue — React + Node/Express Starter

This is a minimal full‑stack starter for the Unit 13 website:
- **Frontend:** React + Vite + Tailwind + React Router
- **Backend:** Node.js + Express + MongoDB (Mongoose)

## Quick Start

### 1) Backend
```bash
cd server
npm install
cp .env.example .env  # then edit MONGO_URI if needed
npm run dev
```
- Visit: http://localhost:4000/api/health → `{ ok: true }`

### 2) Seed demo products
```bash
npm run seed
```

### 3) Frontend
```bash
cd ../client
npm install
npm run dev
```
- Vite dev server runs on http://localhost:5173
- Ensure `VITE_API_URL=http://localhost:4000/api` is set in a `.env` file in `client/` if using a custom port.

## Project Structure
- `client/src/pages` → Home, Shop, ProductDetails, Cart, Account, Admin, Contact
- `server/src/routes/product.routes.js` → REST endpoints
- `server/scripts/seed.js` → Seeds sample products

## Notes
- CORS is configured to allow the Vite dev server origin.
- Add auth, uploads and more routes as needed for your assignment.
