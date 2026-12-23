<div align="center">

# Anmol Mehta — Developer Portfolio

**Software Architect · Full-Stack Engineer · Technical Editor**

An editorial, CMS-powered developer portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**, featuring live GitHub showcase integration, a technical blog, interactive case studies, and a `⌘K` command palette.

[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-4.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-10-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

</div>

---

## ✨ Highlights

- **CMS-Hydrated Content (`PortfolioContext`)** — Hero status, bio, experience timeline, testimonials, social links, and contact availability sync dynamically from the backend CMS (`portfolio-backend`), with graceful static fallbacks. Experience and testimonials stay hidden until real entries exist in the CMS.
- **Interactive `⌘K` Command Palette** — Instant keyboard navigation across sections, pages, and external links.
- **Filterable Project Archive & Case Studies** — Category filters, archive status handling, and dedicated `/projects/:id` detail pages.
- **Live GitHub Showcase** — Displays connected GitHub profile stats and featured repositories fetched via backend caching.
- **Technical Blog Engine** — Featured articles showcase, full `/blogs` index, `/blogs/:slug` reader view with `@tailwindcss/typography`, likes, and sharing.
- **SEO & Social Metadata** — Managed with `react-helmet-async` for clean Open Graph and document titles.

---

## 🛠 Tech Stack

| Layer | Technologies |
| --- | --- |
| **Core** | React 18, React Router v6, Vite |
| **Styling & Motion** | Tailwind CSS, `@tailwindcss/typography`, Framer Motion |
| **3D & Visuals** | Three.js, `@react-three/fiber`, `@react-three/drei`, `react-tilt` |
| **Data & Networking** | Axios, React Context API |
| **SEO & Tooling** | `react-helmet-async`, ESLint, PostCSS |

---

## 📁 Project Structure

```text
dev_portfolio/
├── public/                 # Static assets
└── src/
    ├── assets/             # Icons, imagery, and media
    ├── components/         # Hero, Navbar, About, Experience, Tech, Works,
    │                       # GitHubShowcase, BlogShowcase, Feedbacks,
    │                       # Contact, Footer, CommandPalette
    ├── constants/          # Fallback content & navigation config
    ├── context/            # PortfolioContext (CMS hydration)
    ├── hoc/                # SectionWrapper layout HOC
    ├── pages/              # ProjectDetail, BlogList, BlogDetail
    ├── utils/              # Axios API client & service helpers
    ├── App.jsx             # Routes & page composition
    └── index.css           # Tailwind layers, radial gradients & grid styles
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `18+` (tested on Node 24)
- **npm** `9+`
- Running instance of `portfolio-backend` (optional — falls back to local constants when offline)

### 1. Clone & Install

```bash
git clone https://github.com/phoenix-am/dev-portfolio.git
cd dev-portfolio
npm install
```

### 2. Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:3030/api/v1
```

> If omitted, the API client defaults to `http://localhost:3030/api/v1`.

### 3. Run Locally

```bash
npm run dev
```

The app will start on **`http://localhost:8081`**.

---

## 📜 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts Vite dev server on port `8081` (`--host`) |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint across `.js` and `.jsx` files |

---

## 🔗 Ecosystem

This frontend is part of a three-repo portfolio architecture:

- **`dev-portfolio`** *(this repo)* — Public developer portfolio & technical blog
- **`admin-panel`** — Private dashboard for managing projects, blogs, comments, GitHub showcase, and CMS content
- **`portfolio-backend`** — Express + PostgreSQL REST API powering both frontends

---

<div align="center">

Built by **[Anmol Mehta](https://github.com/phoenix-am)**

</div>
