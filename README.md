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

## Quick Start (Local Development)

1. Configure `backend/.env` based on `backend/.env.example`.
2. Install dependencies and run both servers:
   ```bash
   npm run install:all
   npm run dev
   ```
