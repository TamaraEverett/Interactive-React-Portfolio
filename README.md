# React Portfolio (Starter)

A ready-to-run React portfolio scaffold, styled like a code editor: a tab
bar for navigation, a file-explorer sidebar listing your 8 weekly
challenges, a homepage ("README.md"), and a filterable projects gallery
("projects.js").

Everything in here is **placeholder content** — swap it out with your own
before you deploy.

## Links

GitHub repo link: https://github.com/TamaraEverett/Interactive-React-Portfolio.git
Render live link: https://interactive-react-portfolio.onrender.com

## What's inside

```
src/
  components/
    TabBar.jsx       — top nav styled as editor tabs (Home / Projects)
    Sidebar.jsx       — file-explorer style nav, lists all 8 projects
    Footer.jsx        — contact links
    ProjectCard.jsx   — a single project card
  pages/
    Home.jsx          — intro, skills, social links
    Projects.jsx       — filterable gallery of all 8 challenges
  data/
    projects.js       — the 8 projects stored in GitHub
  hooks/
    useGithubRepos.js — optional bonus: pull repos live from GitHub API
  styles.css
```

## Customize your content

- **`src/data/projects.js`** — replace each placeholder entry with your
  real project title, stack, summary, and links.
- **`src/pages/Home.jsx`** — update your name, bio, and skills list.
- **`src/components/Footer.jsx`** and **`TabBar.jsx`** — update the
  GitHub/LinkedIn/email links (currently `your-username` / `you@example.com`).
- Drop a real `resume.pdf` into `public/` if you link to one.

## Run it locally

```bash
npm install
npm run dev
```

Visit the local URL Vite prints (usually `http://localhost:5173`).

## Deploy to Render

1. Push this project to a GitHub repo.
2. In [Render](https://render.com/), create a **new Static Site**.
3. Connect your repo.
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy — Render gives you a live URL.

See Render's [Create React App deploy guide](https://render.com/docs/deploy-create-react-app)
for more detail (the same steps apply to a Vite app).
