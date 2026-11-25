# Site

See the repository README for the overview. Notes specific to this app:

- Next.js 16 with breaking changes from earlier versions. Read `node_modules/next/dist/docs/` before changing framework-level code (see `AGENTS.md`).
- Every page is statically prerendered. There is no API, database or server-side state.
- The 3D scene is imported after first paint and falls back to a CSS backdrop when WebGL is unavailable or reduced motion is requested.
- Styles are plain CSS in `app/globals.css`, organised by tokens, components and pages.
