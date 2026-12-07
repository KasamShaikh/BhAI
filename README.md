# Bhai.AI

> Make AI make sense. Then make something real.

Bhai.AI is a friendly AI learning companion: **Learn** the concepts, **Ask** questions, **Build** practical projects and **Grow** your skills.

Live site: <https://kasamshaikh.github.io/BhAI/>

## Tech stack

- Next.js 15 (App Router) with static export (`output: "export"`)
- TypeScript, Tailwind CSS v4, Lucide icons
- No backend. Everything is pre-rendered to static HTML for GitHub Pages.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000/BhAI/
npm run build      # static site in out/
```

`npm start` is not supported with static export. To preview the build, serve `out/`
under the `/BhAI/` path (for example copy it into a folder named `BhAI` and serve the parent).

## Site map

| Route | Purpose |
| --- | --- |
| `/` | Home: what Bhai.AI is, four pillars, learning paths |
| `/learn/` and `/learn/<topic>/` | Eight lessons (fundamentals, GenAI, LLMs, prompting, agents, RAG, enterprise AI, responsible AI) |
| `/paths/` and `/paths/<path>/` | Six learning paths with prerequisites, objectives, sequence and exercises |
| `/ask/` | Ask Bhai chat (demo mode until a backend is configured) |
| `/build/` and `/build/<project>/` | Six guided project outlines |
| `/grow/` | Journeys, resources, challenges, community and updates (with empty states) |
| `/about/` | Philosophy and founder |
| `/contact/` | Contact form (Web3Forms) |

## Project structure

```
app/                 Routes, metadata, sitemap.ts, robots.ts, not-found.tsx
components/
  layout/            Navbar, Footer, Logo
  home/              Homepage sections
  ask/               AskBhaiChat (client component)
  ui.tsx             Buttons, badges, headings, empty states
lib/
  site.ts            Name, tagline, nav, base path and site URL
  seo.ts             pageMetadata() helper and Open Graph image
  content/           Typed content: topics, paths, projects, grow
  ask/               Ask Bhai integration layer (see below)
public/              logo.svg, og-image.png, .nojekyll
```

## Adding content

All learning content is data, so no page code changes are needed:

- **Lesson**: add an entry to `lib/content/topics.ts`.
- **Learning path**: add an entry to `lib/content/paths.ts`. Steps can point to a lesson (`topic`), a project (`project`) or an external `resource`.
- **Project**: add an entry to `lib/content/projects.ts`. Set `status: "tutorial"` once a full walkthrough exists; until then it is labelled "Guided outline".
- **Resources and challenges** on Grow: `lib/content/grow.ts`.

New entries automatically get a page, sitemap entry and links via `generateStaticParams`.
External links are checked at authoring time; re-verify them periodically.

## Ask Bhai: integration layer

The chat UI depends only on the `AskProvider` interface in `lib/ask/types.ts`.

- **Demo mode (default)**: `lib/ask/demoProvider.ts` answers from built-in notes
  (`lib/ask/knowledge.ts` plus the lesson content). The page clearly says it is a demo.
- **Live mode**: set `NEXT_PUBLIC_ASK_BHAI_ENDPOINT` at build time to the HTTPS URL of a backend you host
  (for example an Azure Function in front of Azure OpenAI or a Foundry agent).

Backend contract:

```http
POST <endpoint>
Content-Type: application/json

{ "messages": [{ "role": "user" | "assistant", "content": "..." }] }
```

```json
{ "answer": "text", "sources": [{ "title": "Optional", "href": "https://..." }] }
```

Security notes:

- Never put a model API key in this repository or in any `NEXT_PUBLIC_*` variable. The endpoint URL is public; the key stays in the backend.
- The backend must enable CORS for `https://kasamshaikh.github.io`, rate-limit requests, cap input size and apply content filtering.
- Answers are rendered as plain text, and only `https://` source links are shown.

To enable it for the GitHub Pages build, add a repository variable named `ASK_BHAI_ENDPOINT`
(Settings > Secrets and variables > Actions > Variables). The workflow passes it to the build.

## Deploying to GitHub Pages

1. In the repository, go to **Settings > Pages** and set **Source** to **GitHub Actions**.
2. Push to `main`. `.github/workflows/deploy.yml` runs `npm ci`, `npm run build` and publishes `out/`.
3. The site is served at `https://kasamshaikh.github.io/BhAI/`.

The base path `/BhAI` is set in `next.config.ts` and `lib/site.ts`. If the repository is renamed or a custom
domain is used, update `basePath` in `next.config.ts` and `BASE_PATH` and `SITE_URL` in `lib/site.ts`.
`public/.nojekyll` is required so that `_next/` assets are served.

## Contact form

The form submits through [Web3Forms](https://web3forms.com), which emails each message to the address the access key
was registered with. The key in `lib/web3forms.ts` is domain-locked and safe to be public. Until a key is set, the form
shows a "not switched on yet" notice.

The original server-based form and admin dashboard are preserved in `app/_disabled/` and `app/_api/`. They need a server
and persistent storage, so they are not part of the static build.

Keep `.env.local` and `data/` private. They are excluded by `.gitignore`.

## License

MIT
