# Project Management System for Graduating Student Progress Monitoring

A full-stack web application for managing final-year undergraduate projects, enabling administrators, faculty, and students to collaborate on project proposals, phase-wise report submissions, evaluation, and progress tracking.

---

## Overview

The system streamlines the entire lifecycle of graduating student projects—from proposal submission to final evaluation. It reduces manual work, improves accuracy, and provides real-time visibility into project progress through an intelligent, AI-enhanced platform.

### Key Highlights

- **Role-based access** for Admin, Faculty, and Students
- **Phase-wise report submission** with deadlines and evaluation
- **AI Design Assistant** for real-time theme customization (dark mode, colorblind, gradients)
- **Analytics Dashboard** with interactive charts (Recharts)
- **Activity Timeline** for full audit trail
- **Smart Global Search** (Ctrl+K) across students, faculty, projects, groups
- **Real-time Notifications** for submissions, evaluations, and assignments
- **Redis caching** for performance
- **MongoDB** for flexible data storage

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 19, Vite 7, Tailwind CSS 4, React Router 7, Axios, Recharts, Lucide React |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Mongoose ODM) |
| **Cache** | Redis (ioredis) |
| **Auth** | JWT (HTTP-only cookies), bcryptjs |
| **File Upload** | Multer |
| **Email** | Nodemailer |

---

## Project Structure

```
Project-Management-System-for-Graduating-Student-Progress-Monitoring-main/
├── backend/
│   ├── config/          # DB, Redis config
│   ├── controllers/     # auth, admin, faculty, student, ai, notification, analytics
│   ├── middleware/      # auth, authorization
│   ├── models/          # User, Project, Group, Phase, Report, Notification, ActivityLog
│   ├── routes/          # API routes
│   ├── uploads/         # Uploaded PDFs
│   ├── server.js
│   └── seed.js          # Database seeding
├── frontend/
│   ├── src/
│   │   ├── components/  # Auth, Admin, Faculty, Student, AI, Layout
│   │   ├── context/     # AuthContext, ThemeContext
│   │   ├── services/    # API client
│   │   └── App.jsx
│   └── package.json
└── README.md
```

---

## Features by Role

### Admin
- Dashboard with stats (students, faculty, projects, groups, phases)
- **Analytics Dashboard** – Submission timeline, grade distribution, department-wise students, phase progress, upcoming deadlines
- **Activity Timeline** – Filterable audit log of all system actions
- Manage students (add, import CSV, delete)
- Manage faculty
- Manage project titles (CRUD)
- Create groups (batches) with students and faculty (max 4 students per group)
- Create phases with deadlines and sample documents
- Auto-seeding of default admin on first run

### Faculty
- View assigned batches
- View phases and sample documents
- Evaluate student reports (marks, feedback, file upload)
- Marks auto-finalize after deadline
- Notifications when students submit reports

### Student
- View assigned project and group
- Phase-wise report submission (PDF)
- View marks and feedback per phase
- Notifications when reports are evaluated

### All Users
- **AI Design Assistant** – Change themes (dark, ocean, sunset, rose), colorblind modes, glassmorphism
- **Global Search** (Ctrl+K) – Search students, faculty, projects, groups
- **Notification Bell** – Real-time alerts with mark-as-read
- Responsive UI with sky blue & brown gradient theme

---

## Prerequisites

- **Node.js** 18+ 
- **MongoDB** (local or Atlas)
- **Redis** (optional; app runs without it)

---

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd Project-Management-System-for-Graduating-Student-Progress-Monitoring-main
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create `.env` in `backend/`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pms
JWT_SECRET=your-secret-key
JWT_EXPIRE=7d

# Optional: Redis
REDIS_URL=redis://localhost:6379

# Optional: Email (for forgot password)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

### 3. Frontend setup

```bash
cd frontend
npm install
```

### 4. Seed the database (optional)

```bash
cd backend
node seed.js
```

This creates:
- Admin, 4 faculty, 16 students
- 5 projects, 4 groups, 25 phases
- Sample data for testing

---

## Running the Application

### Development

**Terminal 1 – Backend:**
```bash
cd backend
npm run dev
# or: node server.js
```

**Terminal 2 – Frontend:**
```bash
cd frontend
npm run dev
```

- Backend: http://localhost:5000  
- Frontend: http://localhost:5173  

### Production

```bash
cd frontend && npm run build
cd ../backend && npm start
```

Serve the `frontend/dist` folder with a static server or configure your backend to serve it.

---

## Default Login Credentials

| Role   | Email          | Password   |
|--------|----------------|------------|
| Admin  | admin@pms.com  | admin123   |
| Faculty| priya@pms.com   | faculty123 |
| Student| aarav@pms.com  | student123 |

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| **Auth** | | |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Current user |
| POST | `/api/auth/forgot-password` | Request password reset |
| **Admin** | | |
| GET | `/api/admin/dashboard` | Dashboard stats |
| GET/POST | `/api/admin/students` | List / add students |
| POST | `/api/admin/students/import` | Import CSV |
| GET/POST | `/api/admin/faculty` | List / add faculty |
| GET/POST | `/api/admin/projects` | List / add projects |
| GET/POST | `/api/admin/groups` | List / create groups |
| GET/POST | `/api/admin/phases` | List / add phases |
| **Faculty** | | |
| GET | `/api/faculty/dashboard` | Faculty stats |
| GET | `/api/faculty/batches` | Assigned batches |
| GET | `/api/faculty/reports/:phaseId` | Reports by phase |
| PUT | `/api/faculty/reports/:id/evaluate` | Evaluate report |
| **Student** | | |
| GET | `/api/student/dashboard` | Student stats |
| GET | `/api/student/group` | Assigned group |
| POST | `/api/student/reports` | Submit report |
| GET | `/api/student/marks` | View marks |
| **AI** | | |
| POST | `/api/ai/command` | Theme/effect commands |
| **Notifications** | | |
| GET | `/api/notifications` | Get notifications |
| PUT | `/api/notifications/:id/read` | Mark read |
| PUT | `/api/notifications/read-all` | Mark all read |
| **Analytics** | | |
| GET | `/api/analytics/dashboard` | Analytics data (admin) |
| GET | `/api/analytics/activity` | Activity log (admin) |
| GET | `/api/analytics/search?q=` | Global search |

---

## Standout Features (Resume Highlights)

1. **AI Design Assistant** – NLP-based theme switching, colorblind modes, component discovery  
2. **Analytics Dashboard** – Recharts-based charts (submission timeline, grade distribution, department stats)  
3. **Activity Timeline** – Full audit log with filters and pagination  
4. **Smart Global Search** – Ctrl+K search across all entities with debouncing  
5. **Real-time Notifications** – Event-driven alerts with read/unread state  
6. **Redis Caching** – Cache invalidation for list endpoints  
7. **Role-based Architecture** – Clean separation of Admin, Faculty, Student flows  

---

## License

MIT
