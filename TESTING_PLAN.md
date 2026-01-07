# Testing Implementation Plan

This document outlines the strategy for implementing unit and integration tests for the Voting App.

## 1. Environment Setup

We will use **Jest** as the test runner and **React Testing Library** for component testing. This combination is standard for Next.js applications.

### Dependencies to Install
```bash
npm install --save-dev jest jest-environment-jsdom @testing-library/react @testing-library/dom @testing-library/jest-dom ts-node @types/jest
```

### Configuration
1.  **jest.config.js**: Configure Jest to handle TypeScript and Next.js environments.
2.  **jest.setup.js**: Import `@testing-library/jest-dom` for extended matchers (e.g., `toBeInTheDocument`).
3.  **__mocks__**: Create mocks for external services, specifically **Firebase**.

## 2. Mocking Strategy

Since the application relies heavily on Firebase (Firestore, Storage, Auth), we must mock these modules to avoid connecting to the live database during tests.

### Firebase Mocks
Create `__mocks__/firebase/firestore.js` and `__mocks__/firebase/storage.js` to simulate:
- `collection`, `doc`, `addDoc`, `setDoc`, `deleteDoc`, `onSnapshot`, `query`, `orderBy`.
- `ref`, `uploadBytes`, `getDownloadURL`.

### Auth Mock
Mock `useAuth` hook to simulate logged-in and logged-out states.

## 3. Test Scope & Scenarios

### A. Unit Tests: Hooks (`src/hooks`)

**Target:** `useProjects.ts`
*   **Fetching Projects:** Verify that projects are correctly loaded and sorted (by date/votes).
*   **Adding Projects:** Verify `addDoc` is called with correct data.
*   **Voting:** Verify `voteProject` toggles votes (calls `setDoc` or `deleteDoc`).
*   **Security/Validation:** Verify specific constraints (though mostly enforced by Firestore rules, client-side checks can be tested).

### B. Component Tests (`src/components`)

**Target:** `ProjectCard.tsx`
*   **Rendering:** Ensure title, description, author, and vote count display correctly.
*   **Interactions:**
    *   Clicking vote button calls `onVote`.
    *   Clicking edit button (if owner) calls `onEdit`.
*   **Conditional Rendering:**
    *   Vote button should be disabled/styled differently for the project owner.
    *   Edit button should only appear for the owner.

**Target:** `SubmitModal.tsx`
*   **Form Rendering:** specific fields (Title, Description, URLs).
*   **Validation:** Check required fields.
*   **Submission:** Ensure data is passed to `onSubmit`.

### C. Context Tests (`src/context`)

**Target:** `AuthContext.tsx`
*   **State:** Verify `user` and `loading` states update correctly on login/logout.

## 4. Directory Structure for Tests

We will place tests in a `__tests__` directory mirroring the `src` structure, or co-located with components.
*   `src/components/__tests__/ProjectCard.test.tsx`
*   `src/hooks/__tests__/useProjects.test.tsx`
*   `src/context/__tests__/AuthContext.test.tsx`

## 5. Test Reporting & Automation

We will calculate and save test results to a dedicated file to track health over time.

### Report Generation
*   **Tool:** We will use `jest-html-reporter` to generate human-readable HTML reports.
*   **Output Location:** `test-reports/` directory.
*   **History:** A custom script `scripts/run-tests.js` handles running tests and saving a timestamped copy of the report (e.g., `report-2025-12-22-19-00-00.html`) to preserve history.
*   **Exclusion:** 
    *   `firebase.json`: `test-reports` is ignored.
    *   `.gitignore`: `test-reports/` is ignored (locally generated).

### NPM Scripts
*   `"test:all"`: Executes `node scripts/run-tests.js`.

## 6. Implementation Steps (To Be Executed Later)

1.  Run the `npm install` command for `jest-html-reporter`.
2.  Update `jest.config.js` to use `jest-html-reporter`.
3.  Create `scripts/run-tests.js` to manage timestamping.
4.  Set up the Firebase mock files in `__mocks__`.
5.  Write the test for `AuthContext`.
6.  Write the test for `ProjectCard`.
7.  Write the simplified test for `useProjects`.
8.  **Update `firebase.json` and `.gitignore`** to exclude `test-reports/`.
9.  **Add `test:all` script** to `package.json`.
10. Run `npm run test:all` and verify the HTML report is created.
