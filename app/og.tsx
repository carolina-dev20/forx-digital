import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { hasLocale, type Locale } from "./i18n";

/** Tamanho padrão das prévias de compartilhamento (WhatsApp, LinkedIn, Facebook, X). */
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";
/** Mudou o visual? Troque o id: o endereço muda e as redes sociais buscam a imagem nova. */
export const OG_ID = "og-2";

const GRADIENT = "linear-gradient(90deg, #ffe776 0%, #ffd400 22%, #ffd000 40%, #c9c93c 60%, #86ca8a 76%, #78d0cd 100%)";

/**
 * Logo branco do menu, embutido na imagem (480 x 118). Lido uma vez, ao carregar o módulo:
 * dentro da função, o Next.js trata a leitura como dado sem cache e a imagem dá erro 500.
 */
const LOGO = `data:image/png;base64,${await readFile(join(process.cwd(), "public/logo-forx.png"), "base64")}`;

/**
 * Prévia no visual do site: fundo quase preto com brilho amarelo e turquesa,
 * logo, título com destaque no gradiente e o endereço do site.
 */
export function renderOg({
  eyebrow,
  title,
  highlight,
}: {
  eyebrow: string;
  title: string;
  /** Trecho do título destacado no gradiente (opcional, vai na linha de baixo). */
  highlight?: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 80px 60px",
          backgroundColor: "#0c0c0c",
          backgroundImage:
            "radial-gradient(circle at 0% 0%, rgba(255, 212, 0, 0.2), rgba(255, 212, 0, 0) 45%), radial-gradient(circle at 100% 100%, rgba(120, 208, 205, 0.22), rgba(120, 208, 205, 0) 45%)",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse só aceita <img> */}
        <img src={LOGO} alt="" width={244} height={60} />

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          <div
            style={{
              fontSize: 76,
              lineHeight: 1.1,
              letterSpacing: -2,
              maxWidth: 1040,
            }}
          >
            {title}
          </div>
          {highlight && (
            <div
              style={{
                fontSize: 76,
                lineHeight: 1.1,
                letterSpacing: -2,
                maxWidth: 1040,
                // Folga para o recorte do texto não cortar letras como "g" e "ç".
                paddingBottom: 12,
                backgroundImage: GRADIENT,
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              {highlight}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 26,
            color: "#b5b5b5",
          }}
        >
          <div>{eyebrow}</div>
          <div style={{ color: "#fafafa" }}>forxdigital.com.br</div>
        </div>
      </div>
    ),
    OG_SIZE
  );
}

type OgText = { alt: string; eyebrow: string; title: string; highlight?: string };
type LangParams = { lang: string } | Promise<{ lang: string }>;

/**
 * Prévia de compartilhamento em cada idioma. Uso num opengraph-image.tsx:
 *   const og = localizedOg({ pt: {...}, en: {...}, es: {...} });
 *   export const generateImageMetadata = og.generateImageMetadata;
 *   export default og.Image;
 */
export function localizedOg(text: Record<Locale, OgText>) {
  const pick = async (params: LangParams) => {
    const { lang } = await params;
    return text[hasLocale(lang) ? lang : "pt"];
  };

  return {
    async generateImageMetadata({ params }: { params: LangParams }) {
      const { alt } = await pick(params);
      return [{ id: OG_ID, alt, size: OG_SIZE, contentType: OG_CONTENT_TYPE }];
    },
    async Image({ params }: { params: LangParams }) {
      const { eyebrow, title, highlight } = await pick(params);
      return renderOg({ eyebrow, title, highlight });
    },
  };
}
