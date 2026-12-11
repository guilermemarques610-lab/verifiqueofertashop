import { createFileRoute, redirect } from "@tanstack/react-router";
import { getProduct } from "@/data/products";
import { replaceQueryParam, removeQueryParam } from "@/lib/vantra-model";

/** Oferta direta da bicicleta spinning ergométrica (catálogo ref-20450). */
const BICYCLE_PRODUCT_ID = "ref-20450";

/**
 * Atalho de campanha: /bicicleta abre a oferta da bicicleta sem passar pela
 * tela de verificação. Parâmetros de campanha e o fragmento continuam valendo,
 * mas nenhum endereço consegue trocar o produto anunciado.
 */
export const Route = createFileRoute("/bicicleta")({
  head: () => {
    const bicycle = getProduct(BICYCLE_PRODUCT_ID);
    const title = bicycle?.title ?? "Bicicleta Spinning Ergométrica";
    return {
      meta: [
        { title: `${title} — Achadinhos da Thay` },
        {
          name: "description",
          content: `${title}. Frete grátis, devolução gratuita em 30 dias e pagamento 100% seguro.`,
        },
        { property: "og:title", content: `${title} — Achadinhos da Thay` },
        {
          property: "og:description",
          content: "Frete grátis, devolução gratuita em 30 dias e pagamento 100% seguro.",
        },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "robots", content: "noindex" },
      ],
    };
  },
  beforeLoad: ({ location }) => {
    const search = replaceQueryParam(removeQueryParam(location.searchStr, "add"), "id", BICYCLE_PRODUCT_ID);
    throw redirect({
      href: `/produto${search}${location.hash ? `#${location.hash.replace(/^#/, "")}` : ""}`,
      reloadDocument: true,
    });
  },
  component: BicicletaRedirect,
});

function BicicletaRedirect() {
  return null;
}
