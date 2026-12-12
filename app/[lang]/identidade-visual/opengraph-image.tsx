import { localizedOg } from "@/app/og";

/** Página só em português: o mesmo texto serve para todos os idiomas. */
const pt = {
    "alt": "Identidade visual com a FORX Digital: uma marca que passa confiança e vende mais",
    "eyebrow": "Identidade visual",
    "title": "Uma marca que",
    "highlight": "vende por você."
  };

const og = localizedOg({ pt, en: pt, es: pt });

export const generateImageMetadata = og.generateImageMetadata;
export default og.Image;
