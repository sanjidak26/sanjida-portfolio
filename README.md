# Sanjida Khatun — Personal Portfolio

A modern, responsive personal portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS** to showcase Sanjida Khatun's full-stack engineering background, live projects, technical skills, education, certifications, and contact information.

## Features

- **Home / Hero**: Availability status, value proposition, profile photo, quick academic & DSA metrics (`8.45 SGPA`, `200+ DSA`, `5-Star Gold SQL`), and direct **Download Resume (PDF)** action.
- **About Me**: Original engineering narrative highlighting end-to-end ownership from MongoDB schemas and NextAuth/JWT authentication to Gemini AI integrations, plus spoken languages.
- **Projects Showcase**: Real screenshots captured from live deployments (`StockEasy` and `Smart Expense Tracker`), problem-solved breakdowns, key highlights, tech tags, expandable screenshot lightbox, Live Demo links, and GitHub links.
- **Skills**: Interactive category filtering across Languages, Frameworks & Libraries, Databases & Tools, Auth & APIs, Core CS, and Key Strengths.
- **Education & Credentials**: Academic timeline (`B.Tech CSE`, `WBCHSE`, `WBBSE`), verified certifications (`Oracle University`, `IBM SkillsBuild`, `Coursera`), and achievements (`HackerRank 5-Star Gold SQL`, `200+ coding problems`, `BRAINGYM 2K23` volunteer).
- **Contact**: One-click email/phone copy, direct social links, resume download, and validated message composer.
- **Light & Dark Themes**: Accessible light-first editorial design with an instant dark mode toggle.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Quality Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deployment (Vercel)

1. Push this repository to GitHub (e.g., `github.com/sanjidak26/...`).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default Next.js framework preset (`Build Command: npm run build`, `Output Directory: .next`).
4. Deploy — all static assets including `/Sanjida_Khatun_Resume.pdf`, `/images/sanjida-profile.jpg`, and `/projects/*.png` are served from `public/`.
