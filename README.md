# Vimalraj — Full Stack Developer Portfolio

A fast, interactive 3D portfolio built with React, TypeScript, Vite and React Three Fiber.
It presents Vimalraj's experience, skills, anonymised case studies and services, and includes a
working contact form.

**Highlights**

- **3D hero.** An interactive "application layers" scene (UI → API → Database) with particles and
  pointer parallax. It is loaded only after the page is interactive and idle, so it never blocks
  the first render.
- **Adapts to the device.**
  - Low-end devices, Data Saver and machines without hardware-accelerated WebGL get a static
    illustration instead of the 3D scene.
  - Shaders compile off the main thread before the first frame.
  - Rendering pauses whenever the hero is off-screen.
- **Smooth, restrained motion.**
  - Smooth scrolling (Lenis), plus GSAP ScrollTrigger and Motion reveals.
  - A custom cursor on desktop only.
  - Full `prefers-reduced-motion` support: no smooth scrolling, no entrance animations, and a
    static 3D frame.
- **Case study pages** at `/projects/:slug`, with their own SEO metadata and previous/next navigation.
- **Contact form.**
  - Validation, loading, success and error states.
  - Spam protection: honeypot, minimum fill time, rate limit and link limit.
  - Formspree or EmailJS, configured through environment variables, with a `mailto:` fallback.
- **SEO.**
  - Open Graph and Twitter cards, JSON-LD (`Person` and `WebSite`), canonical URLs.
  - `sitemap.xml` and `robots.txt` are generated at build time.
  - A real 404 page served with HTTP 404.
- **Accessibility.** Semantic landmarks, a skip link, a focus-trapped mobile menu, visible focus
  styles and `aria-live` form feedback. axe-core reports no violations on the home, case study and
  404 pages.

## Tech stack

| Area | Tools |
| --- | --- |
| Core | React 19, TypeScript 6, Vite 8 |
| 3D | Three.js, React Three Fiber, Drei |
| UI and motion | Tailwind CSS 4, GSAP (ScrollTrigger), Motion, Lenis, Lucide icons |
| App | React Router 7, React Hook Form |
| Contact | Formspree or EmailJS (REST API, no SDK) |
| Quality | ESLint (typescript-eslint, React Hooks, React Refresh), `tsc` strict mode |
| Hosting | Vercel |

SEO tags are handled by a small built-in `<Seo>` component (`src/components/Seo.tsx`) instead of
React Helmet. React Helmet Async does not support React 19, and React 19 does not need it.

## Getting started

**Prerequisites:** Node.js **20.19+** (22.x recommended; this project was built and tested on
22.13) and npm.

```bash
npm ci            # install exact dependency versions from package-lock.json
npm run dev       # start the dev server at http://localhost:5173
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Type-checks (`tsc -b`), then builds the production site into `dist/` |
| `npm run preview` | Serves the production build locally at http://localhost:4173 |
| `npm run lint` | Runs ESLint over the project |
| `npm run typecheck` | Runs the TypeScript compiler without writing files |

`vite preview` does not apply `vercel.json`. For example, it serves the SPA for unknown URLs with
status 200 instead of 404. The real routing and headers apply once the site is deployed on Vercel.

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values you need. Every variable is optional.
Only `VITE_`-prefixed variables reach the browser, and all of the ones below are public
identifiers, not secrets.

| Variable | Purpose |
| --- | --- |
| `VITE_SITE_URL` | Public URL without a trailing slash, e.g. `https://vimalraj.vercel.app`. Used for canonical and Open Graph URLs, `sitemap.xml` and `robots.txt`. On Vercel, if it is empty, the project's production domain (`VERCEL_PROJECT_PRODUCTION_URL`) is used automatically. |
| `VITE_FORMSPREE_FORM_ID` | Formspree form ID (option A). |
| `VITE_EMAILJS_SERVICE_ID` | EmailJS service ID (option B). |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS template ID (option B). |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS public key (option B). |

Vite inlines these values at **build time**. After changing them on Vercel, redeploy.

### Contact form setup

Configure **one** provider. If both are configured, Formspree is used. If neither is configured,
**Send message** opens the visitor's email app with the message pre-filled, and the form tells
them so.

**Option A: Formspree (simplest)**

1. Create a free account at <https://formspree.io> and add a new form.
2. Copy the form ID from its endpoint: `https://formspree.io/f/<FORM_ID>`.
3. Set `VITE_FORMSPREE_FORM_ID=<FORM_ID>`.
4. In the Formspree form settings, you can restrict submissions to your domain.

**Option B: EmailJS**

1. Create an account at <https://www.emailjs.com>.
2. Add an email service and note its **Service ID**.
3. Create an email template that uses these variables: `{{from_name}}`, `{{from_email}}`,
   `{{reply_to}}`, `{{enquiry}}` and `{{message}}`. Set the template's *Reply-To* to
   `{{reply_to}}`. Note its **Template ID**.
