/** @type {import('next').NextConfig} */
const nextConfig = {
  // Self-contained server bundle for the Docker image (.next/standalone/server.js).
  // `next dev` and `next start` are unaffected.
  output: "standalone",
  images: {
    // Browser loads remote images directly instead of going through Next's
    // server-side optimizer (which can't fetch over HTTPS behind Avast's
    // SSL scanning). Fine for a prototype hotlinking Unsplash.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
