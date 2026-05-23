# 📝 My Todo App

A simple todo app built to learn development, GitHub, and CI/CD from scratch.

🔗 **Live app:** `https://YOUR-USERNAME.github.io/todoapp`

---

## What this project teaches

| Concept | Where it is |
|---|---|
| HTML structure | `index.html` |
| CSS styling | `style.css` |
| JavaScript logic | `app.js` |
| Version control | Git + GitHub |
| CI/CD pipeline | `.github/workflows/deploy.yml` |
| Live hosting | GitHub Pages |

## How to run locally

1. Download or clone this repo
2. Open `index.html` in any browser
3. That's it — no installs needed

## How to deploy changes

1. Edit any file
2. Commit and push to GitHub
3. GitHub Actions automatically validates and deploys
4. Live site updates in ~60 seconds

## Project structure

```
todoapp/
├── index.html                      # App structure
├── style.css                       # All styling
├── app.js                          # All logic
├── README.md                       # This file
└── .github/
    └── workflows/
        └── deploy.yml              # CI/CD pipeline
```

## CI/CD pipeline explained

Every push to `main` triggers two automated jobs:

1. **Validate** — checks all files exist and are correct
2. **Deploy** — publishes the site to GitHub Pages

If validation fails, deployment is blocked. You always see exactly what went wrong in the Actions tab.
