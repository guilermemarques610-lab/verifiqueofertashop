import { Link } from "@tanstack/react-router";
import { ArrowUp } from "lucide-react";
import { Check } from "lucide-react";
import { ShoppingCart } from "lucide-react";
import { StoreInfoDialog } from "../StoreInfoDialog";
import { ProductPart5 } from "./ProductPart5";
import { ProductPart4 } from "./ProductPart4";
import { ProductPart3 } from "./ProductPart3";
import { ProductPart2 } from "./ProductPart2";
import { ProductPart1 } from "./ProductPart1";
import type { useProductModel } from "./product-model";
type Model = ReturnType<typeof useProductModel>;
export function ProductPageView({ model }: { model: Model }) {
  const { setInfoOpen, added, showTop, infoOpen } = model;
return (
    <div className="min-h-screen bg-muted/60">
      <div className="mx-auto max-w-md bg-background pb-24 shadow-sm">
<ProductPart1 model={model} />
<ProductPart2 model={model} />
<ProductPart3 model={model} />

        {/* Feedback: adicionado ao carrinho */}
        {added && (
          <div className="fixed bottom-24 left-1/2 z-40 w-full max-w-md -translate-x-1/2 px-4">
            <Link
              to="/carrinho"
              className="flex items-center gap-2 rounded-xl bg-toast px-4 py-3 text-[13px] font-semibold text-toast-foreground shadow-lg"
            >
              <Check className="h-4 w-4 shrink-0 text-success" />
              <span className="min-w-0 flex-1">
                Produto adicionado! Clique no carrinho para finalizar sua compra
              </span>
              <ShoppingCart className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        )}

        {/* Back to top */}
        {showTop && (
          <button
            aria-label="Voltar ao topo"
            className="fixed bottom-20 right-4 z-30 grid h-10 w-10 place-items-center rounded-full border border-border bg-background shadow-md"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        )}
      </div>
<ProductPart4 model={model} />
<ProductPart5 model={model} />
      {infoOpen && <StoreInfoDialog title={infoOpen} onClose={() => setInfoOpen(null)} />}
    </div>
  );
}
