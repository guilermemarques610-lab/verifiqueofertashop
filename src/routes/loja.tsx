import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Storefront } from "@/components/store/Storefront";
import { usePresence, logStoreEvent } from "@/lib/analytics";

export const Route = createFileRoute("/loja")({
  head: () => ({
    meta: [
      { title: "Achadinhos da Thay — Loja oficial" },
      { name: "description", content: "Achados para sua casa com frete grátis, cupons e devolução gratuita em 30 dias." },
      { property: "og:title", content: "Achadinhos da Thay — Loja oficial" },
      { property: "og:description", content: "Achados para sua casa com frete grátis, cupons e devolução gratuita." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Loja,
});

function Loja() {
  usePresence("produto");
  useEffect(() => { void logStoreEvent("OfferView"); }, []);
  return <Storefront />;
}
