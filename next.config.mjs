let userConfig = undefined;
try {
  userConfig = await import("./v0-user-next.config");
} catch (e) {
  // ignore error
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  typescript: {
    tsconfigPath:
      process.env.NODE_ENV === "development"
        ? "tsconfig.dev.json"
        : "tsconfig.json",
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  outputFileTracingRoot: new URL(".", import.meta.url).pathname,
  experimental: {
    inlineCss: true,
    webpackBuildWorker: true,
    parallelServerBuildTraces: true,
    parallelServerCompiles: true,
  },
  async redirects() {
    const legacyBlogSlugRedirects = [
      {
        source:
          "/blog/controle-de-estoque-por-qr-code-versus-gerenciamento-de-estoque-tradicional",
        destination: "/blog/como-usar-qr-code-controle-estoque",
      },
      {
        source: "/blog/aplicativo-para-controle-de-estoque-com-qr-code",
        destination: "/blog/aplicativo-para-controle-de-estoque",
      },
      {
        source: "/blog/open-erp-o-que-e-como-funciona",
        destination: "/blog/open-erp-o-que-e-e-quando-usar",
      },
      {
        source: "/blog/open-erp-o-que-e",
        destination: "/blog/open-erp-o-que-e-e-quando-usar",
      },
      {
        source: "/blog/open-erp-o-que-e-e-como-ele-pode-ajudar-sua-empresa",
        destination: "/blog/open-erp-o-que-e-e-quando-usar",
      },
      {
        source: "/blog/sistema-de-controle-de-almoxarifado",
        destination: "/recursos/controle-de-almoxarifado",
      },
      {
        source:
          "/blog/sistema-de-controle-de-almoxarifado-a-solucao-para-a-eficiencia-e-reducao-de-custos-na-gestao-de-estoques",
        destination: "/recursos/controle-de-almoxarifado",
      },
      {
        source:
          "/blog/como-implementar-um-controle-de-faccao-eficiente-estrategias-para-otimizar-a-producao-na-confeccao",
        destination: "/features/clothing-manufacturing",
      },
      {
        source:
          "/blog/maximizando-a-eficiencia-do-controle-de-inventario-com-tecnologia-qr-code",
        destination: "/blog/como-usar-qr-code-controle-estoque",
      },
    ];

    const industrySlugRedirects = [
      { source: "/industrias/retail", destination: "/industrias/varejo" },
      {
        source: "/industrias/manufacturing",
        destination: "/industrias/manufatura",
      },
      { source: "/industrias/logistics", destination: "/industrias/logistica" },
      {
        source: "/industrias/automotive",
        destination: "/industrias/automotivo",
      },
    ];

    const duplicateContentRedirects = [
      {
        source: "/features/warehouse-control",
        destination: "/recursos/controle-de-almoxarifado",
      },
      {
        source: "/features/inventory-app",
        destination: "/recursos/aplicativo-de-estoque",
      },
      {
        source: "/features/barcoding",
        destination: "/recursos/controle-de-estoque-com-codigo-de-barras",
      },
      {
        source: "/blog/como-reduzir-ruptura-de-estoque",
        destination: "/blog/reducao-ruptura-estoque",
      },
      {
        source: "/glossario/lead-time",
        destination: "/glossario/ciclo-de-tempo",
      },
    ];

    const legacyResourceRedirects = [
      {
        source: "/print",
        destination: "/codigo-de-barras-gratis#imprimir",
        permanent: true,
      },
      {
        source: "/imprimir-codigo-de-barras",
        destination: "/codigo-de-barras-gratis#imprimir",
        permanent: true,
      },
      {
        source: "/recursos/codigo-de-barras",
        destination: "/codigo-de-barras-gratis",
      },
      {
        source: "/recursos/gerenciamento-equipamentos-qr-code",
        destination: "/features/equipment-management",
      },
      {
        source: "/recursos/gestao-de-estoque",
        destination: "/features/inventory-control",
      },
    ];

    return [
      {
        source: "/sitemap.xml",
        has: [{ type: "host", value: "blog.purplestock.com.br" }],
        destination: "https://www.purplestock.com.br/sitemap.xml",
        permanent: true,
      },
      {
        source: "/robots.txt",
        has: [{ type: "host", value: "blog.purplestock.com.br" }],
        destination: "https://www.purplestock.com.br/robots.txt",
        permanent: true,
      },
      ...industrySlugRedirects.map((redirect) => ({
        source: redirect.source,
        destination: redirect.destination,
        permanent: true,
      })),
      ...legacyResourceRedirects.map((redirect) => ({
        source: redirect.source,
        destination: redirect.destination,
        permanent: true,
      })),
      ...duplicateContentRedirects.map((redirect) => ({
        source: redirect.source,
        destination: redirect.destination,
        permanent: true,
      })),
      ...legacyBlogSlugRedirects.map((redirect) => ({
        source: redirect.source,
        destination: `https://www.purplestock.com.br${redirect.destination}`,
        has: [{ type: "host", value: "blog.purplestock.com.br" }],
        permanent: true,
      })),
      ...legacyBlogSlugRedirects.map((redirect) => ({
        source: redirect.source.replace("/blog/", "/"),
        destination: `https://www.purplestock.com.br${redirect.destination}`,
        has: [{ type: "host", value: "blog.purplestock.com.br" }],
        permanent: true,
      })),
      ...legacyBlogSlugRedirects.map((redirect) => ({
        source: redirect.source,
        destination: `https://www.purplestock.com.br${redirect.destination}`,
        permanent: true,
      })),
      {
        source: "/:path*",
        has: [{ type: "host", value: "purplestock.com.br" }],
        destination: "https://www.purplestock.com.br/:path*",
        statusCode: 301,
      },
      {
        source: "/blog/:path*",
        has: [{ type: "host", value: "blog.purplestock.com.br" }],
        destination: "https://www.purplestock.com.br/blog/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "blog.purplestock.com.br" }],
        destination: "https://www.purplestock.com.br/blog/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    const isDevelopment = process.env.NODE_ENV === "development";
    const contentSecurityPolicy = [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://www.google-analytics.com`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data: https://fonts.gstatic.com",
      `connect-src 'self' ${isDevelopment ? "ws: wss:" : ""} https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com`,
      "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com",
      "media-src 'self' https:",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self'",
      "upgrade-insecure-requests",
    ].join("; ");

    const securityHeaders = [
      { key: "Content-Security-Policy", value: contentSecurityPolicy },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=()",
      },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Strict-Transport-Security",
        value: "max-age=31536000; includeSubDomains; preload",
      },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
    ];

    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/",
        headers: [
          {
            key: "Cache-Control",
            value:
              "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/blog/:path*",
        headers: [
          {
            key: "Cache-Control",
            value:
              "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/industrias",
        headers: [
          {
            key: "Cache-Control",
            value:
              "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/industrias/:path*",
        headers: [
          {
            key: "Cache-Control",
            value:
              "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/glossario",
        headers: [
          {
            key: "Cache-Control",
            value:
              "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/glossario/:path*",
        headers: [
          {
            key: "Cache-Control",
            value:
              "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/codigo-de-barras-gratis",
        headers: [
          {
            key: "Cache-Control",
            value:
              "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/precos",
        headers: [
          {
            key: "Cache-Control",
            value:
              "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

mergeConfig(nextConfig, userConfig);

function mergeConfig(nextConfig, userConfig) {
  if (!userConfig) {
    return;
  }

  for (const key in userConfig) {
    if (
      typeof nextConfig[key] === "object" &&
      !Array.isArray(nextConfig[key])
    ) {
      nextConfig[key] = {
        ...nextConfig[key],
        ...userConfig[key],
      };
    } else {
      nextConfig[key] = userConfig[key];
    }
  }
}

export default nextConfig;
