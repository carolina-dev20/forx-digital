import Image from "next/image";

/**
 * Antes × Depois da identidade visual: perfil de Instagram desenhado em HTML/CSS
 * (marca fictícia, só ilustração).
 *
 * Para trocar pelo seu próprio exemplo, passe `src` (ex.: "/identidade/antes.webp",
 * imagem em /public, proporção 4:5). A imagem carrega só quando chega perto da tela.
 */

const NAME = "Ateliê Aurora";

/** "sem identidade": cada post de uma cor, fontes misturadas. */
const MESSY = [
  { bg: "#ff5a5f", fg: "#fff", text: "PROMO!!!", font: "font-serif italic" },
  { bg: "#2ecc71", fg: "#0b3d20", text: "Novidade", font: "font-mono" },
  { bg: "#f1c40f", fg: "#5a4500", text: "Agenda aberta", font: "font-sans font-black" },
  { bg: "#3498db", fg: "#fff", text: "Bom dia ☀", font: "font-serif" },
  { bg: "#bdbdbd", fg: "#333", text: "Foto", font: "font-sans" },
  { bg: "#e67e22", fg: "#fff", text: "Últimas vagas", font: "font-mono font-bold" },
];

/** "com identidade": mesma paleta, mesma fonte, mesmo estilo. */
const BRAND = [
  { bg: "#ffd400", fg: "#0c0c0c", text: "Agenda aberta" },
  { bg: "#1c1c1c", fg: "#ffd400", text: "Antes e depois" },
  { bg: "#78d0cd", fg: "#0c0c0c", text: "Dica da semana" },
  { bg: "#161616", fg: "#78d0cd", text: "Novidade" },
  { bg: "#c9c93c", fg: "#0c0c0c", text: "Depoimento" },
  { bg: "#1c1c1c", fg: "#fafafa", text: "Promoção" },
];

export default function BrandMockup({
  variant,
  src,
  alt,
}: {
  variant: "sem" | "com";
  /** Imagem que substitui o desenho (opcional). */
  src?: string;
  alt: string;
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        width={800}
        height={1000}
        loading="lazy"
        sizes="(min-width: 768px) 40vw, 90vw"
        className="h-auto w-full rounded-[18px] border border-[var(--panel-line)]"
      />
    );
  }

  const com = variant === "com";

  return (
    <div role="img" aria-label={alt} className="overflow-hidden rounded-[18px] border border-[var(--panel-line)] bg-[#111111]">
      {/* Cabeçalho do perfil */}
      <div className="flex items-center gap-4 p-4" aria-hidden="true">
        <span
          className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-[13px] ${
            com
              ? "bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] font-semibold tracking-[0.12em] text-[#0c0c0c]"
              : "bg-gradient-to-br from-[#ffd36e] to-[#ff7eb3] font-serif italic text-[#5b2a00] blur-[0.6px]"
          }`}
        >
          {com ? "AA" : "aurora"}
        </span>
        <div className="min-w-0">
          <p className={`truncate text-[15px] text-[#fafafa] ${com ? "font-semibold tracking-[-0.01em]" : "font-serif italic"}`}>
            {com ? NAME : "atelie_aurora_oficial2"}
          </p>
          <p className="mt-1 text-[12px] leading-snug text-[#9e9e9e]">
            {com ? "Beleza com hora marcada · Agende pelo link" : "✨💅 tudo p/ vc!!! chama no direct 📲📲"}
          </p>
          {com && (
            <span className="mt-2 inline-flex rounded-md bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] px-2.5 py-1 text-[11px] font-semibold text-[#0c0c0c]">
              Agendar horário
            </span>
          )}
        </div>
      </div>

      {/* Grade de posts */}
      <div className="grid grid-cols-3 gap-[2px]" aria-hidden="true">
        {(com ? BRAND : MESSY).map((post, i) => (
          <span
            key={i}
            className={`flex aspect-square items-center justify-center p-2 text-center text-[11px] leading-tight ${
              com ? "font-semibold tracking-[0.02em]" : (post as (typeof MESSY)[number]).font
            }`}
            style={{ background: post.bg, color: post.fg }}
          >
            {post.text}
          </span>
        ))}
      </div>
    </div>
  );
}
