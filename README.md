# StaffSaf HRM

A full-stack, role-based Human Resource Management (HRM) platform built with **React (Vite)**, **Node.js / Express**, and **MongoDB (Mongoose)**.

## Features

- **Role-Based Access Control (RBAC)** with JWT authentication (`HR`, `Manager`, `Employee`).
- **Employee Portal (`/employee`)**: Announcements & assigned trainings feed, leave application & status history, daily check-in / check-out attendance tracking with weekly trend chart, and self-service profile updates.
- **HR Workspace (`/hr`)**: Leave approvals with split inspection panel, Employee directory CRUD drawer, audience-targeted announcements manager, and organization-wide attendance summary.
- **Manager Hub (`/manager`)**: Team leave approvals and Training & Development program CRUD with multi-employee assignment.
- **Dual Theme**: Toggleable **Finnova Light** and **Helios Dark** modes.

## Project Structure

```text
staffsaf/
├── client/          # React + Vite frontend
└── server/          # Express + Mongoose MVC backend
```

## Getting Started

### 1. Backend
```bash
cd server
cp .env.example .env
npm install
npm start
```
> If a local MongoDB instance is not running at `MONGO_URI`, the server automatically falls back to `mongodb-memory-server` and seeds demo data.

### 2. Frontend
```bash
cd client
npm install
npm run dev
```

## Demo Accounts
All seeded demo accounts use the password `Demo@1234`:
- **HR**: `hr@staffsaf.io`
- **Manager**: `manager@staffsaf.io`
- **Employee**: `employee@staffsaf.io`

# Staffsaf
