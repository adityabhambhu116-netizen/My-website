/** @type {import('next').NextConfig} */
export default {
  reactStrictMode: true,
  // Lets `npm run build` write somewhere other than the dev server's .next,
  // so a production build never clobbers a running `npm run dev`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
};
