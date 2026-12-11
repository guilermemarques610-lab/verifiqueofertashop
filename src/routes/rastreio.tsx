import { createFileRoute } from "@tanstack/react-router";
import { OrderTrackingPage } from "@/components/store/OrderTrackingPage";
export const Route = createFileRoute("/rastreio")({
  head: () => ({ meta: [
    { title: "Rastrear pedido — Achadinhos da Thay" }, { name: "description", content: "Acompanhe as informações reais de envio do seu pedido na Achadinhos da Thay." },
    { property: "og:title", content: "Rastrear pedido — Achadinhos da Thay" }, { property: "og:description", content: "Acompanhamento privado da entrega do seu pedido." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex, nofollow" }, { name: "referrer", content: "no-referrer" },
  ] }), component: () => <OrderTrackingPage />,
});