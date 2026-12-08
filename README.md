# StaffSaf

**Live App:** [https://staffsaf.vercel.app/](https://staffsaf.vercel.app/)

StaffSaf is a full-stack Human Resource Management (HRM) web application with role-based workspaces for **HR**, **Managers**, and **Employees**.

## Features

- **Role-Based Access Control (RBAC)** with distinct workspace themes and capabilities:
  - **Employee Portal:** View announcements & assigned trainings, submit leave requests, track leave history, press-and-hold daily check-in/check-out attendance, and edit profile details.
  - **HR Operations:** Full employee directory CRUD, split-panel leave inspection & approvals, audience-targeted announcements, and organization-wide attendance logs.
  - **Manager Hub:** Team leave review queue with approver attribution and training & development program management.
- **Interactive UI:** Animated navigation tab transitions, kinetic rounded-wireframe icons, interactive role-themed landing workspace art, and an interactive login/registration mascot.

## Demo Accounts

Instant quick-fill buttons are available on the [Sign In](https://staffsaf.vercel.app/login) page:

| Role | Email | Password |
| :--- | :--- | :--- |
| **HR** | `hr@staffsaf.io` | `Demo@1234` |
| **Manager** | `manager@staffsaf.io` | `Demo@1234` |
| **Employee** | `employee@staffsaf.io` | `Demo@1234` |

## Tech Stack

- **Frontend:** React 18, React Router, Vite, custom CSS design tokens
- **Backend:** Node.js, Express, JWT authentication, `bcryptjs`
- **Database:** MongoDB with Mongoose (`mongodb-memory-server` fallback for local development)
- **Deployment:** Vercel (frontend) + Railway (backend) + MongoDB Atlas

## Project Structure

```text
staffsaf/
├── client/          # React + Vite frontend
│   ├── src/
│   │   ├── api/     # Fetch API client (supports VITE_API_URL)
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── styles/
│   └── vercel.json  # SPA routing rewrites for Vercel
├── server/          # Express + Mongoose REST API
│   ├── config/      # Database connection & auto-seeding
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
└── Dockerfile       # Multi-stage container build
```

## Local Development

1. **Install dependencies**
   ```bash
   npm --prefix server install
   npm --prefix client install
   ```

2. **Configure environment** (optional — falls back to `mongodb-memory-server` locally)
   ```bash
   cp server/.env.example server/.env
   ```

3. **Run backend & frontend**
   ```bash
   # Terminal 1 (API on port 5000)
   npm --prefix server start

   # Terminal 2 (Vite dev server on port 5173)
   npm --prefix client run dev
   ```

## Production Deployment

- **Backend (Railway):** Set Root Directory to `server` with `NODE_ENV=production`, `MONGO_URI`, `JWT_SECRET`, and `CORS_ORIGIN=https://staffsaf.vercel.app`.
- **Frontend (Vercel):** Set Root Directory to `client` with `VITE_API_URL` pointing to the Railway backend URL.

