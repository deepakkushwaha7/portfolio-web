import fs from 'node:fs'
import path from 'node:path'

import { PERSON, SITE_URL } from '@/lib/site'

/**
 * Server-only: whether the headshot file is in public/. Pages are built
 * statically, so this is checked once at build time. Kept out of lib/site.ts
 * because client components import that file.
 */
export const HAS_HEADSHOT = fs.existsSync(path.join(process.cwd(), 'public', PERSON.headshot))

/** The image search engines should show for the person: the headshot, or the site card until it exists. */
export const PERSON_IMAGE = HAS_HEADSHOT ? `${SITE_URL}${PERSON.headshot}` : `${SITE_URL}/opengraph-image`
