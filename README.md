<p align="center">
  <img src="screenshots/dashboard.png" alt="TaskFlow Dashboard" width="800" />
</p>

<h1 align="center">TaskFlow — Task Curator</h1>

<p align="center">
  <b>A full-stack team task management platform with an editorial newspaper-inspired design.</b><br/>
  Built with React, Express.js, PostgreSQL, and JWT authentication.
</p>

<p align="center">
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-v18+-339933?logo=node.js&logoColor=white" />
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" />
  <img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-Neon-4169E1?logo=postgresql&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" />
  <img alt="License" src="https://img.shields.io/badge/License-ISC-blue" />
</p>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Screenshots](#-screenshots)
- [Architecture](#-architecture)
- [System Flow Diagrams](#-system-flow-diagrams)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Database Schema](#-database-schema)
- [API Reference](#-api-reference)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Features](#-features)
- [Design System](#-design-system)
- [Role-Based Access Control](#-role-based-access-control)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Overview

**TaskFlow** is a collaborative team task management application built for teams who value clarity and structure. It features:

- **Kanban Board** with three stages: Intake → In Progress → Archived
- **Team Collaboration** with role-based access (Admin / Member)
- **Dashboard Analytics** with real-time task metrics and overdue tracking
- **Editorial UI Design** inspired by premium newspaper/publishing aesthetics

The app uses **Newsreader** (serif) and **Inter** (sans-serif) typography, a warm parchment color palette, and paper texture overlays to create a unique "Task Curator" experience.

---

## 📸 Screenshots

### Desktop Views

| Dashboard — "The Daily Ledger" | Projects |
|:---:|:---:|
| ![Dashboard](screenshots/dashboard.png) | ![Projects](screenshots/projects.png) |

| Kanban Board | Settings |
|:---:|:---:|
| ![Kanban](screenshots/kanban.png) | ![Settings](screenshots/settings.png) |

| Login | Support |
|:---:|:---:|
| ![Login](screenshots/login.png) | ![Support](screenshots/support.png) |

### Mobile Views

| Mobile Dashboard | Mobile Projects |
|:---:|:---:|
| ![Mobile Dashboard](screenshots/mobile-dashboard.png) | ![Mobile Projects](screenshots/mobile-projects.png) |

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT (Browser)                         │
│                                                                 │
│   React 19 + TypeScript + Vite + Tailwind v4 + shadcn/ui       │
│   ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────────┐  │
│   │  Login   │ │Dashboard │ │ Projects │ │ ProjectDetail    │  │
│   │  Signup  │ │(Ledger)  │ │ (Grid)   │ │ (Kanban Board)   │  │
│   └──────────┘ └──────────┘ └──────────┘ └──────────────────┘  │
│   ┌──────────┐ ┌──────────┐                                    │
│   │ Settings │ │ Support  │   Axios + JWT Interceptor           │
│   └──────────┘ └──────────┘                                    │
└───────────────────────┬─────────────────────────────────────────┘
                        │  HTTP + JSON (JWT Bearer Token)
                        ▼
┌─────────────────────────────────────────────────────────────────┐
│                     SERVER (Express.js)                          │
│                                                                 │
│   Port 5000 │ CORS │ JSON Parser │ JWT Auth Middleware          │
│   ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────────┐  │
│   │ /auth    │ │/projects │ │ /tasks   │ │ /dashboard       │  │
│   │ signup   │ │ CRUD     │ │ CRUD     │ │ aggregated stats │  │
│   │ login    │ │ members  │ │ status   │ │ overdue tasks    │  │
│   │ profile  │ │ roles    │ │ filter   │ │ my tasks         │  │
│   │ password │ │ invite   │ │ priority │ │                  │  │
│   └──────────┘ └──────────┘ └──────────┘ └──────────────────┘  │
└───────────────────────┬─────────────────────────────────────────┘
                        │  SQL over SSL
                        ▼
┌─────────────────────────────────────────────────────────────────┐
│                   DATABASE (PostgreSQL / Neon)                   │
│                                                                 │
│   users │ projects │ project_members │ tasks                    │
│   UUIDs │ ENUMs    │ Indexes         │ Cascading Deletes        │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 System Flow Diagrams

### Authentication Flow

```mermaid
flowchart TD
    A[User Opens App] --> B{Has JWT Token?}
    B -->|Yes| C[GET /api/auth/me]
    C -->|Valid| D[Restore Session → Dashboard]
    C -->|Invalid/Expired| E[Clear Token → Login Page]
    B -->|No| F[Login / Signup Page]
    
    F --> G{Action?}
    G -->|Login| H[POST /api/auth/login]
    G -->|Signup| I[POST /api/auth/signup]
    
    H -->|Success| J[Store JWT + User Data]
    H -->|Fail| K[Show Error Message]
    I -->|Success| J
    I -->|Fail| K
    
    J --> D
    K --> F
    
    D --> L{User Navigates}
    L -->|Every Request| M[Axios Interceptor Adds JWT Header]
    M --> N[Server Verifies Token via Middleware]
    N -->|Valid| O[Process Request]
    N -->|Invalid| P[401 → Redirect to Login]

    style A fill:#fbf9f4,stroke:#06150e,color:#06150e
    style D fill:#d5e7da,stroke:#06150e,color:#06150e
    style F fill:#ffdbd1,stroke:#944934,color:#3b0800
    style J fill:#d5e7da,stroke:#06150e,color:#06150e
    style K fill:#ffdad6,stroke:#ba1a1a,color:#93000a
```

### Task Lifecycle Flow

```mermaid
flowchart LR
    A["📥 INTAKE<br/>(todo)"] -->|Admin/Assignee<br/>moves task| B["⚙️ IN PROGRESS<br/>(in_progress)"]
    B -->|Admin/Assignee<br/>completes task| C["✅ ARCHIVED<br/>(done)"]
    C -.->|Reopen| A
    B -.->|Move back| A

    subgraph Creation
        D[Admin clicks<br/>'Log Task'] --> E[Fill title, description,<br/>priority, assignee, due date]
        E --> F[POST /api/tasks]
        F --> A
    end

    subgraph Permissions
        G[Admin] -->|Can create, delete,<br/>change any status| A
        H[Assignee] -->|Can change status<br/>of assigned tasks| A
        I[Member] -->|View only| A
    end

    style A fill:#f0eee9,stroke:#06150e,color:#06150e
    style B fill:#ffdbd1,stroke:#944934,color:#3b0800
    style C fill:#d5e7da,stroke:#06150e,color:#06150e
```

### Project & Team Flow

```mermaid
flowchart TD
    A[User Creates Project] --> B[POST /api/projects]
    B --> C[User becomes Admin automatically]
    C --> D[Project appears in Projects list]
    
    D --> E{Admin Actions}
    E -->|Invite Member| F[Enter email + role]
    F --> G[POST /api/projects/:id/members]
    G -->|User exists| H[Member added to project]
    G -->|User not found| I[Error: No user with that email]
    
    E -->|Create Task| J[Fill task details]
    J --> K[POST /api/tasks]
    K --> L[Task appears in Kanban Intake column]
    
    E -->|Change Role| M[PATCH /api/projects/:id/members/:uid/role]
    
    H --> N[Member sees project in their list]
    N --> O[Member can view tasks + update assigned status]

    style A fill:#fbf9f4,stroke:#06150e,color:#06150e
    style C fill:#d5e7da,stroke:#06150e,color:#06150e
    style H fill:#d5e7da,stroke:#06150e,color:#06150e
    style I fill:#ffdad6,stroke:#ba1a1a,color:#93000a
```

### Full User Journey

```mermaid
flowchart TD
    START([🌐 User visits TaskFlow]) --> AUTH{Authenticated?}
    AUTH -->|No| LOGIN[Login / Signup]
    AUTH -->|Yes| DASH[📊 Dashboard — The Daily Ledger]
    LOGIN -->|Success| DASH
    
    DASH --> NAV{Navigate to...}
    NAV -->|Daily Ledger| DASH
    NAV -->|Projects| PROJ[📁 Projects List]
    NAV -->|Settings| SET[⚙️ Settings]
    NAV -->|Support| SUP[❓ Support & FAQ]
    
    PROJ -->|Click project| DETAIL[📋 Project Detail — Kanban Board]
    PROJ -->|+ New Project| CREATE[Create Project Dialog]
    CREATE --> PROJ
    
    DETAIL --> ACTIONS{Board Actions}
    ACTIONS -->|Log Task| TASK[Add Task Modal]
    ACTIONS -->|Invite| INVITE[Invite Member Modal]
    ACTIONS -->|Change Status| STATUS[Update via Dropdown]
    ACTIONS -->|Delete Task| DEL[Admin Deletes Task]
    
    TASK --> DETAIL
    INVITE --> DETAIL
    STATUS --> DETAIL
    DEL --> DETAIL
    
    SET --> PROFILE[Update Name / Email]
    SET --> PASSWORD[Change Password]
    SET --> DANGER[Delete Account]
    
    SUP --> FAQ[FAQ Accordion]
    SUP --> CONTACT[Contact Form]
    SUP --> SHORTCUTS[Keyboard Shortcuts]

    style START fill:#06150e,stroke:#06150e,color:#ffffff
    style DASH fill:#d5e7da,stroke:#06150e,color:#06150e
    style DETAIL fill:#ffdbd1,stroke:#944934,color:#3b0800
    style SET fill:#f0eee9,stroke:#06150e,color:#06150e
    style SUP fill:#f0eee9,stroke:#06150e,color:#06150e
```

---

## 🛠 Tech Stack

### Backend
| Technology | Purpose |
|------------|---------|
| **Node.js** | JavaScript runtime |
| **Express.js 5** | HTTP framework |
| **PostgreSQL** (Neon) | Relational database (cloud-hosted) |
| **pg** | PostgreSQL client for Node.js |
| **bcryptjs** | Password hashing (10 salt rounds) |
| **jsonwebtoken** | JWT token generation & verification |
| **cors** | Cross-Origin Resource Sharing |
| **dotenv** | Environment variable management |
| **nodemon** | Hot-reload during development |

### Frontend
| Technology | Purpose |
|------------|---------|
| **React 19** | UI framework |
| **TypeScript** | Type safety |
| **Vite 8** | Build tool & dev server |
| **Tailwind CSS 4** | Utility-first CSS |
| **shadcn/ui** | Accessible UI components (Dialog, Select, etc.) |
| **Axios** | HTTP client with JWT interceptor |
| **React Router 7** | Client-side routing |
| **Google Fonts** | Newsreader + Inter typography |
| **Material Symbols** | Icon set |

---

## 📂 Project Structure

```
team-task-manager/
│
├── backend/                          # Express.js API
│   ├── .env                          # Environment variables (not committed)
│   ├── .gitignore                    # Git ignore rules
│   ├── server.js                     # App entry: CORS, JSON, route mounting
│   ├── db.js                         # PostgreSQL pool (Neon SSL)
│   ├── schema.sql                    # Full database DDL
│   ├── package.json                  # Dependencies & scripts
│   ├── middleware/
│   │   └── auth.js                   # JWT verification middleware
│   └── routes/
│       ├── auth.js                   # Signup, Login, /me, Profile, Password, Delete
│       ├── projects.js               # Project CRUD + member management
│       ├── tasks.js                  # Task CRUD + status + filtering
│       └── dashboard.js              # Aggregated stats endpoint
│
├── frontend/                         # React + Vite + TypeScript
│   ├── index.html                    # HTML shell (Google Fonts, Material Symbols)
│   ├── vite.config.ts                # Vite + Tailwind v4 + path aliases
│   ├── tsconfig.json                 # TypeScript configuration
│   ├── package.json                  # Dependencies & scripts
│   └── src/
│       ├── main.tsx                  # React entry point
│       ├── App.tsx                   # Router + AuthProvider
│       ├── index.css                 # Design system: colors, typography, texture
│       ├── api/
│       │   └── axios.ts              # Axios instance + JWT interceptor
│       ├── context/
│       │   └── AuthContext.tsx        # Auth state (user, login, logout)
│       ├── components/
│       │   ├── Navbar.tsx             # Side nav (desktop) + top/bottom nav (mobile)
│       │   ├── ProtectedRoute.tsx     # Auth guard + layout wrapper
│       │   └── ui/                    # 14 shadcn/ui components
│       │       ├── alert.tsx
│       │       ├── avatar.tsx
│       │       ├── badge.tsx
│       │       ├── button.tsx
│       │       ├── card.tsx
│       │       ├── dialog.tsx
│       │       ├── dropdown-menu.tsx
│       │       ├── input.tsx
│       │       ├── label.tsx
│       │       ├── select.tsx
│       │       ├── separator.tsx
│       │       ├── skeleton.tsx
│       │       ├── table.tsx
│       │       └── textarea.tsx
│       └── pages/
│           ├── Login.tsx              # Email/password sign-in
│           ├── Signup.tsx             # Account registration
│           ├── Dashboard.tsx          # "The Daily Ledger" — stats & task list
│           ├── Projects.tsx           # Project bento grid + create dialog
│           ├── ProjectDetail.tsx      # Kanban board + add task + invite member
│           ├── Settings.tsx           # Profile, password, danger zone
│           └── Support.tsx            # FAQ, contact form, shortcuts
│
└── screenshots/                      # App screenshots for README
    ├── login.png
    ├── dashboard.png
    ├── projects.png
    ├── kanban.png
    ├── settings.png
    ├── support.png
    ├── mobile-dashboard.png
    └── mobile-projects.png
```

---

## 🗄 Database Schema

```mermaid
erDiagram
    USERS {
        uuid id PK
        varchar name
        varchar email UK
        text password_hash
        timestamp created_at
    }
    
    PROJECTS {
        uuid id PK
        varchar name
        text description
        uuid owner_id FK
        timestamp created_at
    }
    
    PROJECT_MEMBERS {
        uuid project_id PK,FK
        uuid user_id PK,FK
        enum role "admin | member"
        timestamp joined_at
    }
    
    TASKS {
        uuid id PK
        uuid project_id FK
        varchar title
        text description
        enum status "todo | in_progress | done"
        enum priority "low | medium | high"
        uuid assigned_to FK
        date due_date
        uuid created_by FK
        timestamp created_at
    }
    
    USERS ||--o{ PROJECTS : "owns"
    USERS ||--o{ PROJECT_MEMBERS : "belongs to"
    PROJECTS ||--o{ PROJECT_MEMBERS : "has members"
    PROJECTS ||--o{ TASKS : "contains"
    USERS ||--o{ TASKS : "assigned to"
    USERS ||--o{ TASKS : "created by"
```

### Custom ENUM Types

| Type | Values |
|------|--------|
| `project_role` | `admin`, `member` |
| `task_status` | `todo`, `in_progress`, `done` |
| `task_priority` | `low`, `medium`, `high` |

### Indexes

| Index | Table | Column | Purpose |
|-------|-------|--------|---------|
| `idx_tasks_project` | tasks | project_id | Fast task lookup per project |
| `idx_tasks_assigned` | tasks | assigned_to | Fast "my tasks" queries |
| `idx_members_user` | project_members | user_id | Fast project membership lookup |

---

## 📡 API Reference

All endpoints (except auth) require the `Authorization: Bearer <JWT>` header.

### Authentication — `/api/auth`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/signup` | ✗ | Create new account |
| `POST` | `/login` | ✗ | Authenticate & get JWT |
| `GET` | `/me` | ✓ | Restore session (returns user data) |
| `PATCH` | `/profile` | ✓ | Update name and/or email |
| `PATCH` | `/password` | ✓ | Change password (requires current) |
| `DELETE` | `/account` | ✓ | Permanently delete account |

### Projects — `/api/projects`

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| `GET` | `/` | ✓ | Any | List all user's projects |
| `POST` | `/` | ✓ | — | Create project (creator = admin) |
| `GET` | `/:id` | ✓ | Member | Project detail + member list |
| `PUT` | `/:id` | ✓ | Admin | Update project name/description |
| `DELETE` | `/:id` | ✓ | Admin | Delete project (cascades tasks) |
| `POST` | `/:id/members` | ✓ | Admin | Invite member by email |
| `PATCH` | `/:id/members/:uid/role` | ✓ | Admin | Change member role |

### Tasks — `/api/tasks`

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| `GET` | `/?project_id=...` | ✓ | Member | List tasks (filterable by status, assigned_to) |
| `POST` | `/` | ✓ | Member | Create task |
| `PATCH` | `/:id/status` | ✓ | Admin/Assignee | Change task status |
| `PUT` | `/:id` | ✓ | Admin/Creator | Full task update |
| `DELETE` | `/:id` | ✓ | Admin | Delete task |

### Dashboard — `/api/dashboard`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/` | ✓ | Aggregated stats: total, completed, overdue, by-status, overdue tasks, my tasks |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- **PostgreSQL** database (we recommend [Neon](https://neon.tech) for free cloud hosting)

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/team-task-manager.git
cd team-task-manager
```

### 2. Set Up the Database

Create a PostgreSQL database (or use Neon's free tier). Then run the schema:

```bash
# Using psql with your Neon connection string
psql "postgresql://user:pass@host/dbname?sslmode=require" -f backend/schema.sql
```

### 3. Configure Environment Variables

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` with your values (see [Environment Variables](#-environment-variables)).

### 4. Install & Start Backend

```bash
cd backend
npm install
npm run dev    # Starts on port 5000 with nodemon
```

### 5. Install & Start Frontend

```bash
cd frontend
npm install
npm run dev    # Starts on port 5173 with Vite
```

### 6. Open the App

Navigate to **http://localhost:5173** in your browser.

---

## 🔐 Environment Variables

Create a `backend/.env` file:

```env
# PostgreSQL connection (Neon recommended)
DATABASE_URL=postgresql://user:password@host/database?sslmode=require

# JWT signing secret (use a strong random string)
JWT_SECRET=your_super_secret_jwt_key_change_me

# Server port
PORT=5000

# Frontend URL (for CORS in production)
FRONTEND_URL=http://localhost:5173
```

> **Note:** In development, CORS accepts any `localhost` port automatically. In production, set `FRONTEND_URL` to your deployed frontend domain.

---

## ✨ Features

### Core Functionality
- ✅ **JWT Authentication** — Signup, Login, session restore on page reload
- ✅ **Kanban Board** — Three columns: Intake → In Progress → Archived
- ✅ **Project Management** — Create, update, delete projects
- ✅ **Task Management** — Create, assign, prioritize, set due dates, delete tasks
- ✅ **Team Collaboration** — Invite members by email, assign roles
- ✅ **Dashboard Analytics** — Real-time stats across all projects
- ✅ **Profile Management** — Update name, email, change password
- ✅ **Account Deletion** — Self-service with confirmation dialog

### UI/UX
- ✅ **Editorial Design** — Newspaper-inspired aesthetic with Newsreader serif font
- ✅ **Responsive Layout** — Desktop side nav + Mobile top bar & bottom tabs
- ✅ **Paper Texture** — SVG noise overlay for tactile feel
- ✅ **Custom Scrollbar** — Styled to match the editorial theme
- ✅ **Hairline Borders** — 0.5px precision borders
- ✅ **Priority Badges** — High (terracotta), Medium (neutral), Low (muted)
- ✅ **Overdue Indicators** — Red calendar icons for past-due tasks
- ✅ **FAQ Accordion** — Smooth expand/collapse with animation
- ✅ **Contact Form** — Submission state with confirmation
- ✅ **Keyboard Shortcuts** — Reference card in Support page

---

## 🎨 Design System

### Typography

| Scale | Font | Weight | Size | Usage |
|-------|------|--------|------|-------|
| Display | Newsreader | 300 | 72px | Page mastheads ("The Daily Ledger") |
| Headline XL | Newsreader | 400 | 48px | Section titles |
| Headline MD | Newsreader | 400 | 32px | Card titles, subsections |
| Body LG | Inter | 400 | 18px | Descriptions, paragraphs |
| Body MD | Inter | 400 | 16px | Standard body text |
| Label Caps | Inter | 700 | 12px | All-caps labels, navigation (0.1em tracking) |
| UI Button | Inter | 600 | 14px | Buttons, actions |

### Color Palette

| Token | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| Primary | `#06150e` | `#b9cbbf` | Headings, buttons, borders |
| Secondary | `#944934` | `#ffb5a1` | Accents, urgency, in-progress |
| Background | `#fbf9f4` | `#121210` | Page background (parchment) |
| Muted | `#f0eee9` | `#2a2b28` | Surface containers |
| Border | `#c3c8c2` | `#434844` | Hairline dividers |
| Destructive | `#ba1a1a` | `#ffb4ab` | Errors, delete actions |

---

## 🔒 Role-Based Access Control

```mermaid
flowchart LR
    subgraph Admin
        A1[Create Tasks]
        A2[Delete Tasks]
        A3[Invite Members]
        A4[Change Roles]
        A5[Update Any Task Status]
        A6[Delete Project]
    end
    
    subgraph Member
        M1[View All Tasks]
        M2[Update Assigned Task Status]
    end
    
    subgraph Assignee
        AS1[Change Status of Tasks<br/>Assigned to Them]
    end

    style Admin fill:#ffdbd1,stroke:#944934,color:#3b0800
    style Member fill:#f0eee9,stroke:#06150e,color:#06150e
    style Assignee fill:#d5e7da,stroke:#06150e,color:#06150e
```

| Action | Admin | Member | Assignee (non-admin) |
|--------|:-----:|:------:|:--------------------:|
| View tasks | ✅ | ✅ | ✅ |
| Create tasks | ✅ | ✅ | ✅ |
| Change any task status | ✅ | ❌ | ❌ |
| Change assigned task status | ✅ | ❌ | ✅ |
| Delete tasks | ✅ | ❌ | ❌ |
| Invite members | ✅ | ❌ | ❌ |
| Change member roles | ✅ | ❌ | ❌ |
| Update project | ✅ | ❌ | ❌ |
| Delete project | ✅ | ❌ | ❌ |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **ISC License**.

---

<p align="center">
  <b>TaskFlow — Task Curator</b><br/>
  <i>"Maintain focus; clarity precedes execution."</i>
</p>
