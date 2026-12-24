/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // El lint sigue disponible en local con `npm run lint`.
    // Se desactiva en el build de producción para que un aviso de estilo
    // no bloquee el despliegue en Vercel.
    ignoreDuringBuilds: true,
  },
  async redirects() {
    return [
      // El dominio antiguo de Vercel servía una copia de la web: todo va al dominio oficial.
      {
        source: "/:path*",
        has: [{ type: "host", value: "web10-seven.vercel.app" }],
        destination: "https://www.dosstudiomarketing.com/:path*",
        permanent: true,
      },
      // Artículo cuya URL antigua llevaba "ñ" y daba 404.
      {
        source: "/blog/que-revisar-antes-de-redise%C3%B1ar-tu-web",
        destination: "/blog/que-revisar-antes-de-redisenar-tu-web",
        permanent: true,
      },
      {
        source: "/blog/que-revisar-antes-de-rediseñar-tu-web",
        destination: "/blog/que-revisar-antes-de-redisenar-tu-web",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      // Cabeceras de seguridad básicas en todas las páginas.
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
        ],
      },
      // El PDF duplica el contenido de /portfolio: que Google indexe la página, no el PDF.
      {
        source: "/portfolio/:file*.pdf",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

module.exports = nextConfig;
