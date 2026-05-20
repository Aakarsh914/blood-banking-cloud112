# Blood Banking Via Cloud Computing

Starter monorepo for a cloud-based blood banking platform connecting donors and hospitals.

## Stack
- Frontend: React (Vite)
- Backend: Node.js + Express
- Database: SQLite (default) or PostgreSQL/Supabase
- Notifications: AWS SNS-ready placeholders

## Quick Start
1. Use default SQLite in `backend/.env`:
   - `DATABASE_URL=sqlite:./data/bloodbank.db`
2. Install dependencies:
   - `cd backend && npm install`
   - `cd ../frontend && npm install`
3. Set up database (schema + demo seed):
   - `cd ../backend`
   - `npm run db:setup`
4. Start backend:
   - `npm run dev`
5. Start frontend in a new terminal:
   - `cd ../frontend`
   - `npm run dev`
6. Open `http://localhost:5173`.

## Direct Start (Windows)
- Double-click `start-project.bat` from project root, or run:
  - `start-project.bat`
- It will:
  - run DB setup
  - open backend terminal (`npm run dev`)
  - open frontend terminal (`npm run dev`)

## No-DB-Install Mode (SQLite)
- This project now runs without PostgreSQL by default.
- `npm run db:setup` creates `backend/data/bloodbank.db` and inserts demo records.

## Supabase Database Setup (Cloud)
1. Create a project on [Supabase](https://supabase.com/).
2. Open `Project Settings -> Database -> Connection string`.
3. Copy the **Transaction pooler** URI and place it in `backend/.env`:
   - `DATABASE_URL=postgresql://postgres.<project-ref>:<password>@aws-0-<region>.pooler.supabase.com:6543/postgres`
4. Run setup:
   - `cd backend`
   - `npm run db:setup`
5. Start apps:
   - Backend: `npm run dev`
   - Frontend: `cd ../frontend && npm run dev`

Notes:
- SSL is auto-enabled by backend code when `DATABASE_URL` includes `supabase.co`.
- If port `6543` fails on your network, use the direct connection string (`5432`) from Supabase.

## Initial Features Included
- Role-ready API layout (auth, inventory, requests)
- Real-time-ready inventory endpoints
- Blood request creation and status update endpoints
- Frontend dashboard with API integration

## Next Steps
- Add JWT auth and role middleware enforcement
- Integrate SNS notifications for low-stock alerts
- Deploy backend on EC2/ECS and frontend on S3 + CloudFront
