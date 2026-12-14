import { localizedOg } from "@/app/og";

const og = localizedOg({
  pt: {
    alt: "Catálogo de produtos com a FORX Digital: vitrine online com painel para editar produtos e preços",
    eyebrow: "Catálogo de produtos",
    title: "Seus produtos no site.",
    highlight: "Você mesmo atualiza.",
  },
  en: {
    alt: "Product catalog by FORX Digital: online showcase with a panel to edit products and prices",
    eyebrow: "Product catalog",
    title: "Your products online.",
    highlight: "You keep them updated.",
  },
  es: {
    alt: "Catálogo de productos con FORX Digital: vitrina online con panel para editar productos y precios",
    eyebrow: "Catálogo de productos",
    title: "Tus productos en la web.",
    highlight: "Tú mismo los actualizas.",
  },
});

export const generateImageMetadata = og.generateImageMetadata;
export default og.Image;
