import { hasLocale, type Dict } from "@/app/i18n";
import { OG_CONTENT_TYPE, OG_ID, OG_SIZE, renderOg } from "@/app/og";
import { getModules } from "@/data/modulos";

/** Prévia de cada módulo do Sistema FORX, com o título da própria página. */
type Params = Promise<{ lang: string; modulo: string }>;

const SYSTEM: Dict<string> = { pt: "Sistema FORX", en: "FORX System", es: "Sistema FORX" };

async function content(params: Params) {
  const { lang: value, modulo } = await params;
  const lang = hasLocale(value) ? value : "pt";
  return { system: SYSTEM[lang], current: getModules(lang).find((m) => m.slug === modulo) };
}

export async function generateImageMetadata({ params }: { params: Params }) {
  const { system, current } = await content(params);
  const alt = current ? `${current.name}: ${current.menu}` : system;
  return [{ id: OG_ID, alt, size: OG_SIZE, contentType: OG_CONTENT_TYPE }];
}

export default async function Image({ params }: { params: Params }) {
  const { system, current } = await content(params);
  if (!current) return renderOg({ eyebrow: "FORX Digital", title: system });
  return renderOg({ eyebrow: `${system} · ${current.name}`, title: current.hero[0], highlight: current.hero[1] });
}
