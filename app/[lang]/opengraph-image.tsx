import { localizedOg } from "@/app/og";

const og = localizedOg({
  "pt": {
    "alt": "FORX Digital: sites, Google Meu Negócio, anúncios e agenda online para pequenos negócios",
    "eyebrow": "Marketing, tecnologia e gestão",
    "title": "O sistema de crescimento",
    "highlight": "completo para a sua empresa."
  },
  "en": {
    "alt": "FORX Digital: websites, Google Business Profile, ads and online booking for small businesses",
    "eyebrow": "Marketing, technology and management",
    "title": "The complete growth system",
    "highlight": "for your business."
  },
  "es": {
    "alt": "FORX Digital: sitios web, Perfil de Empresa en Google, anuncios y agenda online para pequeños negocios",
    "eyebrow": "Marketing, tecnología y gestión",
    "title": "El sistema de crecimiento",
    "highlight": "completo para tu empresa."
  }
});

export const generateImageMetadata = og.generateImageMetadata;
export default og.Image;
