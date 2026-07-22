# Code By Istafa — Portfolio

Personal portfolio site for Istafa Anthony Marshall, front-end developer and product builder. Built with Next.js (App Router) and TypeScript, showcasing shipped projects — from client websites to a published App Store app — along with skills, services, and a way to get in touch.

**Live site:** [istafamarshall.com](https://istafamarshall.com)

---

## Features

- **Hero** — introduction and calls to action.
- **About Me** — background, and a highlight of the most recent build.
- **Services** — the types of projects available to build (business sites, landing pages, app interfaces, prototypes, etc.).
- **Portfolio** — a "Selected Work" teaser on the homepage plus a full `/portfolio` grid, each project linking to its own case-study page (`/portfolio/[slug]`) with problem/solution/result, tech stack, and live links.
- **Skills** — categorized technical skills.
- **Contact** — a form that emails submissions via Mailjet, plus direct social links.

---

## Tech Stack

- **Framework:** Next.js 14 (App Router) + React 18
- **Language:** TypeScript
- **Styling:** CSS Modules with a shared dark design system (`app/globals.css`)
- **Icons:** react-icons
- **Email:** node-mailjet (contact form delivery)
- **Hosting:** Vercel

Portfolio project data lives in one shared file, `lib/projects.ts`, consumed by the homepage highlights, the full portfolio grid, and each project's detail page — add or edit a project there and it shows up consistently everywhere.

---

## Getting Started

1. Clone the repository:
   ```
   git clone https://github.com/ISTAFAMARSHALL/portfolio.git
   cd portfolio
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up environment variables (see below).

4. Start the development server:
   ```
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

The contact form sends email through Mailjet and requires an API key pair. Create a `.env.local` file in the project root:

```
MJ_APIKEY_PUBLIC=your_mailjet_public_key
MJ_APIKEY_PRIVATE=your_mailjet_private_key
```

For the deployed site, set the same two variables in the Vercel project's Environment Variables settings.

The `From`/`To` addresses are set in `pages/api/send-email.js` — that address must be a **verified sender** in your Mailjet account, or sends will fail even with valid API keys.

---

## Available Scripts

- `npm run dev` — start the local development server
- `npm run build` — create a production build
- `npm run start` — run the production build locally
- `npm run lint` — run ESLint

---

## License

This project is licensed under the MIT License.
