# Student Management System (SMS) — MERN Stack

A full-stack Student Management System built with **MongoDB**, **Express.js**, **React**, and **Node.js**, containerized with **Docker**, tested with **GitHub Actions CI**, and deployed on **Render**.

- **Live Website:** https://mern-project-v2iz.onrender.com
- **Health Check:** https://mern-project-v2iz.onrender.com/api/health
- **Repository:** https://github.com/Rihan879/MERN_Project

## Tech Stack

- **Frontend:** React 19, Vite, Axios, jsPDF, Lucide Icons, CSS (Dark/Light Theme)
- **Backend:** Node.js, Express.js, Mongoose, Helmet, CORS
- **Database:** MongoDB (Local or MongoDB Atlas)
- **DevOps:** Docker, Docker Compose, GitHub Actions CI, Render (`render.yaml`)

## Features

- **Dashboard & Student Exam Scoreboard:** Overview KPIs, featured student profile, pass-rate & attendance tracker, Notice Board, and searchable/filterable exam results.
- **Students Directory:** Full CRUD, search, department/status filters, sorting, pagination, Student Detail Drawer, and **CSV Export** (`/api/students/export/csv`).
- **Branches & Subjects:** Department cards and ABES B.Tech 2nd Year (Sem III & IV) curriculum catalog.
- **Syllabus & PDF Export:** Subject info, credits, Course Objectives, 5-unit syllabus, Course Outcomes (COs), evaluation pattern, recommended books, and **Download PDF**.
- **Analytics & Settings:** Branch distribution, dark/light theme toggle, and one-click **Load ABES Demo Data** (`/api/academics/seed-demo`).

## Project Structure

```text
MERN_Project/
├── .github/workflows/ci.yml   # GitHub Actions CI (backend tests + frontend build)
├── backend/                   # Express + Mongoose REST API
├── frontend/                  # React + Vite SPA
├── Dockerfile                 # Multi-stage production build
├── docker-compose.yml
└── render.yaml                # Render Blueprint configuration
```

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Example |
| :--- | :--- | :--- |
| `PORT` | Express server port | `5000` |
| `NODE_ENV` | Runtime environment | `development` / `production` |
| `MONGO_URI` | MongoDB local or Atlas URI | `mongodb://127.0.0.1:27017/student_management` |
| `CORS_ORIGIN` | Allowed frontend origin | `http://localhost:5173` |

### Frontend (`frontend/.env`, optional)

| Variable | Description | Example |
| :--- | :--- | :--- |
| `VITE_API_URL` | API base URL | `/api` |

## Quick Start (Local Development)

1. Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI`.
2. Install dependencies:
   ```bash
   npm run install:all
   ```
3. Seed sample students and ABES CSE syllabus data:
   ```bash
   npm run seed --prefix backend
   npm run seed:academics --prefix backend
   ```
4. Run backend and frontend in separate terminals:
   ```bash
   npm run dev:backend
   npm run dev:frontend
   ```
5. Run backend unit tests and frontend production build:
   ```bash
   npm test --prefix backend
   npm run build --prefix frontend
   ```

## API Endpoints

- `GET /api/health` — Service health check
- `GET /api/students`, `POST /api/students`, `PUT /api/students/:id`, `DELETE /api/students/:id`
- `GET /api/students/stats`, `GET /api/students/export/csv`
- `GET /api/academics/branches`, `GET /api/academics/subjects`, `GET /api/academics/scores`
- `GET /api/academics/attendance`, `POST /api/academics/attendance`, `GET /api/academics/notices`, `POST /api/academics/notices`
- `POST /api/academics/scores`, `DELETE /api/academics/scores/:id`, `POST /api/academics/seed-demo`

## Run with Docker

```bash
docker compose up --build
```
The app will be available at `http://localhost:5000`.

## Deploy on Render

1. Push this repository to GitHub (`https://github.com/Rihan879/MERN_Project`).
2. Create a free MongoDB cluster on **MongoDB Atlas** and copy the connection string.
3. In **Render Dashboard**, click **New +** → **Blueprint** (or **Web Service**), connect `Rihan879/MERN_Project`, and Render will detect `render.yaml` / `Dockerfile`.
4. Set `MONGO_URI` to your MongoDB Atlas URI and deploy.
5. Once live, open **Settings → Load ABES Demo Data** in the web UI to populate initial records.
