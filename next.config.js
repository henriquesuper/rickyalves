/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV === 'development';

const nextConfig = {
  reactStrictMode: true,
  // The Hilbert16 explainer is a standalone HTML file read by its route handler; keep it in the server bundle.
  outputFileTracingIncludes: {
    '/research/hilbert16': ['./app/research/hilbert16/folha.html'],
  },
  // Keep the development badge from covering the mobile terminal toggle in this preview.
  devIndicators: process.env.NEXT_PUBLIC_RESEARCH_PREVIEW === '1' ? false : undefined,
  // Enable the App Router
  // This is now the default in Next.js 13+ but adding for clarity
  experimental: {
    // Using latest Next.js optimizations
    optimizePackageImports: ['@mui/material', '@mui/icons-material'],
    agentUpgrade: 'security',
  },
  // Configure image optimization for sharp
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // Security headers
  async headers() {
    // Em desenvolvimento, permitir todas as conexões para Socket.io (localhost e LAN)
    // Em produção, restringir apenas a HTTPS e WSS
    const connectSrc = isDev
      ? "connect-src *"
      : "connect-src 'self' https: wss: https://*.firebaseio.com https://*.googleapis.com https://*.firestore.googleapis.com";

    return [
      {
        // Apply to all routes
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://static.cloudflareinsights.com https://cdnjs.cloudflare.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://unpkg.com",
              // data: lets the Hilbert16 explainer use the fonts embedded in its own HTML
              "font-src 'self' data: https://fonts.gstatic.com",
              "img-src 'self' data: blob: https:",
              connectSrc,
              "media-src 'self' https://tonejs.github.io",
              // Tone.js runs its clock in a Web Worker created from a blob: URL
              "worker-src 'self' blob:",
              "frame-ancestors 'none'",
            ].join('; '),
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      {
        // Bible-study/presentation routes: keep out of search engines.
        // These are slated to move to teologicas.com; until then, noindex.
        source: '/:prefix(salmos|apologetica|mateus|escola-sabatina|daniel|seep|firebase-quiz|presentation|lideranca|mobile-interface)/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig; 