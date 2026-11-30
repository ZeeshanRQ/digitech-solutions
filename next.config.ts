import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  async redirects() {
    return [
      { source: "/pricing", destination: "/how-we-work", permanent: true },
      {
        source: "/blog/website-essentials-lahore-2025",
        destination: "/blog/website-essentials-lahore-2026",
        permanent: true,
      },
      {
        source: "/blog/website-essentials-lahore-2025/",
        destination: "/blog/website-essentials-lahore-2026/",
        permanent: true,
      },
      {
        source: "/services/custom-web-apps-saas",
        destination: "/services/full-stack-web-development",
        permanent: true,
      },
      {
        source: "/services/custom-web-apps-saas/",
        destination: "/services/full-stack-web-development/",
        permanent: true,
      },
      {
        source: "/services/api-backend-development",
        destination: "/services/full-stack-web-development",
        permanent: true,
      },
      {
        source: "/services/api-backend-development/",
        destination: "/services/full-stack-web-development/",
        permanent: true,
      },
    ];
  },
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;