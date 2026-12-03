import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/CV.pdf",
        headers: [{ key: "Content-Disposition", value: 'attachment; filename="Landry-Tido-CV.pdf"' }],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/portfolio", destination: "/", permanent: true },
      { source: "/about", destination: "/", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/projects", destination: "/#projects", permanent: true },
    ];
  },
};

export default nextConfig;
