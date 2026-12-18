/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Build the site as plain static files in `out/` (for Cloudflare static hosting).
  // Remove this when the signup / Stripe flow needs server code; switch to the
  // OpenNext Cloudflare adapter at that point.
  output: "export",
  // Write pages as `about/index.html` so URLs keep the trailing slash the old
  // WordPress site used (/about/), and existing links and search results still work.
  trailingSlash: true,
};

export default nextConfig;
