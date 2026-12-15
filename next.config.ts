import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Política de segurança de conteúdo (CSP): o navegador só carrega e executa
 * recursos do próprio site, do Google (Analytics 4 e Google Ads), do Pixel da Meta,
 * do Microsoft Clarity e da barra de comentários da Vercel nas prévias.
 *
 * Sem "nonce" de propósito: o site é estático, e nonces obrigariam cada página a
 * ser gerada no servidor a cada visita. 'unsafe-inline' em scripts é necessário
 * para os scripts embutidos do Next nesse modo (veja o guia de CSP do Next.js).
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://vercel.live https://*.googletagmanager.com https://www.googleadservices.com https://*.doubleclick.net https://connect.facebook.net https://www.clarity.ms https://*.clarity.ms`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data: https://*.google-analytics.com https://*.googletagmanager.com https://vercel.live https://vercel.com https://www.google.com https://www.google.com.br https://*.doubleclick.net https://www.googleadservices.com https://pagead2.googlesyndication.com https://www.facebook.com https://*.clarity.ms https://c.bing.com",
  "font-src 'self' https://vercel.live",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://vercel.live wss://ws-us3.pusher.com https://analytics.google.com https://www.google.com https://www.google.com.br https://*.doubleclick.net https://www.googleadservices.com https://pagead2.googlesyndication.com https://www.facebook.com https://connect.facebook.net https://*.clarity.ms https://c.bing.com",
  "frame-src https://vercel.live https://td.doubleclick.net https://www.googletagmanager.com",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  // Em desenvolvimento a CSP fica de fora para não atrapalhar as ferramentas do Next.
  ...(isDev ? [] : [{ key: "Content-Security-Policy", value: csp }]),
  // Impede que o site seja exibido dentro de outro site (golpes de "clickjacking").
  { key: "X-Frame-Options", value: "DENY" },
  // O navegador não "adivinha" o tipo de um arquivo (evita executar o que não é script).
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Outros sites só recebem o domínio de origem, não o endereço completo da página.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Recursos do aparelho que o site não usa ficam bloqueados.
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  // Isola a janela do site de abas abertas por outros sites.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // 404 com o visual do site (app/global-not-found.tsx): o layout raiz fica em [lang].
    globalNotFound: true,
  },
  cacheComponents: true,
  partialPrefetching: true,

  images: {
    // 75 é o padrão do site; 90 só nas fotos da equipe (rostos pedem mais nitidez).
    qualities: [75, 90],
  },

  // Não anuncia a tecnologia do servidor (cabeçalho X-Powered-By).
  poweredByHeader: false,

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },

  async redirects() {
    return [
      {
        // O endereço padrão da Vercel leva ao domínio oficial (evita cópia do site
        // indexada no Google e links "parecidos" circulando).
        source: "/:path*",
        has: [{ type: "host", value: "forx-digital.vercel.app" }],
        destination: "https://www.forxdigital.com.br/:path*",
        permanent: true,
      },
    ];
  },

  turbopack: {
    rules: {
      // Só o CSS global passa pelo Tailwind. Não usar "*.css": isso faz
      // os arquivos *.module.css perderem o escopo de CSS Modules.
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
