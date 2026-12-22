import { localizedOg } from "@/app/og";

const og = localizedOg({
  "pt": {
    "alt": "FORX Digital para empresas: a operação comercial estruturada do anúncio à venda fechada",
    "eyebrow": "FORX para empresas",
    "title": "A operação comercial da sua empresa,",
    "highlight": "do anúncio à venda fechada."
  },
  "en": {
    "alt": "FORX Digital for companies: your sales operation structured from the ad to the closed deal",
    "eyebrow": "FORX for companies",
    "title": "Your company’s sales operation,",
    "highlight": "from the ad to the closed deal."
  },
  "es": {
    "alt": "FORX Digital para empresas: la operación comercial estructurada del anuncio a la venta cerrada",
    "eyebrow": "FORX para empresas",
    "title": "La operación comercial de tu empresa,",
    "highlight": "del anuncio a la venta cerrada."
  }
});

export const generateImageMetadata = og.generateImageMetadata;
export default og.Image;
