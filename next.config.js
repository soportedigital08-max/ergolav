/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // pdfkit/fontkit traen deps (iconv-lite) que webpack no resuelve al bundle.
  // Las dejamos como externas de server para que corran en Node puro en runtime.
  experimental: {
    serverComponentsExternalPackages: ["pdfkit", "qrcode"],
  },
};

module.exports = nextConfig;
