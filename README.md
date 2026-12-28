# Student Management System (SMS) — MERN Stack

A full-stack Student Management System built with **MongoDB**, **Express.js**, **React**, and **Node.js**, containerized with **Docker**, and ready for deployment on **Render**.

## Tech Stack

- **Frontend:** React 19, Vite, Axios, Lucide Icons, CSS
- **Backend:** Node.js, Express.js, Mongoose, Helmet, CORS
- **Database:** MongoDB (local or MongoDB Atlas)
- **DevOps:** Docker, Docker Compose, Render (`render.yaml`)

## Project Structure

```text
MERN_Project/
├── backend/        # Express + Mongoose REST API
├── frontend/       # React + Vite SPA
├── Dockerfile      # Multi-stage production build
├── docker-compose.yml
└── render.yaml     # Render Blueprint configuration
```

## Features

- **Dashboard & Student Exam Scoreboard:** Overview KPIs, featured student profile, pass-rate tracker, and searchable/filterable exam results.
- **Students Directory:** Full CRUD, search, department/status filters, sorting, pagination, Student Detail Drawer, and **CSV Export** (`/api/students/export/csv`).
- **Branches & Subjects:** Department cards and B.Tech 2nd Year (Sem III & IV) curriculum catalog.
- **Syllabus & PDF Export:** Subject info, credits, Course Objectives, 5-unit syllabus, Course Outcomes (COs), evaluation pattern, recommended books, and **Download PDF**.
- **Analytics & Settings:** Branch distribution, dark/light theme toggle, and one-click **Load ABES Demo Data** (`/api/academics/seed-demo`).

## Quick Start (Local Development)

1. Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI`.
2. Install dependencies:
   ```bash
   npm run install:all
   ```
3. Run backend and frontend in separate terminals:
   ```bash
   npm run dev:backend
   npm run dev:frontend
   ```
4. (Optional) Seed sample students:
   ```bash
   npm run seed --prefix backend
   ```

## Run with Docker

```bash
docker compose up --build
```
The app will be available at `http://localhost:5000` with `/api/health` and `/api/students`.

## Deploy on Render

1. Push this repository to GitHub (`https://github.com/Rihan879/MERN_Project`).
2. Create a free MongoDB cluster on **MongoDB Atlas** and copy the connection string.
3. In **Render Dashboard**, click **New +** → **Blueprint** (or **Web Service**), connect `Rihan879/MERN_Project`, and Render will detect `render.yaml` / `Dockerfile`.
4. Set the `MONGO_URI` environment variable to your MongoDB Atlas URI and deploy.
