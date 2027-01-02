module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
    ],
  },
  async headers() {
    // Kyle (2026-12-24): not ready for search engines yet.
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  // The 8-bit look is shared with projects.kyleho.net: its files are served
  // from there, so there is one copy. public/kh/favicon.svg is the blog's own
  // and wins over this rewrite.
  async rewrites() {
    return [
      {
        source: "/kh/:path*",
        destination: "https://projects.kyleho.net/kh/:path*",
      },
    ];
  },
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      {
        source: "/projects",
        destination: "https://projects.kyleho.net",
        permanent: true,
      },
    ];
  },
};
