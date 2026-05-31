/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  // Allow large file uploads for RFP documents
  experimental: {
    serverActions: {
      bodySizeLimit: "50mb",
    },
  },
  async redirects() {
    return [
      {
        source: "/rfp-extractor",
        destination: "/rfp-radar",
        permanent: true,
      },
      {
        source: "/rfp-extractor/app",
        destination: "/rfp-radar/app",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    // Serve each marketing page's index.html from public/ at its clean URL.
    // Next.js serves files in public/ at their literal path (e.g. /pricing/index.html),
    // so we rewrite the clean URL to the literal file path.
    // The root / -> /index.html rewrite is special-cased because Next.js
    // otherwise tries to serve the App Router /_not-found for missing routes.
    const marketingPages = [
      "about",
      "aeccanon-starter-kit",
      "coi-checklist",
      "pricing",
      "privacy",
      "proof",
      "reporter",
      "schedule",
      "store",
      "teardown",
      "terms",
    ];

    return [
      // Root page
      {
        source: "/",
        destination: "/index.html",
      },
      // Marketing sub-pages
      ...marketingPages.map((slug) => ({
        source: `/${slug}`,
        destination: `/${slug}/index.html`,
      })),
    ];
  },
};

export default nextConfig;
