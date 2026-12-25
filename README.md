# Praveen Nagarajan — Associate Software Engineer Portfolio

A fast, zero-dependency **HTML + CSS + Vanilla JS** portfolio crafted with a **Dark Modern + Spring Boot (`200 OK`)** aesthetic and an interactive REST API Console.

## Files
- `index.html` — Structure & resume-backed content
- `styles.css` — Dark/Light themes, responsive layout, architecture diagrams & syntax styling
- `script.js` — Interactive hero console, REST API playground, project filtering, architecture modal, clipboard copy, and `mailto:` contact form

## Local Preview
Open `index.html` directly in your browser, or run a quick local server:

```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Adding Your Resume PDF Safely
Before deploying publicly, create a **public-safe version** of your resume (remove sensitive details like Passport Number and Date of Birth), then save it to:

```text
assets/Praveen_Resume.pdf
```

Both **Resume** download buttons (`navbar` and `contact` section) are pre-wired to that path.

## Free Deployment Options
- **GitHub Pages:** Push this folder to a repository (e.g., `mnpraveen05.github.io`) and enable **Settings → Pages → Deploy from branch (`main`)**.
- **Netlify:** Drag and drop the `praveen-portfolio` folder onto [Netlify Drop](https://app.netlify.com/drop) for an instant live link.
