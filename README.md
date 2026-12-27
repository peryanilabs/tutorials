# Peryani Labs — Static Tutorial Website

A responsive, no-build static website starter for programming tutorials. It uses plain HTML, CSS, and JavaScript, with no frameworks, package manager, or external dependencies.

## Preview locally
Open `index.html` in a browser. For a local server, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages
1. Create a GitHub repository (for example, `peryani-learning-hub`).
2. Upload the contents of this folder to the repository root. Make sure `index.html` is at the root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. GitHub will provide your published website URL.

## Customize
- Edit course cards in `index.html`.
- Add or update course curriculum data in `assets/course.js`.
- Change colors, spacing, and typography in `assets/styles.css`.
- Replace `hello@example.com` with your contact email.
- Add real lesson pages and link them from the curriculum. Current lesson descriptions are dummy content.

## Notes
- GitHub Pages compatible: relative paths, static files only.
- No server-side code, database, login, or payment functionality.
- Search and category filters run in the browser.


## VU assignment guidance demo
- `assignments.html` contains an expandable Virtual University study tree.
- `assignment.html` is a sample topic guidance page loaded with URL parameters.
- Replace the sample course codes, assignment names and demo explanations with verified course material before publishing.
