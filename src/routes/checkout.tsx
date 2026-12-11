
import { createFileRoute, } from "@tanstack/react-router";






















import { useCheckoutModel } from "./../components/checkout/checkout-model";
import { CheckoutPageView } from "./../components/checkout/checkout-view";
export const Route = createFileRoute("/checkout")({
  validateSearch: (search: Record<string, unknown>): Record<string, unknown> & { origem?: "oferta" } => ({
    ...search,
    ...(search["origem"] === "oferta" ? { origem: "oferta" as const } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Finalizar pedido — Achadinhos da Thay" },
      {
        name: "description",
        content:
          "Revise seu pedido, informe o endereço de entrega, escolha o método de envio e finalize o pagamento via Pix.",
      },
      { property: "og:title", content: "Resumo do pedido — Achadinhos da Thay" },
      {
        property: "og:description",
        content: "Endereço, entrega e pagamento via Pix com desconto exclusivo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <CheckoutPage variant="02" />,
});
export function CheckoutPage(props: Parameters<typeof useCheckoutModel>[0] = {}) { const model = useCheckoutModel(props); return <CheckoutPageView model={model} />; }
