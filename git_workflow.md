# Recommended Git Workflow for AI-Assisted Development

To keep your development safe and organized while working with an AI assistant, we recommend the **Feature Branch Workflow**. This ensures that changes are isolated until verified, preventing accidental breakage of your working app.

## 1. The "Feature Branch" Workflow (Recommended for new features)

This approach treats every new task as a separate experiment. If things go wrong, your `main` version stays safe.

### Step 1: Start a New Task
Before starting a complex instruction (e.g., "Add a dark mode"), create a new branch:
- **Command:** `git checkout -b feature/name-of-feature`
- **Example:** `git checkout -b feature/dark-mode`

### Step 2: Development & Iteration
The AI will modify code, create files, and run tests. You can watch the changes live.
- **Save checkpoints:** `git commit -m "checkpoint: added toggle button"`

### Step 3: Review & Merge
Once you are happy with the feature:
1.  Switch back to main: `git checkout main`
2.  Merge the feature: `git merge feature/name-of-feature`
3.  Push to GitHub: `git push origin main`

---

## 2. The "Checkpoint" Workflow (Recommended for small tweaks)

If you prefer staying on one branch (`main`) and just want to be safe for small changes (like "Change button color").

### Step 1: Commit Before Asking
Before giving a task, ensure your current work is saved.
- **Command:** `git commit -am "Save state before AI edit"`

### Step 2: The "Undo" Value
If the changes aren't what you wanted, you can easily revert.
- **Wipe uncommitted changes:** `git restore .`
- **Go back to last commit:** `git reset --hard HEAD`

---

## Summary Recommendation
- Use **Feature Branches** for big features (Auth, Redesign, New Pages).
- Use **Checkpoints** on `main` for small tweaks (Colors, Text updates).
