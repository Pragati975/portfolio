# Pragati Rani Gouda — Portfolio

Personal portfolio of **Pragati Rani Gouda**, a B.Tech Computer Science student at Parala Maharaja Engineering College (PMEC), Brahmapur, Odisha (2024–2028). I build Android apps and AI/ML projects.

**Live site:** https://pragati-gouda-portfolio.netlify.app/ <!-- replace with your Netlify or custom domain link -->

<!-- Add a screenshot: save it as docs/home.png and uncomment -->
<!-- ![Portfolio home page](docs/home.png) -->

## What's inside

- **Selected work** with project cards, filters and sorting
- **Case studies** for [RAKSHAK](src/routes/work.rakshak.tsx) (Smart India Hackathon 2025 Grand Finale) and [PMEC EventVerse](src/routes/work.eventverse.tsx)
- **Lab / Experiments** for smaller builds and coursework
- **Skills, timeline and achievements**, each skill linked to the projects that use it
- **Build notes** blog on Android development
- **Contact form** with validation, sending through a backend function
- Smooth scrolling, custom cursor, responsive layout, and accessible tab and keyboard controls

## Featured projects

| Project | What it is | Stack |
| --- | --- | --- |
| **RAKSHAK** | AI-powered situational awareness system; SIH 2025 Grand Finale (team project, Android client and UI) | Android, Kotlin, Maps, Firebase |
| **PMEC EventVerse** | Role-based campus event management app (Student, Organizer, Admin) with QR check-in | Kotlin, Jetpack Compose, Firebase, ZXing, Cloudinary, Gemini API |
| **TaskFlow** | Android productivity app with groups, subtasks, reminders and repeats | Kotlin, Compose, MVI, Hilt, Room, DataStore |

## Tech stack

- **Framework:** TanStack Start (React 19, TypeScript, file-based routing, SSR)
- **Styling:** Tailwind CSS, shadcn/ui components
- **Animation:** Framer Motion
- **Backend:** Supabase for the contact form
- **Testing:** Vitest
- **Hosting:** Netlify

## Run locally

Requires Node.js 22 or newer.

```bash
git clone https://github.com/Pragati975/portfolio.git
cd portfolio
npm install
cp .env.example .env     # on Windows: copy .env.example .env
npm run dev
```

Open the address shown in the terminal, usually http://localhost:8080.

### Environment variables

Copy `.env.example` to `.env` and fill in your own values. The site renders without them, but the contact form needs the Supabase values. Never commit `.env`.

### Useful scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
| `npm test` | Run unit tests |
| `npm run lint` | Lint the code |

## Deploy to Netlify

The repo includes a `netlify.toml`. Import the repo in Netlify, add the environment variables from `.env.example` under Site configuration → Environment variables, then deploy.

## Project structure

```
src/
  components/site/   Page sections (Hero, FeaturedWork, Lab, Timeline, Contact, ...)
  routes/            Pages: home, blog, contact, and the case studies
  lib/               Portfolio data, validation, blog content
  integrations/      Backend client
public/              Favicon and static assets
tests/               Unit tests
```

To edit the content, start with `src/lib/portfolio-data.ts` (projects, skills, links) and `src/lib/blog-data.ts` (blog posts).

## Contact

- Email: pragatigouda44@gmail.com
- LinkedIn: [pragati-rani-gouda](https://www.linkedin.com/in/pragati-rani-gouda-8515aa326)
- GitHub: [Pragati975](https://github.com/Pragati975)

## License

© Pragati Rani Gouda. Source is shared for reference. Please don't copy the content, projects or branding as your own.
