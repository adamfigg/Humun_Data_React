/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // No `output: "export"` here: Vercel runs Next.js natively, so the signup /
  // Stripe flow can add API routes without another hosting move. Every page in
  // the site still prerenders to static HTML at build time either way.
  // Write pages as `about/index.html` so URLs keep the trailing slash the old
  // WordPress site used (/about/), and existing links and search results still work.
  trailingSlash: true,
};

export default nextConfig;
