# Bridge — MERN Job Portal

A full-stack job portal connecting job seekers and recruiters, built with
MongoDB, Express, React (Vite), and Node.js.

## Features

- **Authentication** — JWT-based register/login for job seekers and recruiters (role selected at signup); a separate admin role is seeded manually.
- **Job seeker profile** — headline, phone, location, skills, education, and work experience.
- **Resume management** — upload/replace a PDF/DOC/DOCX resume (required before applying).
- **Recruiter profile** — company name, industry, website, description, location.
- **Job management** — recruiters create, edit, close/reopen, and delete postings.
- **Job search** — keyword search across title, company, and skills.
- **Job filters** — location, job type, and experience range.
- **Job application** — one-click apply with an optional note to the recruiter.
- **Application tracking** — status pipeline (Applied → Shortlisted → Selected/Rejected), visualized as a "rail" on both seeker and recruiter dashboards.
- **Recruiter dashboard** — job/applicant counts, quick links to post and manage jobs.
- **Job seeker dashboard** — application status summary and recent activity.
- **Admin module** — manage (deactivate/delete) users, remove any job posting, platform-wide stats.

## Project structure

```
job-portal/
├── backend/           Express API (MongoDB via Mongoose, JWT auth, Multer uploads)
└── frontend/           React app (Vite, React Router, Tailwind CSS)
```

## Prerequisites

- Node.js 18+
- A MongoDB instance (local `mongod`, or a free MongoDB Atlas cluster)

## 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and set:

- `MONGO_URI` — your MongoDB connection string
- `JWT_SECRET` — any long random string

Start the API:

```bash
npm run dev      # requires nodemon (installed as a dev dependency)
# or
npm start
```

The API runs at `http://localhost:5000` by default. Health check: `GET /api/health`.

### Create the first admin account

```bash
node seedAdmin.js
```

This creates an admin using `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env` if set,
otherwise defaults to `admin@jobportal.com` / `Admin@12345`. **Change the password
after first login** — there's no UI for this yet, so update it directly in MongoDB
or extend the API.

## 2. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173` and expects the API at
`http://localhost:5000/api` by default. To point elsewhere, create a
`.env` file in `frontend/` with:

```
VITE_API_URL=http://your-api-host:5000/api
```

## Core API endpoints

| Method | Route | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET  | `/api/jobseeker/profile` | Job seeker |
| PUT  | `/api/jobseeker/profile` | Job seeker |
| POST | `/api/jobseeker/resume` | Job seeker |
| GET  | `/api/recruiter/profile` | Recruiter |
| PUT  | `/api/recruiter/profile` | Recruiter |
| GET  | `/api/recruiter/dashboard` | Recruiter |
| GET  | `/api/jobs` | Public (search/filter via query params) |
| GET  | `/api/jobs/:id` | Public |
| POST | `/api/jobs` | Recruiter |
| PUT  | `/api/jobs/:id` | Recruiter (owner) |
| DELETE | `/api/jobs/:id` | Recruiter (owner) / Admin |
| GET  | `/api/jobs/recruiter/mine` | Recruiter |
| POST | `/api/applications/:jobId` | Job seeker |
| GET  | `/api/applications/mine` | Job seeker |
| GET  | `/api/applications/job/:jobId` | Recruiter (owner) / Admin |
| PUT  | `/api/applications/:id/status` | Recruiter (owner) / Admin |
| GET  | `/api/admin/users` | Admin |
| PUT  | `/api/admin/users/:id/toggle-active` | Admin |
| DELETE | `/api/admin/users/:id` | Admin |
| GET  | `/api/admin/jobs` | Admin |
| DELETE | `/api/admin/jobs/:id` | Admin |
| GET  | `/api/admin/stats` | Admin |

## Notes for production

- Resumes are stored on local disk under `backend/uploads/resumes` — swap for
  S3 or similar before deploying anywhere without a persistent filesystem.
- Add rate limiting and input validation (e.g. `express-validator`) before
  going live.
- Set `CLIENT_URL` in the backend `.env` to your deployed frontend origin for CORS.