4. Copy your **Public Key** from *Account → General*.
5. Set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY`.
6. Under *Account → Security*, you can restrict requests to your domain.

The Content Security Policy in `vercel.json` already allows `formspree.io` and `api.emailjs.com`.

## Editing content

All text lives in typed data files. The components read from them, so you rarely need to touch
JSX.

| File | Contents |
| --- | --- |
| `src/data/profile.ts` | Name, role, tagline, email, phone, location, **social links**, resume file, availability, languages, career start date |
| `src/data/experience.ts` | Job entry, highlights, tech used, About timeline |
| `src/data/projects.ts` | Case studies (overview, problem, solution, features, stack, visual, optional `liveUrl` and `githubUrl`) |
| `src/data/skills.ts` | Skill groups and levels (`core`, `familiar`, `learning`), plus the extra toolkit list |
| `src/data/services.ts` | Freelance services |
| `src/data/education.ts` | Degree and training |

Notes:

- **Years of experience** are calculated from `careerStart` (`2023-09-01`), so labels such as
  "3+ years" and "3 yrs 3 mos" stay current without edits.
- **LinkedIn and GitHub.** Fill in `profile.social.linkedin` and `profile.social.github` with full
  URLs. Empty values are hidden everywhere: navbar menu, contact section, footer and JSON-LD
  `sameAs`.
- **Resume.** Replace `public/Vimalraj_Full_Stack_Developer_Resume.pdf`, keeping the same file
  name. Visitors download it under that name.
- **Project links.** Add `liveUrl` and/or `githubUrl` to a project and "Live demo" / "Source code" buttons
  appear on its case study page. Confidential client projects should keep these empty.
- **Social preview image.** Replace `public/og-image.png` (1200 × 630). The favicons and app icons
  are also in `public/`.

## Project structure

```
public/                    static files copied as-is (resume, icons, OG image, manifest)
src/
  animations/              GSAP registration and shared Motion variants
  assets/                  bundled static assets (film-grain texture)
  components/              layout and UI components (navbar, footer, cards, contact form, cursor…)
    icons/                 brand icons (GitHub, LinkedIn)
    ui/                    small primitives (buttons, chips, headings, reveal)
  data/                    all content: profile, experience, projects, skills, services, education
  hooks/                   media queries, active section, visibility, smooth-scroll API
  layouts/                 MainLayout (navbar, smooth scrolling, footer, scroll handling)
  pages/                   HomePage, ProjectPage (case study), NotFoundPage
  sections/                Hero, About, Skills, Experience, Projects, Services, Education, Contact
  styles/                  Tailwind theme and global styles
  three/                   React Three Fiber scene (lazy-loaded chunk)
  utils/                   contact providers, SEO helpers, device detection, date maths
index.html                 HTML shell, metadata, inline loader, noscript fallback
vite.config.ts             build config and SEO plugin (sitemap, robots, JSON-LD, 404.html)
vercel.json                Vercel build settings, rewrites, caching and security headers
```

## Performance notes

- The initial JavaScript is split into vendor chunks (React, GSAP, Motion) plus a small app chunk.
- **three.js is a separate chunk** (~245 kB gzip). It is downloaded only after:
  1. the loader finishes,
  2. the hero entrance animation has played, and
  3. the browser is idle.
- The 3D scene is skipped entirely on:
  - Data Saver connections;
  - devices with ≤ 2 CPU cores or ≤ 2 GB memory;
  - browsers that only offer software WebGL (no GPU acceleration).
- Phones and mid-range devices render fewer particles at a lower pixel ratio without antialiasing.
  `PerformanceMonitor` lowers the resolution further if the frame rate drops.
- The contact form code (React Hook Form) loads only when the visitor scrolls near the contact
  section.
- Fonts are self-hosted (Fontsource). The Latin subsets are preloaded.

## Deploying

### 1. Push the code to GitHub

```bash
git init -b main          # skip if the repository already exists
git add .
git commit -m "Initial commit: portfolio"
```

Create an **empty** repository on GitHub (no README, `.gitignore` or license), then:

```bash
git remote add origin https://github.com/<your-username>/<repository-name>.git
git push -u origin main
```

`.env.local` and other `.env*` files are git-ignored. Only `.env.example` is committed.

### 2. Import the repository into Vercel

1. Sign in at <https://vercel.com> with GitHub, then choose **Add New… → Project** and import the
   repository.
2. Vercel detects **Vite**. Check these settings (they are also pinned in `vercel.json`):
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm ci`
3. Under **Environment Variables**, add the contact form variables (and `VITE_SITE_URL` if you
   use a custom domain) for the **Production** and **Preview** environments.
4. Click **Deploy**.
5. Every push to `main` then deploys to production, and every other branch or pull request gets a
   preview URL.

**Custom domain:** add it in *Project → Settings → Domains*, set `VITE_SITE_URL` to
`https://your-domain`, then redeploy so the canonical URLs, sitemap and Open Graph tags use it.

**Vercel CLI alternative:**

```bash
npm i -g vercel
vercel          # link the project and create a preview deployment
vercel --prod   # deploy to production
```

### 3. Check the live site

Before sharing the URL, verify on the deployed site:

- [ ] Home page loads on desktop and mobile with no console errors, and the 3D scene appears on
      desktop.
- [ ] Every navbar and footer link scrolls to its section, including from a case study page.
- [ ] `/projects/asset-tracking-management-system` (or any case study) loads directly and on
      refresh.
- [ ] An unknown URL such as `/does-not-exist` shows the branded 404 page.
- [ ] **Download Resume** saves `Vimalraj_Full_Stack_Developer_Resume.pdf`.
- [ ] The contact form sends a test message, and the message arrives in your inbox.
- [ ] `/robots.txt` and `/sitemap.xml` list your real domain.
- [ ] The social preview is correct (for example, paste the URL into a LinkedIn post draft or
      <https://www.opengraph.xyz>).

## Content and confidentiality

The client and company projects are presented as **anonymised case studies**:

- no client names, company data, credentials, endpoints, screenshots or source code;
- project visuals are abstract, representative illustrations;
- each case study describes only the work Vimalraj personally did.

## License

© Vimalraj. All rights reserved. The code structure may be used as a reference. The personal
content (text, resume and images) may not be reused.
