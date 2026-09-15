# Portfolio refresh

Content is based on the supplied September 2026 resume. The original PDF is retained; the current download is the supplied DOCX. LinkedIn uses the URL in that resume.

## Search and AI discovery

- Homepage and about content render on the server and remain visible without JavaScript.
- Descriptive headings, internal case-study links and visible question-and-answer content explain the person, expertise and work.
- Person, WebSite and ProfilePage structured data connect the homepage to LinkedIn and GitHub. Current location is Mumbai.
- Homepage has an explicit canonical and title; existing per-route metadata, social images, robots and sitemap remain in place.
- Removed the unsupported site-search action and artificial sitemap modification dates.
- Fonts are self-hosted with their licences. Hero animation uses CSS and respects reduced-motion preferences.

Google's guidance: https://developers.google.com/search/docs/appearance/ai-features
Search visibility and AI citations are not guaranteed by markup. No special AI schema is required.

## Validation and deployment

Production build: `npm run build -- --webpack` (the sandboxed Turbopack process stalled).
TypeScript and targeted ESLint checks pass. Repository-wide lint still reports pre-existing errors in app/error.tsx and unused Three.js components.
The blog API returned HTTP 500 during sitemap generation; static routes remain included. Restore backend availability and verify blog URLs in the deployed sitemap.
After deployment, inspect the canonical domain in Search Console and submit /sitemap.xml. Confirm generated social cards and canonical URLs on the live origin.
