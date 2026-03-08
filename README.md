# 🚀 Dilshodbek Gulomov | Developer Portfolio

Welcome to my personal portfolio built with **React + Vite** — a fast, minimal, and elegant showcase of my skills and projects, with a small **Express + PostgreSQL** API powering the personal blog (logbook).

---

## 🛠 Tech Stack

**Frontend**
- ⚛️ React 19 + React Router — Component-based UI
- ⚡ Vite — Lightning-fast development
- 🎨 Tailwind CSS — Utility-first styling
- 💌 EmailJS — Contact form integration
- 🎞️ GSAP & Framer Motion — Scroll-triggered animations and UI transitions
- 🌀 Lenis — Smooth scrolling experience
- 🧼 ESLint — Code quality & consistency

**Backend**
- 🟢 Node.js + Express 5
- 🐘 PostgreSQL (`pg`)

---

## ✨ Features

- 🚀 Super-fast load with Vite
- 📱 Responsive design
- 💬 Working contact form
- 📝 Personal blog (logbook) with search and sorting
- ✨ Clean animations and smooth scroll effects using GSAP & Lenis
- 🎯 Polished, user-friendly UI

---

## 📁 Project Structure

```
.
├── backend/                  # REST API (deployed on Render)
│   ├── server.js             # Entry point – starts the HTTP server
│   └── src/
│       ├── app.js            # Express app: middleware + route mounting
│       ├── config/env.js     # Environment variables in one place
│       ├── db/pool.js        # PostgreSQL connection pool
│       ├── routes/           # URL → controller mapping
│       ├── controllers/      # Request handlers
│       └── middlewares/      # 404 + error handling
│
└── frontend/                 # React SPA (deployed on Vercel)
    ├── public/               # Static files (images, sounds, robots.txt, sitemap)
    └── src/
        ├── main.jsx          # React entry
        ├── App.jsx           # Intro flow + app shell
        ├── routes/           # Route definitions
        ├── pages/            # One component per route
        ├── components/
        │   ├── layout/       # Navbar, Footer
        │   ├── intro/        # Enter screen, Loader
        │   ├── logbook/      # Blog card + modal
        │   ├── common/       # Shared building blocks (images…)
        │   └── ui/           # Reusable animated UI primitives
        ├── data/             # Static content (projects, skills)
        ├── services/         # API calls (axios)
        ├── config/           # Environment-based settings
        ├── lib/              # Helpers (cn, blog utils)
        └── assets/           # Bundled assets
```

Imports inside `frontend/src` use the `@/` alias (e.g. `@/components/layout/Navbar`).

---

## 🧑‍💻 Getting Started

```bash
# Frontend
cd frontend
cp .env.example .env      # optional – sensible defaults are built in
npm install
npm run dev               # http://localhost:5173

# Backend
cd backend
cp .env.example .env      # set DATABASE_URL
npm install
npm run dev               # http://localhost:3000
```

| Command | Where | What it does |
|---|---|---|
| `npm run dev` | frontend / backend | Start the dev server |
| `npm run build` | frontend | Production build into `dist/` |
| `npm run lint` | frontend | Run ESLint |
| `npm start` | backend | Start the API in production |
