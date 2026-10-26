# Cyber-Minimalist Full-Stack Developer Portfolio

A production-ready, editorial cyber-minimalist personal developer portfolio designed for an intermediate-level developer. Built with a decoupled frontend and backend architecture, real database models, authenticated admin console, and independent deployment configurations.

![Tech Stack](https://img.shields.io/badge/Stack-React%20%7C%20Node.js%20%7C%20Express%20%7C%20MongoDB%20%7C%20TailwindCSS-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue.svg)

---

## Table of Contents

1. [Architecture Overview](#1-architecture-overview)
2. [Visual Design System](#2-visual-design-system)
3. [Technology Stack](#3-technology-stack)
4. [Project Structure](#4-project-structure)
5. [Local Development Setup](#5-local-development-setup)
6. [Database Setup & Seeding Guide](#6-database-setup--seeding-guide)
7. [Environment Variables Reference](#7-environment-variables-reference)
8. [API Endpoint Documentation](#8-api-endpoint-documentation)
9. [Admin Management Console](#9-admin-management-console)
10. [Deployment Guide: Frontend (Vercel / Netlify)](#10-deployment-guide-frontend-vercel--netlify)
11. [Deployment Guide: Backend (Render / Railway)](#11-deployment-guide-backend-render--railway)
12. [Automated Testing & Verification Results](#12-automated-testing--verification-results)
13. [Customization & Personalization Guide](#13-customization--personalization-guide)

---

## 1. Architecture Overview

The system is architected as two decoupled applications maintained in a clean monorepo:
- **`client/`**: React 18 SPA bundled with Vite, styled with Tailwind CSS, animated with Motion for React (`framer-motion`), routed with React Router v6, and communicating with the backend via a centralized API wrapper with graceful offline fallback resilience.
- **`server/`**: Node.js & Express REST API with Mongoose ORM, rate limiting, Helmet security headers, CORS allowlisting, input validation & sanitization, anti-spam honeypot detection, JWT authentication, and automated database seeding.

```
┌─────────────────────────────────┐           ┌─────────────────────────────────┐
│     Client (React + Vite)       │           │     Server (Express REST API)   │
│  - Cyber-minimalist dark UI     │   HTTPS   │  - Helmet + Rate Limiter        │
│  - Terminal boot hero           │ ────────> │  - Input sanitization           │
│  - Dynamic project filtering    │  REST API │  - JWT Auth Guard               │
│  - Verified contact submissions │ <──────── │  - Mongoose Document Models     │
│  - Admin management panel       │           │  - In-Memory Fallback Cache     │
└─────────────────────────────────┘           └────────────────┬────────────────┘
                                                               │
                                                               ▼
                                              ┌─────────────────────────────────┐
                                              │      MongoDB Atlas / Local      │
                                              │  - Projects Collection          │
                                              │  - Contact Messages Collection  │
                                              │  - Admin Users Collection       │
                                              └─────────────────────────────────┘
```

---

## 2. Visual Design System

The visual language follows an **editorial cyber-minimalist** philosophy:

| Token | Hex Value | Usage |
|---|---|---|
| **Main Background** | `#0B0D0C` | Primary application canvas, prevents white flash |
| **Surface Background** | `#111512` | Cards, hero terminal, modal panels |
| **Elevated Surface** | `#161B18` | Badges, hovered interactive controls |
| **Border Subtle** | `#252C26` | Thin geometric borders, grid outlines |
| **Border Hover** | `#39443A` | Highlighted borders on interactive focus |
| **Lime Accent** | `#B7F36B` | Buttons, active routes, status indicators, small glows |
| **Primary Text** | `#F1F4EE` | Headings, emphasized labels, high contrast readable text |
| **Muted Text** | `#9BA49B` | Paragraphs, descriptions, secondary metadata |
| **Subtle Text** | `#616D62` | Monospaced tags, system timestamps, line numbers |

### Typography
- **Headings & Body**: `Manrope` (Clean, geometric, modern sans-serif)
- **Terminal, Code, Labels**: `DM Mono` (Monospaced, technical precision)

### Motion & Interactions
- Accessible, non-blocking terminal boot sequence (`$ whoami`, `$ loading portfolio...`, `$ status: ready`) with automatic skip option and `prefers-reduced-motion` compliance.
- Restrained 200–300ms page transitions and hover glow elevations.
- Confetti celebration upon verified contact form submission.

---

## 3. Technology Stack

### Frontend
- **React 18** with **Vite 6**
- **React Router v6** (Nested routes, direct refresh support via rewrites)
- **Tailwind CSS v3** (Custom cyber-minimalist design tokens)
- **Framer Motion** (Component animations & page transitions)
- **Lucide React** (Clean, minimalist iconography)
- **Canvas Confetti** (User submission feedback)

### Backend
- **Node.js** (v18+) & **Express.js** (v4.21)
- **MongoDB** with **Mongoose** (v8.9)
- **Bcrypt.js** (Password hashing)
- **JSON Web Tokens (JWT)** (Stateless admin authentication)
- **Helmet** (HTTP security headers)
- **Express Rate Limit** (DDoS and brute-force mitigation)
- **Validator** (Input sanitization and email validation)
- **Morgan** (HTTP request logging)

---

## 4. Project Structure

```
Portfolio/
├── package.json               # Root convenience scripts
├── .gitignore                 # Universal gitignore (secrets, node_modules, dist)
│
├── client/                    # React Vite Frontend Application
│   ├── index.html             # HTML entry with font preconnections
│   ├── package.json           # Frontend dependencies & scripts
│   ├── vite.config.js         # Vite configuration with /api reverse proxy
│   ├── tailwind.config.js     # Cyber-minimalist design tokens
│   ├── postcss.config.js      # PostCSS config
│   ├── vercel.json            # SPA rewrite rules for Vercel
│   ├── .env.example           # Frontend environment example
│   ├── .env                   # Local frontend environment variables
│   ├── public/
│   │   └── _redirects         # SPA rewrite rules for Netlify
│   └── src/
│       ├── main.jsx           # React DOM root entry
│       ├── App.jsx            # Layout, routing, and page transitions
│       ├── styles/
│       │   └── index.css      # Tailwind directives & cyber grid patterns
│       ├── data/
│       │   ├── profileConfig.js     # Centralized developer details (Editable)
│       │   ├── skillsData.js        # Grouped technical skills dataset
│       │   └── fallbackProjects.js  # Offline resilient projects dataset
│       ├── services/
│       │   ├── api.js               # Centralized fetch wrapper
│       │   ├── projectService.js    # Public & admin project API client
│       │   ├── contactService.js    # Contact submission & admin inbox client
│       │   └── authService.js       # Admin JWT storage & authentication
│       ├── components/
│       │   ├── common/        # Button, Badge, AmbientBackground, PageHeader, ScrollToTop
│       │   ├── navigation/    # Navbar (responsive + mobile menu), Footer
│       │   ├── hero/          # TerminalHero, boot sequence, geometric visuals
│       │   ├── projects/      # ProjectCard, tags, image previews
│       │   ├── skills/        # SkillCategoryCard with concise descriptions
│       │   ├── contact/       # ContactForm with client validation & honeypot
│       │   └── admin/         # ProjectModal (create/edit projects)
│       └── pages/
│           ├── HomePage.jsx          # Terminal hero, previews, featured projects, CTA
│           ├── AboutPage.jsx         # Extended bio, education & experience timeline
│           ├── SkillsPage.jsx        # Categorized skills with interactive filters
│           ├── ProjectsPage.jsx      # All projects, category tabs, title search
│           ├── ProjectDetailPage.jsx # Full project deep dive by slug
│           ├── ContactPage.jsx       # Contact form, direct socials, response times
│           ├── NotFoundPage.jsx      # Terminal-style 404 page
│           └── admin/
│               ├── AdminLoginPage.jsx     # Admin authentication portal
│               └── AdminDashboardPage.jsx # Project manager & contact message inbox
│
└── server/                    # Node.js + Express REST API Application
    ├── package.json           # Backend dependencies & scripts
    ├── test-api.js            # Automated 10-point test suite
    ├── render.yaml            # Render Infrastructure as Code definition
    ├── Procfile               # Cloud deployment process definition
    ├── .env.example           # Backend environment template
    ├── .env                   # Local backend environment variables
    └── src/
        ├── app.js             # Express app, middleware pipeline, route registration
        ├── server.js          # HTTP server listener, host 0.0.0.0 binding
        ├── config/
        │   └── db.js          # MongoDB connection handler with in-memory fallback
        ├── models/
        │   ├── Project.js        # Mongoose project schema
        │   ├── ContactMessage.js # Mongoose contact submission schema
        │   └── AdminUser.js      # Mongoose admin authentication schema
        ├── data/
        │   └── seedProjects.js   # Realistic placeholder projects dataset
        ├── utils/
        │   └── inMemoryStore.js  # Development resilience cache
        ├── middleware/
        │   ├── authMiddleware.js # JWT verification guard
        │   ├── rateLimiter.js    # Global, contact, and auth rate limits
        │   └── errorHandler.js   # 404 and centralized error handler
        ├── controllers/
        │   ├── authController.js    # Admin login, logout, profile
        │   ├── projectController.js # Public project queries + admin CRUD
        │   └── contactController.js # Contact form submission + admin inbox
        ├── routes/
        │   ├── healthRoutes.js   # /api/health status check
        │   ├── projectRoutes.js  # /api/projects public endpoints
        │   ├── contactRoutes.js  # /api/contact public endpoint
        │   └── adminRoutes.js    # /api/admin protected endpoints
        └── scripts/
            └── seed.js           # Database population script
```

---

## 5. Local Development Setup

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Git**

### Installation

1. **Clone or navigate to the workspace directory**:
   ```bash
   cd Portfolio
   ```

2. **Install backend dependencies**:
   ```bash
   cd server
   npm install
   ```

3. **Install frontend dependencies**:
   ```bash
   cd ../client
   npm install
   ```

### Running the Application

You can start the backend and frontend in separate terminal windows:

**Terminal 1 — Backend API Server**:
```bash
cd server
npm run dev
# Starts on http://localhost:5000
```

**Terminal 2 — Frontend Client**:
```bash
cd client
npm run dev
# Starts on http://localhost:5173
```

Open `http://localhost:5173` in your browser. The Vite development server automatically proxies `/api` requests to `http://localhost:5000`.

---

## 6. Database Setup & Seeding Guide

### Option A: MongoDB Atlas (Cloud — Recommended for Production)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a free shared cluster (e.g. M0 tier).
3. Under **Database Access**, create a database user (e.g., `portfolio_user`) and a secure password.
4. Under **Network Access**, click **Add IP Address** and choose `0.0.0.0/0` (Allow Access from Anywhere) to permit connections from serverless hosting like Render.
5. In your cluster dashboard, click **Connect** -> **Drivers** -> **Node.js** to obtain your connection URI:
   ```
   mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/portfolio?retryWrites=true&w=majority
   ```
6. Update `server/.env` with your URI:
   ```env
   MONGODB_URI=mongodb+srv://portfolio_user:yourPassword@cluster0.abcde.mongodb.net/portfolio?retryWrites=true&w=majority
   ```

### Option B: Local MongoDB
If you have a local MongoDB daemon running:
```env
MONGODB_URI=mongodb://localhost:27017/portfolio
```

### Option C: Instant Fallback (No MongoDB Required for Local Testing)
If `MONGODB_URI` is not reachable, the server gracefully activates its built-in in-memory fallback cache. All endpoints, project querying, contact submissions, and admin authentication will function immediately without throwing connection exceptions.

### Running the Seed Script
To populate the database with default projects and create the initial admin user:
```bash
cd server
npm run seed
```

This reads from `server/src/data/seedProjects.js` and creates the administrator account specified in your `.env`:
- **Default Admin Email**: `admin@portfolio.local`
- **Default Admin Password**: `AdminSecurePass123!`

---

## 7. Environment Variables Reference

### Frontend (`client/.env`)

| Variable | Description | Default |
|---|---|---|
| `VITE_API_URL` | Base URL of the Express backend REST API | `http://localhost:5000/api` |

> In production (e.g. Vercel), set `VITE_API_URL` to your live backend domain: `https://your-backend.onrender.com/api`.

### Backend (`server/.env`)

| Variable | Description | Default |
|---|---|---|
| `PORT` | Port the Express server listens on | `5000` |
| `NODE_ENV` | Runtime environment (`development` or `production`) | `development` |
| `MONGODB_URI` | MongoDB Atlas or local connection string | `mongodb://localhost:27017/portfolio` |
| `CLIENT_URL` | Allowed origin(s) for CORS (comma-separated for multiples) | `http://localhost:5173` |
| `JWT_SECRET` | Cryptographic secret for signing admin session tokens | `dev_jwt_secret_key_portfolio_2026_secure` |
| `JWT_EXPIRES_IN` | Token duration | `7d` |
| `ADMIN_EMAIL` | Administrator login email address | `admin@portfolio.local` |
| `ADMIN_PASSWORD` | Administrator initial password (used during seeding) | `AdminSecurePass123!` |

---

## 8. API Endpoint Documentation

### Public Endpoints

#### 1. System Health
- **Endpoint**: `GET /api/health`
- **Description**: Returns API uptime, status, and active database mode.
- **Response `200`**:
  ```json
  {
    "status": "ok",
    "timestamp": "2026-10-26T15:59:12.829Z",
    "uptime": 1.46,
    "environment": "development",
    "database": {
      "status": "connected",
      "mode": "mongodb"
    }
  }
  ```

#### 2. List Projects
- **Endpoint**: `GET /api/projects`
- **Query Parameters**:
  - `category` *(optional)*: Filter by category (e.g. `Web Development`, `Machine Learning`, `Systems / Backend`)
  - `search` *(optional)*: Full-text filter matching title, tagline, or tech stack
- **Response `200`**: Array of project objects sorted by display order.

#### 3. Featured Projects
- **Endpoint**: `GET /api/projects/featured`
- **Description**: Returns only projects marked with `isFeatured: true` for homepage rendering.

#### 4. Project by Slug
- **Endpoint**: `GET /api/projects/:slug`
- **Description**: Retrieves detailed overview, problem solved, architecture, and features for a given slug.
- **Response `200`**: Single project object.
- **Response `404`**: `{ "success": false, "message": "Project with slug '...' not found." }`

#### 5. Submit Contact Message
- **Endpoint**: `POST /api/contact`
- **Rate Limit**: Maximum 6 submissions per 15 minutes per IP.
- **Honeypot Protection**: Hidden `honeypot` field; bot fills are silently discarded.
- **Request Body**:
  ```json
  {
    "name": "Jordan Smith",
    "email": "jordan@example.com",
    "subject": "Platform Engineering Inquiry",
    "message": "Hello, I reviewed your DevMetrics project and would like to connect."
  }
  ```
- **Response `201`**:
  ```json
  {
    "success": true,
    "message": "Thank you for reaching out! Your message has been received.",
    "data": { "id": "...", "createdAt": "..." }
  }
  ```

---

### Protected Admin Endpoints
*All routes below require header: `Authorization: Bearer <jwt_token>`*

#### 1. Admin Authentication
- `POST /api/admin/auth/login`: Authenticate with email and password, returns signed JWT token.
- `POST /api/admin/auth/logout`: Invalidate session.
- `GET /api/admin/auth/me`: Verify token validity and return current admin profile.

#### 2. Project Management (Protected)
- `POST /api/admin/projects`: Create a new project.
- `PATCH /api/admin/projects/:id`: Update an existing project.
- `DELETE /api/admin/projects/:id`: Delete a project.

#### 3. Contact Submissions Inbox (Protected)
- `GET /api/admin/messages`: View all incoming contact messages.
- `PATCH /api/admin/messages/:id/read`: Mark a submission as read.
- `DELETE /api/admin/messages/:id`: Delete a submission.

---

## 9. Admin Management Console

Access the Admin Portal in the browser at:
`http://localhost:5173/admin/login`

### Credentials
- **Email**: `admin@portfolio.local` (or value of `ADMIN_EMAIL` in `.env`)
- **Password**: `AdminSecurePass123!` (or value of `ADMIN_PASSWORD` in `.env`)

### Dashboard Features
1. **Projects Tab**: View all active projects, launch modal to create new projects, edit existing projects, or delete them.
2. **Messages Tab**: View contact inquiries submitted through the contact form with timestamps, sender IP, subject, and unread notification badges. Mark messages as read or delete them.

---

## 10. Deployment Guide: Frontend (Vercel / Netlify)

### Deploying to Vercel

1. Push your repository to GitHub.
2. Log in to [Vercel](https://vercel.com) and click **Add New Project**.
3. Select your repository.
4. Set the **Root Directory** to `client`.
5. Verify Build & Output settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Add Environment Variables:
   - `VITE_API_URL`: URL of your deployed backend (e.g. `https://portfolio-backend-api.onrender.com/api`)
7. Click **Deploy**.
8. Notice that `client/vercel.json` ensures direct route reloads (e.g. `/projects/devmetrics-analytics`) route cleanly to `/index.html`.

### Deploying to Netlify

1. Log in to [Netlify](https://netlify.com) and click **Add new site** -> **Import an existing project**.
2. Select your repository and configure:
   - **Base directory**: `client`
   - **Build command**: `npm run build`
   - **Publish directory**: `client/dist`
3. Add Environment Variable:
   - `VITE_API_URL`: Your backend URL.
4. The file `client/public/_redirects` contains `/* /index.html 200` to guarantee client-side routing on page refresh.

---

## 11. Deployment Guide: Backend (Render / Railway)

### Deploying to Render

1. Log in to [Render](https://render.com).
2. Click **New +** -> **Web Service**.
3. Connect your GitHub repository.
4. Configure service parameters:
   - **Root Directory**: `server`
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Under **Advanced** -> **Environment Variables**, add:
   - `NODE_ENV`: `production`
   - `PORT`: `5000`
   - `MONGODB_URI`: Your MongoDB Atlas connection URI
   - `CLIENT_URL`: Your deployed frontend URL (e.g. `https://your-portfolio.vercel.app`)
   - `JWT_SECRET`: A strong, randomly generated string
   - `ADMIN_EMAIL`: Your preferred admin login email
   - `ADMIN_PASSWORD`: Your secure admin password
6. Click **Create Web Service**.
7. Once deployed, run the seed script via Render's **Shell** tab:
   ```bash
   npm run seed
   ```

### Updating CORS & Client URL
After both services are deployed:
1. In the Render backend settings, set `CLIENT_URL` to your live Vercel domain (`https://your-portfolio.vercel.app`).
2. In the Vercel frontend settings, set `VITE_API_URL` to your Render backend API (`https://your-backend.onrender.com/api`).
3. Trigger a quick redeploy on Vercel so the frontend picks up the production API URL.

---

## 12. Automated Testing & Verification Results

The portfolio codebase was verified through an automated end-to-end test suite (`server/test-api.js`) and production build checks.

### Verification Summary

```
======================================================
✓ BACKEND AUTOMATED TEST SUITE (10 / 10 PASSED)
======================================================
[Test 1]  GET  /api/health                     Status: 200 OK
[Test 2]  GET  /api/projects                   Status: 200 OK (5 projects retrieved)
[Test 3]  GET  /api/projects/featured          Status: 200 OK (3 featured retrieved)
[Test 4]  GET  /api/projects/:slug             Status: 200 OK (DevMetrics verified)
[Test 5]  GET  /api/projects/:missing          Status: 404 Not Found (Correct rejection)
[Test 6]  POST /api/contact (empty payload)    Status: 400 Bad Request (Validation caught)
[Test 7]  POST /api/contact (valid payload)    Status: 201 Created (Message persisted)
[Test 8]  POST /api/admin/auth/login (invalid) Status: 401 Unauthorized (Auth guard verified)
[Test 9]  POST /api/admin/auth/login (valid)   Status: 200 OK (JWT issued)
[Test 10] GET  /api/admin/messages             Status: 200 OK (Inbox verified with token)
======================================================

======================================================
✓ FRONTEND PRODUCTION BUILD (Vite 6)
======================================================
dist/index.html                   1.46 kB │ gzip:   0.80 kB
dist/assets/index-Dk2iF57H.css   35.42 kB │ gzip:   6.60 kB
dist/assets/index-CcQBWFEX.js   414.91 kB │ gzip: 124.47 kB
✓ built in 7.70s — Zero errors, zero warnings.
======================================================
```

### Verified Responsive Widths
- **Mobile Extra-Small**: 320px
- **Mobile Standard**: 375px
- **Tablet**: 768px
- **Desktop**: 1024px
- **Wide Display**: 1440px+

---

## 13. Customization & Personalization Guide

To replace the placeholder developer details with your real information:

1. **Profile, Bio, Education & Experience**:
   Open [`client/src/data/profileConfig.js`](client/src/data/profileConfig.js) and update:
   - `name`: Your full name
   - `monogram`: Your 2-letter monogram
   - `roleTitle`: Your specialization
   - `availability`: Availability status and location
   - `education`: Your degrees, university, and dates
   - `experience`: Your internships, research assistantships, and open-source contributions
   - `socialLinks`: Your GitHub, LinkedIn, and email URLs

2. **Skills & Categories**:
   Open [`client/src/data/skillsData.js`](client/src/data/skillsData.js) to add or modify technical skills and descriptions.

3. **Projects**:
   Either add your projects through the **Admin Console** at `/admin`, or update the seed file in [`server/src/data/seedProjects.js`](server/src/data/seedProjects.js) and run `npm run seed`.
