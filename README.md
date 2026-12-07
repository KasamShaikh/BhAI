# Bhai — Your AI Companion

> Not just AI. A brother who's got your back.

A learning-focused website for **Bhai** — a friendly guide to understanding AI, trying practical projects, and growing confidence.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Lucide React** (icons)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Install & Run

```bash
# Navigate to project
cd bhai-website

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000/BhAI/](http://localhost:3000/BhAI/) in your browser.

### Build for Production

```bash
npm run build
```

The static site is generated in `out/`. Deploy the contents of that folder
with GitHub Pages; this configuration assumes the repository is named
`BhAI` and uses the `/BhAI/` base path. If using a custom domain later,
update `basePath` in `next.config.ts`.
`npm start` is not supported with static export.

The contact form, admin inbox, API routes, SQLite storage, and email
notifications are disabled for the static version. The original form and
dashboard are preserved in `app/_disabled/`, and the API routes in `app/_api/`.
To restore them, move them back to their original routes and remove the static
export configuration; they require a server and suitable persistent storage.

Keep `.env.local` and `data/` private: they may contain credentials and
inquiries. They are excluded by `.gitignore`, but check before publishing.

## Project Structure

```
bhai-website/
├── app/
│   ├── layout.tsx        # Root layout with SEO meta tags
│   ├── page.tsx          # Home page (all sections)
│   └── globals.css       # Global styles, theme, animations
├── components/
│   ├── Navbar.tsx        # Sticky navigation bar
│   ├── Hero.tsx          # Hero section with CTA
│   ├── Services.tsx      # 4 service cards
│   ├── About.tsx         # About Bhai section
│   ├── HowItWorks.tsx   # 3-step journey flow
│   ├── SocialProof.tsx  # Stats + testimonials
│   ├── CallToAction.tsx # Final CTA section
│   └── Footer.tsx       # Footer with social links
├── public/              # Static assets
├── package.json
├── tsconfig.json
├── next.config.ts
└── postcss.config.mjs
```

## Features

- Responsive, learning-first homepage
- Learning paths, practical guidance, and community-focused sections
- Static contact and admin notices while server features are disabled
- SEO metadata and modular React components

## License

MIT
