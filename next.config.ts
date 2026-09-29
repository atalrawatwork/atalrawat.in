import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: false,
  async redirects() {
    // Old static-site URLs -> new clean URLs (keeps existing SEO)
    const pages = ["about", "contact", "privacy-policy", "terms", "disclaimer"];
    const tools = ["qr-code-generator", "json-to-excel", "pdf-watermark-remover"];
    return [
      ...pages.map((p) => ({ source: `/${p}.html`, destination: `/${p}`, permanent: true })),
      ...tools.map((t) => ({ source: `/tools/${t}.html`, destination: `/tools/${t}`, permanent: true })),
      { source: "/tools/index.html", destination: "/tools", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default config;
