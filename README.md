# Siddik M. — Personal Developer Portfolio

A dark-themed, responsive personal portfolio website built for **Siddik M.** (Software Developer | Full Stack Developer | Computer Science Graduate) using **React**, **Vite**, **modern CSS**, and **Lucide React**.

## Features

- **Precision dark aesthetic** — Deep obsidian and midnight navy palette with restrained electric blue/cyan accents, thin borders, and selective glassmorphism.
- **Sticky responsive navigation** — Smooth scrolling, active section tracking via `IntersectionObserver`, mobile slide-out drawer, and direct Resume download trigger.
- **Hero section** — Entrance animations, subtle interactive cursor spotlight over an architectural grid, availability badge, location, primary CTAs, social links, and a clean portrait placeholder.
- **About & Developer Profile** — Clear summary, focus areas, and profile card with structured metadata.
- **Categorized Technical Skills** — Organized across Programming Languages, Frontend, Backend, Database, and Tools with Lucide icons and no fabricated percentages.
- **Featured Projects showcase** — Custom inline SVG architectural visuals for all four projects, real GitHub link only for *Rumour Detection Using OCR & LLM*, and an accessible detail modal with workflow overview and capabilities.
- **Internship & Education timelines** — Accurately presents the AI & Machine Learning Internship at Eagle Tech Softclu and B.Tech CSE (2026, First Class) education.
- **Validated Contact Form** — Client-side validation with honest messaging (no fake backend submission), plus one-click *Open in Email App* (`mailto:`) and *Copy Message* actions.
- **Real Resume PDF check** — Verifies `/Siddik_M_Resume.pdf` exists and has a PDF content type before downloading; shows a graceful notification if not yet uploaded.
- **SEO & Accessibility** — Semantic HTML landmarks, Open Graph metadata, SVG favicon, skip link, keyboard-accessible modal, focus states, and `prefers-reduced-motion` support.

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── profile-photo.jpg        # Optional: add your photo here
│   └── Siddik_M_Resume.pdf      # Add your resume PDF here
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectArtwork.jsx
│   │   ├── ProjectModal.jsx
│   │   ├── Projects.jsx
│   │   ├── Reveal.jsx
│   │   ├── Skills.jsx
│   │   └── Toast.jsx
│   ├── data/
│   │   └── portfolio.js         # Single source of truth for content
│   ├── styles/
│   │   ├── tokens.css           # Design tokens & colors
│   │   ├── global.css           # Reset, layout, buttons, animations
│   │   └── components.css       # Section & responsive styles
│   ├── utils/
│   │   └── resume.js            # Safe resume PDF existence check
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

## Getting Started Locally

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal (default: `http://localhost:5173`).

### Available Scripts

- `npm run dev` — Starts the Vite development server.
- `npm run build` — Builds the optimized production bundle into `dist/`.
- `npm run preview` — Previews the production build locally.

## How to Replace Your Resume PDF

1. Export your resume as a PDF named **`Siddik_M_Resume.pdf`**.
2. Place it inside the `public/` directory:
   ```text
   public/Siddik_M_Resume.pdf
   ```
3. Commit and redeploy. The **Resume** and **Download Resume** buttons will automatically detect the PDF and download it.

> If the PDF is not present yet, clicking the download button displays a polite notification instead of triggering a broken download.

## How to Add Your Real Profile Photograph

1. Prepare a clear portrait image (recommended aspect ratio: **4:5**, minimum **800×1000 px**, JPG/PNG/WebP).
2. Save it inside the `public/` directory as:
   ```text
   public/profile-photo.jpg
   ```
   *(If you use `.png` or `.webp`, update `profilePhoto` in `src/data/portfolio.js` accordingly.)*
3. Refresh the site — the image automatically replaces the geometric monogram placeholder.

## Connecting a Real Contact Form Backend (Optional)

The contact form currently validates inputs on the client and provides **Open in Email App** and **Copy Message** buttons so no messages are ever falsely reported as sent. If you want automated email delivery later, connect a service such as Formspree, EmailJS, Web3Forms, or a Vercel Serverless Function inside `handleSubmit` in `src/components/Contact.jsx`.

## Deployment

### Vercel (Recommended)

This project includes a ready-to-use `vercel.json`.

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and import the repository.
3. Vercel automatically detects **Vite**:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy**.

### GitHub Readiness Checklist

- [ ] Add `public/Siddik_M_Resume.pdf`
- [ ] Add `public/profile-photo.jpg` (optional)
- [ ] Run `npm run build` locally to confirm a clean build
- [ ] Verify all external links (GitHub, LinkedIn, email)
