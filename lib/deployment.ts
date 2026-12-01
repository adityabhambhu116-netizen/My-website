/**
 * Where this build actually lives, and whether it is allowed to be indexed.
 *
 * Vercel supplies the deployment host automatically; the real domain has to be
 * set explicitly via NEXT_PUBLIC_SITE_URL, and that is what flips indexing on.
 *
 * The default is deliberately closed. This build carries Wren & Wolf's name,
 * menus and branding, and its photography is placeholder stock rather than
 * their food — a crawlable preview would compete with their own site in search
 * results and misrepresent the kitchen. Only the real domain may be indexed.
 */
export const CANONICAL_HOST = "https://www.wrenandwolf.com";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`) ||
  "http://localhost:3000";

export const IS_LIVE_SITE = SITE_URL === CANONICAL_HOST;
