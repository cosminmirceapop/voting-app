# Deployment Guide for Project Launchpad

This guide provides step-by-step instructions for building the production version of the "Winter Project Challenge" application and deploying it to Firebase Hosting.

## 1. Prerequisites

Before you begin, ensure you have the following installed and configured:

*   **Node.js & npm**: Verified by running `node -v` and `npm -v`.
*   **Firebase CLI**: Installed globally via `npm install -g firebase-tools`.
*   **Authentication**: You must be logged into the Firebase CLI.
    ```bash
    firebase login
    ```
    *If you are already logged in, you can verify your account with `firebase login:list`.*

## 2. Build the Application

The project is configured as a **Next.js Static Export**. This means the build process will generate a folder of static HTML, CSS, and JavaScript files that can be served directly by a CDN (like Firebase Hosting).

1.  **Open your terminal** in the project root directory (`c:\_W\__Pregatit\Sesiunea iarna 2025\code\voting_app`).
2.  **Run the build command**:
    ```bash
    npm run build
    ```

### What happens during the build?
*   Next.js compiles the application.
*   The `output: 'export'` setting in `next.config.js` tells Next.js to generate static files.
*   The final production assets are placed in the **`out/`** directory.

*Note: You may see warnings about `Image Optimization` being disabled. This is expected for static exports using `unoptimized: true`.*

## 3. Deploy to Firebase

Once the build is successful and the `out/` folder is populated, you are ready to deploy.

1.  **Deploy to Firebase Hosting**:
    ```bash
    firebase deploy --only hosting
    ```
    *   The `--only hosting` flag ensures minimal risk by only deploying the web assets, without accidentally overwriting Firestore or Storage rules if you haven't intended to change them.
    *   If you *do* want to deploy security rules (Firestore/Storage) as well, simply run `firebase deploy`.

2.  **Wait for the upload**: The CLI will compress and upload the files from the `out/` directory.

3.  **View your live site**:
    Upon completion, the terminal will display the **Hosting URL** (e.g., `https://projects-voting.web.app`).

## 4. Verification

After deployment:
1.  Open the **Hosting URL** in your browser.
2.  Verify that:
    *   The home page loads correctly.
    *   The design assets (backgrounds) appear.
    *   You can sign in with Google.
    *   You can view the list of projects (fetched from Firestore).

## 5. Troubleshooting

*   **"Error: specific page not found"**: Ensure your `firebase.json` has `"public": "out"` configured correctly.
*   **Images not showing**: Check that your images are in the `public/` folder and referenced with a leading slash (e.g., `/my-image.png`).
*   **Firebase Command Not Found**: Run `npm install -g firebase-tools` again or check your system PATH.
*   **Permission Denied**: Ensure you are logged in to the correct Google account that has owner/editor access to the `projects-voting` Firebase project.

## Summary Checklist
- [ ] `npm install` (if dependencies are missing)
- [ ] `npm run build` (creates `out/`)
- [ ] `firebase deploy --only hosting`
- [ ] Verify live URL
