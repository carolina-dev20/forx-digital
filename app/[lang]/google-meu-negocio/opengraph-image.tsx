import { localizedOg } from "@/app/og";

/** Página só em português: o mesmo texto serve para todos os idiomas. */
const pt = {
    "alt": "Google Meu Negócio com a FORX Digital: sua empresa no Google Maps, a partir de R$ 195/mês",
    "eyebrow": "Google Meu Negócio",
    "title": "Sua empresa no Google Maps.",
    "highlight": "A partir de R$ 195/mês."
  };

const og = localizedOg({ pt, en: pt, es: pt });

export const generateImageMetadata = og.generateImageMetadata;
export default og.Image;
