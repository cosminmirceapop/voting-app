# Project Launchpad - Documentation
**Version:** 1.0
**Date:** 2025-12-19
**Project Name:** projects-voting

## 1. Project Overview
**Project Launchpad** (specifically the "Winter Project Challenge") is a web-based voting platform designed to allow users to submit their projects and vote on others. The application features a responsive, winter-themed user interface with glassmorphism aesthetics.

## 2. Technology Stack
The project is built using a modern comprehensive stack:
*   **Framework:** [Next.js 15](https://nextjs.org/) (App Router, TypeScript)
*   **Frontend Library:** [React 18](https://react.dev/)
*   **Styling:** [Tailwind CSS 3.3](https://tailwindcss.com/)
*   **Backend / Infrastructure:** [Firebase](https://firebase.google.com/)
    *   **Firestore:** NoSQL Database for storing project data.
    *   **Firebase Storage:** Cloud storage for project thumbnails.
    *   **Firebase Authentication:** User management (Google Sign-In).
    *   **Firebase Hosting:** Static site hosting (configured in `firebase.json`).

## 3. Project Structure
```
c:/_W/__Pregatit/Sesiunea iarna 2025/code/voting_app/
├── src/
│   ├── app/                # Next.js App Router pages
│   │   ├── layout.tsx      # Root layout (Metadata, AuthProvider)
│   │   ├── page.tsx        # Main landing page (logic for listing projects, modals)
│   │   └── globals.css     # Global styles & Tailwind directives
│   ├── components/         # Reusable React components
│   │   ├── ProjectCard.tsx # Component for displaying a project
│   │   └── SubmitModal.tsx # Form modal for creating/editing projects
│   ├── context/            # React Contexts
│   │   └── AuthContext.tsx # Authentication state management
│   ├── hooks/              # Custom React Hooks
│   │   └── useProjects.ts  # Logic for fetching & manipulating projects
│   └── lib/                # Utility libraries
│       └── firebase.ts     # Firebase initialization
├── public/                 # Static assets (images)
├── firebase.json           # Firebase CLI configuration
├── firestore.rules         # Security rules for Firestore
├── storage.rules           # Security rules for Storage
├── tailwind.config.js      # Tailwind theme configuration
└── package.json            # Dependencies and scripts
```

## 4. Key Features & Functionality

### 4.1. Authentication
*   **Provider:** Google Sign-In.
*   **Implementation:** Handled via `AuthContext.tsx` using Firebase Auth `signInWithPopup`.
*   **Access Control:**
    *   Users must be signed in to **Submit** a new project.
    *   Users must be signed in to **Vote**.
    *   Users can only **Edit** their own projects.

### 4.2. Project Management (`useProjects.ts`)
*   **Listing:** Real-time synchronization of projects from Firestore, ordered by **date added** (recent projects first).
*   **Submission:** Users can submit a project with:
    *   Title, Description, Author Name.
    *   URL (Demo), GitHub URL.
    *   Thumbnail Image (uploaded to Firebase Storage).
*   **Editing:** Users can update their existing projects.
*   **Voting:**
    *   Atomic increments using Firestore Transactions to ensure data consistency.
    *   **Restriction:** Users are prevented from voting on their own projects (UI disabled & code check).

### 4.3. User Interface (UI/UX)
*   **Theme:** "Winter/Icy" theme using custom Tailwind colors (`surface`, `primary`, `secondary`, `accent`).
*   **Design Language:** Glassmorphism (blur effects, translucent backgrounds) implemented in `globals.css` (`.glass`, `.glass-dark`).
*   **Responsiveness:** Grid layout adapting from 1 column (mobile) to 3 columns (desktop).
*   **Interactions:** Hover effects, scale animations, and loading spinners.

### 4.4. Image Handling
*   **Uploads:** Handled in `SubmitModal.tsx`.
*   **Restrictions:**
    *   File Type: Images only (`image/*`).
    *   Max Size: 10 MB.
*   **Storage:** Files are stored in the `project-thumbnails/` path bucket.

## 5. Configuration & Setup

### 5.1. Environment Variables
The application requires the following environment variables in `.env.local`:
```
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

### 5.2. Firebase Rules (Current State)
*   **Firestore:** `allow read, write: if true;` (Open Access)
*   **Storage:** `allow read, write: if true;` (Open Access)
*   **Note:** These rules are for development only and **must be restricted** before production deployment to prevent unauthorized data access or modification.

### 5.3. Deployment Scripts (`package.json`)
*   `npm run dev`: Starts the local development server (Next.js).
*   `npm run build`: Builds the application for production.
*   `npm run start`: Starts the production server.
*   `npm run lint`: Runs ESLint checks.

## 6. Data Model (Firestore)

**Collection:** `projects`
| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | string | Auto-generated Document ID |
| `title` | string | Project Name |
| `description` | string | Short description |
| `author` | string | Name of the submitter |
| `userId` | string | Firebase Auth UID of the owner |
| `url` | string | (Optional) Link to live demo |
| `githubUrl` | string | (Optional) Link to source code |
| `imageUrl` | string | (Optional) URL to hosted thumbnail |
| `votes` | number | Count of votes received |
| `createdAt` | Timestamp | Server-side timestamp of creation |

---
*Documentation generated by Antigravity on 2025-12-19.*
