<<<<<<< HEAD
# Shaik Ameer Riyaz | Portfolio

A dark, responsive personal portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide React. It is a static site, ready for free hosting on Cloudflare Pages.

## Project structure

```
src/
  components/      Navbar, Hero, About, Skills, Experience, Projects,
                   Education, Certifications, Publications, Contact, Footer
    ui/            Shared Section and Reveal components
  data/            All content lives here (profile, skills, experience,
                   projects, certifications, publications)
  hooks/           useActiveSection (navbar highlighting)
  styles/          Tailwind entry and global styles
  App.tsx
  main.tsx
public/
  resume.pdf       Resume served by the Download Resume buttons
  favicon.svg
  robots.txt
```

To change any text, link or skill, edit the matching file in `src/data/`. No component code needs to change.

## Local setup

Requirements: Node.js 18 or newer and npm.

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:5173.

## Build

```bash
npm run build     # type-checks, then builds to dist/
npm run preview   # serves the production build locally
```

## Replace the resume

`public/resume.pdf` is what both Download Resume buttons serve. Replace it with your own resume, keeping the file name `resume.pdf`. The suggested download name is set in `src/data/profile.ts` (`resumeFileName`).

## Add public project links

Case studies are private by default because they come from government and enterprise work. If you later publish a repository or demo, set `repoUrl` on that project in `src/data/projects.ts` and a "View repository" button replaces the confidentiality note.

## GitHub setup

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/AmeerRiyaz/<repo-name>.git
git push -u origin main
```

Create the empty `<repo-name>` repository on GitHub first.

## Deploy to Cloudflare Pages

1. Sign in to the Cloudflare dashboard and open **Workers & Pages**.
2. Choose **Create application**, then the **Pages** tab, then **Connect to Git**.
3. Authorize GitHub and select your portfolio repository.
4. Use these build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variable (optional):** `NODE_VERSION` = `20`
5. Select **Save and Deploy**. Every push to `main` redeploys automatically.

Your site is published at `https://<project-name>.pages.dev`. You can add a custom domain later under the project's **Custom domains** tab.

### Direct upload alternative

```bash
npm run build
npx wrangler pages deploy dist --project-name <project-name>
```

## Tech stack

React 18, TypeScript, Vite, Tailwind CSS 3, Framer Motion, Lucide React.
=======
# Portfolio
>>>>>>> 3188be2587b010dd2a9671dabf8bf3ac7b472f8d
