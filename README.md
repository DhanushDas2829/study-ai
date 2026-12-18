# StudyAI — AI-Powered Student Assignment & Learning Management System

StudyAI is a full-stack educational SaaS web application built with **React, Vite, Tailwind CSS, Firebase (Authentication, Cloud Firestore, Storage), Recharts, and Lucide React**. It helps college students and teachers manage assignments, file submissions, evaluations, marks, feedback, performance analytics, and AI-powered study assistance.

---

## Key Features

### Student Portal
- **Authentication:** Email/password registration and sign-in, plus a clearly labeled Demo Student account (`student@studyai.demo`).
- **Personalized Dashboard:** Displays total, pending, submitted, and graded assignment counts, average marks (calculated strictly from published evaluations), upcoming deadlines, recent teacher feedback, and a performance bar chart.
- **Assignment Submission:** Filter assignments by subject or status, inspect instructions and reference files, and upload **PDF, DOCX, or image** files (up to 10 MB) with automatic timestamping and late-submission detection.
- **Marks & Analytics:** View subject-wise marks breakdowns, read locked teacher feedback, and explore Recharts visualizations.

### Teacher Portal
- **Faculty Login:** Role-protected teacher sign-in plus a Demo Teacher account (`teacher@studyai.demo`).
- **Assignment Management:** Create assignments with subject, description, maximum marks, deadline, and optional reference attachments.
- **Submission & Missing-Student Tracking:** View all submitted files, identify registered students who have not yet submitted, and download student files.
- **Evaluation & Publishing:** Enter marks, write feedback, save drafts (`Under evaluation`), or publish results (`Graded`). Students cannot edit marks or feedback.

### Modular AI Study Assistant
- Summarizes assignment instructions, generates practice questions, recommends focus topics based on low marks (`< 70%`), builds 5-day study plans, and suggests academic improvements.
- **Honest Mode Indicator:** When no external AI backend proxy is configured, the assistant runs in a clearly labeled **Fallback Demo Mode** using deterministic local analysis on your real assignments and marks — never pretending an external AI API is connected when it is not.

---

## Project Structure

```text
studyAI/
├── firestore.rules               # Firestore role-based security rules
├── storage.rules                 # Firebase Storage file type/size & owner rules
├── .env.example                  # Environment variable template
├── package.json
├── tailwind.config.js
└── src/
    ├── config/firebase.js        # Firebase initialization from VITE_* env vars
    ├── context/
    │   ├── AuthContext.jsx       # Auth state, role checks & backend mode detection
    │   └── DataContext.jsx       # Assignments, submissions, students & notifications
    ├── data/demoData.js          # Clearly labeled [DEMO] accounts & sample records
    ├── services/
    │   ├── dataService.js        # Firebase + Demo Local DB persistence layer
    │   ├── fileStorage.js        # IndexedDB binary file persistence for local demo mode
    │   └── aiService.js          # Modular AI proxy client + Fallback Demo Mode
    ├── utils/
    │   ├── formatters.js
    │   └── validators.js         # File type (PDF/DOCX/image) and 10 MB size checks
    ├── components/
    │   ├── common/               # Logo, StatusBadge, StatCard, EmptyState, ToastProvider
    │   └── layout/               # PublicNavbar, Sidebar, Topbar, DashboardLayout
    └── pages/                    # All 12 application routes
```

---

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Locally (Demo Local DB Mode)
StudyAI works immediately out of the box using browser `localStorage` + `IndexedDB` so you can test every workflow (registration, assignment creation, real file upload/download, grading, and analytics) before connecting Firebase:
```bash
npm run dev
```

#### Sample Demo Accounts (Password in Demo Local Mode: `demo1234`)
- **Demo Student:** `student@studyai.demo`
- **Demo Teacher:** `teacher@studyai.demo`

> All pre-seeded demo items are explicitly tagged `[DEMO]`. Newly registered accounts start with no fake marks or fake submissions.

### 3. Connect Live Firebase (Auth, Firestore & Storage)
1. Create a project in the [Firebase Console](https://console.firebase.google.com/).
2. Enable **Authentication** (Email/Password provider), **Cloud Firestore**, and **Firebase Storage**.
3. Copy `.env.example` to `.env` and fill in your `VITE_FIREBASE_*` keys:
   ```bash
   cp .env.example .env
   ```
4. Deploy the included security rules (`firestore.rules` and `storage.rules`) via Firebase CLI:
   ```bash
   firebase deploy --only firestore:rules,storage
   ```
5. To provision a teacher account in Firestore, create the user in Firebase Auth and create `users/{uid}` with:
   ```json
   {
     "name": "Prof. Name",
     "email": "teacher@college.edu",
     "role": "teacher",
     "department": "Computer Science",
     "isDemo": false
   }
   ```

### 4. Optional Live AI Backend Proxy Setup
To keep secret LLM API keys out of frontend bundles, configure a serverless proxy (e.g., Firebase Cloud Function or Express endpoint) that accepts `POST` JSON `{ task, assignment, weakSubjects, customTopic, hoursPerDay }` and returns `{ output: "..." }`. Set `VITE_AI_PROXY_URL` in `.env` or set a session proxy endpoint in **Profile & Settings**.

---

## Development Phases Completed

1. **Phase 1 — Project Setup & Landing UI:** Configured React + Vite + Tailwind CSS with white/navy/blue SaaS styling, landing page, responsive public navbar, and dashboard sidebar shell.
2. **Phase 2 — Authentication & Roles:** Built Student registration/login, Teacher login, role-guarded routing, and Firebase Auth + Demo Local DB persistence.
3. **Phase 3 — Assignments & File Submissions:** Implemented teacher assignment creation, subject/status filtering, detail views, PDF/DOCX/image validation, and submission timestamps.
4. **Phase 4 — Marks & Evaluation:** Added teacher submission review, non-submitter detection, draft (`Under evaluation`) vs published (`Graded`) workflows, and locked student results.
5. **Phase 5 — Performance Analytics:** Integrated Recharts bar, pie, and line charts from real published marks.
6. **Phase 6 — Modular AI Study Assistant:** Built assignment summarizer, practice question generator, low-marks recommender, and study planner with transparent fallback demo mode.
7. **Phase 7 — Testing, Security Rules & Documentation:** Verified production build, runtime workflows, Firestore/Storage security rules, and documentation.
