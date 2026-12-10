<div align="center">
  
# MNS Baanu's Portfolio
  
A modern, responsive personal portfolio website showcasing my skills, projects, education, experience, and certifications.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Portfolio-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://mnsbaanu-portfolio.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-MNSBaanu-181717?style=for-the-badge&logo=github)](https://github.com/MNSBaanu)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-MNS%20Baanu-0A66C2?style=for-the-badge&logo=linkedin)](https://lk.linkedin.com/in/mns-baanu)

</div>

## Features

* Responsive design for all devices
* Progressive Web App (PWA) with offline support
* Smooth animations with Framer Motion
* SEO optimized with meta tags and structured data
* Contact form with EmailJS integration
* CV viewer with PDF download
* AI chat assistant (Gemini) that answers questions about the portfolio
* Story-style project showcase with auto-advance, swipe and technology filters
* Modern and interactive UI

## Tech Stack

* React 18
* TypeScript
* Tailwind CSS
* Framer Motion
* Vite
* EmailJS
* Gemini API (Vercel serverless function)
* Vercel

## Getting Started

```bash
git clone https://github.com/MNSBaanu/MyPortfolio.git
cd MyPortfolio
npm install
cp .env.example .env
npm run dev
```

Fill in `.env` with your EmailJS keys. `GEMINI_API_KEY` is only read by the `api/chat.ts` Vercel function, so set it in the Vercel project settings (or use `vercel dev` locally). Without it, the chat assistant falls back to built-in answers.

The assistant uses confirmed project status and contribution details from `projectContext` in `src/data/portfolio.ts`. Its local fallback supports project follow-ups, technology queries and job-description skill matching. Answers include clickable URLs, and the reset button starts a fresh conversation. Unlisted project statuses remain unspecified.

Other scripts: `npm run build`, `npm run preview`, `npm run lint`, `npm run typecheck`, `npm run test:assistant` (local answer checks and a stubbed API request), `npm run audit`. `src/registerSW.ts` registers the service worker for offline caching. CI (`.github/workflows/ci.yml`) runs lint, typecheck, the assistant checks and the build on every push and PR.

After changing CV content in `src/data/portfolio.ts`, run `npm run cv` to regenerate `public/assets/cv/MNSBaanu_CV.pdf` (needs Chrome or Edge installed), then commit the PDF.

## Project Structure

```
api/chat.ts                 Vercel function for the chat assistant (Gemini)
emailjs/contact-template.html  EmailJS email template (paste into the EmailJS dashboard)
public/assets/brand/        Logo, favicon, icons, profile and OG image
public/assets/projects/     Project cover images (WebP)
public/assets/stack/        Technology logos for the Stack section (SVG)
public/assets/cv/           Generated CV PDF
scripts/                    CV PDF generator and assistant checks
src/components/layout/      Identity panel, section wrapper, background, error boundary, SEO
src/components/sections/    Page sections (Summary, Experience, Work, ProjectPost, Stack, Education, Contact)
src/components/overlays/    CV viewer and chat assistant
src/context/                Light and dark theme
src/hooks/                  Dialog focus and Escape handling
src/lib/                    Offline assistant answers and shared helpers
src/data/portfolio.ts       All portfolio content
```

## Customization

Update the portfolio content in:

`src/data/portfolio.ts`

You can update:

* Personal information
* Skills and technologies
* Education and experience
* Projects (all projects are shown; those in `brief.projectSummaries` come first, in that order, with their concise case-study text; technology filters search all projects)
* Certifications
* Social links

## Contact

* **Email:** [sbaanukghsbio21@gmail.com](mailto:sbaanukghsbio21@gmail.com)
* **LinkedIn:** [linkedin.com/in/mns-baanu](https://lk.linkedin.com/in/mns-baanu)
* **GitHub:** [github.com/MNSBaanu](https://github.com/MNSBaanu)

## Suggestions & Feedback

Have a suggestion to improve the portfolio?

Feel free to open an **Issue** or share your feedback. All constructive suggestions are welcome!

## License

This project is for personal portfolio use.

---

<div align="center">

**Built with ❤️ MNSBaanu** 

</div>


