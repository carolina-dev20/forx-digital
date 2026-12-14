import { localizedOg } from "@/app/og";

const og = localizedOg({
  "pt": {
    "alt": "Tráfego pago com a FORX Digital: campanhas no Google Ads, Meta Ads, Microsoft Ads, TikTok Ads e LinkedIn Ads",
    "eyebrow": "Tráfego pago",
    "title": "Anúncios para alcançar",
    "highlight": "quem importa."
  },
  "en": {
    "alt": "Paid advertising with FORX Digital: Google Ads, Meta Ads, Microsoft Ads, TikTok Ads and LinkedIn Ads campaigns",
    "eyebrow": "Paid advertising",
    "title": "Ads that reach",
    "highlight": "the right people."
  },
  "es": {
    "alt": "Publicidad digital con FORX Digital: campañas en Google Ads, Meta Ads, Microsoft Ads, TikTok Ads y LinkedIn Ads",
    "eyebrow": "Publicidad digital",
    "title": "Anuncios para llegar",
    "highlight": "a las personas indicadas."
  }
});

export const generateImageMetadata = og.generateImageMetadata;
export default og.Image;
