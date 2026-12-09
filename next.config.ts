import type { NextConfig } from "next";
import { OPTIMIZED_IMAGE_HOSTS } from "./src/lib/image";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Geolocation for this site only: the contact page's "Use my location" (asked on tap, used in the browser)
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

/** Where the separate mec-admin app lives, e.g. https://admin.mecatronix.one. Optional. */
const adminPanelUrl = process.env.ADMIN_PANEL_URL?.trim().replace(/\/+$/, "") || null;

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Don't advertise the framework in response headers
  poweredByHeader: false,


  images: {
    // Serve modern formats for next/image (smaller files, better LCP)
    formats: ["image/avif", "image/webp"],
    // 75 is the default; 60 is for decorative backgrounds under a veil (home hero wall)
    qualities: [60, 75],
    // Admin uploads (R2): screenshots are 1–2 MB PNGs, served resized as AVIF/WebP instead.
    // src/lib/image.ts decides which <Image> sources use the optimizer from the same list.
    remotePatterns: OPTIMIZED_IMAGE_HOSTS.map((hostname) => ({ protocol: "https" as const, hostname, pathname: "/**" })),
  },

  // Routes from the previous site. Permanent (308) so search engines move
  // existing rankings and backlinks onto the new URLs.
  async redirects() {
    return [
      // Consolidate the apex host onto the same www origin used by canonicals.
      // Next.js preserves the request path, query parameters and HTTP method.
      {
        source: "/:path*",
        has: [{ type: "host", value: "mecatronix.one" }],
        destination: "https://www.mecatronix.one/:path*",
        permanent: true,
      },
      { source: "/ourworld", destination: "/about", permanent: true },
      // The company-profile page (/portfolio) repeated About, Services and Process; it was merged into /about
      { source: "/portfolio", destination: "/about", permanent: true },
      { source: "/company-profile", destination: "/about", permanent: true },
      { source: "/openline", destination: "/contact", permanent: true },
      // The old site's services mega-menu linked to /mk; Google still has it on file
      { source: "/mk", destination: "/services", permanent: true },
      // Articles moved from /insights to /blogs
      { source: "/insights", destination: "/blogs", permanent: true },
      { source: "/insights/:slug", destination: "/blogs/:slug", permanent: true },
      { source: "/blog", destination: "/blogs", permanent: true },
      { source: "/blog/:slug", destination: "/blogs/:slug", permanent: true },
      // The admin panel is the separate Mecatronix-AdminUi app; old /admin links go there
      ...(adminPanelUrl
        ? [
            { source: "/admin", destination: adminPanelUrl, permanent: false },
            { source: "/admin/:path*", destination: adminPanelUrl, permanent: false },
          ]
        : []),
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
