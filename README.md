# deepakkushwaha.com

Portfolio and services site for Deepak Kushwaha. A static Next.js 16 site with a scroll-driven 3D walkthrough, served from one small container on Railway.

## Layout

| Path | What it is |
| --- | --- |
| `frontend/` | The site (Next.js App Router, TypeScript, plain CSS, three.js) |
| `frontend/content/offers.ts` | **Services and starting prices.** Change a price here and it updates every card, page and schema |
| `frontend/content/expertise.ts` | Expertise pages (AI agents, knowledge graphs, RAG, LLMOps, AI-native engineering) |
| `frontend/content/work.ts` | Case studies |
| `frontend/content/writing/*.md` | Articles, one Markdown file each, served at `/writing/<file-name>`. Copy `_TEMPLATE.md` to start one |
| `frontend/content/series.ts` | Article series (e.g. Building vs. Product) and their planned part titles |
| `frontend/content/posts.ts` | Loads and validates the Markdown articles at build time |
| `frontend/content/redirects.ts` | Redirects for posts from the old site |
| `frontend/content/ai-learning-tree.data.ts` | Every node on `/ai-learning-tree`: name, kind, two-sentence summary, icon, prerequisites and links. Adding a node needs no code change |
| `frontend/content/glossary.ts` | Glossary terms (one quotable definition each) |
| `frontend/lib/entities.ts` | Wikipedia entity links used in structured data |
| `frontend/lib/seo.ts` | Metadata and all JSON-LD: one `Person` node referenced by `@id` from every page |
| `frontend/lib/site.ts` | Domain, contact email, phone and WhatsApp number |
| `frontend/lib/journey-scene.ts` | The 3D particle walkthrough |
| `Dockerfile` | The one production image (multi-stage, non-root, healthcheck) |
| `.railway/railway.ts` | Railway infrastructure as code |
| `backend/` | Retired Django API. Not built or deployed |

## Run it

```bash
cd frontend
npm install
npm run dev            # http://localhost:3000
```

The production image, on any Docker engine (Colima, OrbStack):

```bash
docker compose up --build     # http://localhost:3000
```

## Check it

```bash
cd frontend
npm run typecheck && npm run lint && npm run build
BASE_URL=http://localhost:3000 npm test    # against a running build
```

`npm test` requests every URL in the sitemap and asserts status, canonical URL, a single `<h1>`, valid JSON-LD, the old-domain redirects and security headers.

## Deploy

Railway project `my-website`, service `portfolio-web`.

```bash
railway status                 # confirm the linked project first
railway config plan            # preview infrastructure changes
railway config apply
railway up -s portfolio-web    # deploy the working tree
```

Pushing to `main` on GitHub also deploys.

## Search and answer engines

- The About page is the entity home. Keep the one-sentence bio in `frontend/lib/site.ts` (`ENTITY_STATEMENT`) identical on LinkedIn, GitHub and any other profile, and link those profiles back to the site.
- Paste Search Console and Bing Webmaster tokens into `VERIFICATION` in `frontend/lib/site.ts`.
- After a content deploy, run `npm run indexnow` in `frontend/` to notify Bing (which also feeds ChatGPT search).
- `/llms.txt` is the short index for AI assistants and `/llms-full.txt` is the whole site as Markdown. Both are generated from the content files.
- When content changes, update `CONTENT_UPDATED` in `frontend/app/sitemap.ts` and the `updated:` date in the edited article's front matter.

## Domain migration

`deepakkushwaha.tech` and both `www` hosts redirect permanently to `https://deepakkushwaha.com` with the path preserved (`frontend/next.config.ts`). The old domain must stay registered and pointed at this service for the redirects to work.

## Running cost

| Item | Cost | Notes |
| --- | --- | --- |
| Railway web service | Usage-based, capped at 1 vCPU / 512 MB, 1 replica | Idle use measured at about 50 MB RAM |
| Domains | Annual registration | `.com` at Spaceship, `.tech` at Hostinger |
| Email, WhatsApp, phone leads | Free | Opened in the visitor's own apps; no email service |
| Analytics, database, cache, workers | None | Not needed by a static site |
