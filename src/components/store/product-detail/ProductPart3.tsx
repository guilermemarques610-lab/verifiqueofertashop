import { Link } from "@tanstack/react-router";
import { Camera } from "lucide-react";
import { ChevronDown } from "lucide-react";
import { ChevronRight } from "lucide-react";
import { MessageCircle } from "lucide-react";
import { ShoppingBag } from "lucide-react";
import { Star } from "lucide-react";
import { Store } from "lucide-react";
import { trackClickButton } from "@/lib/tiktok";
import tagEstrela from "@/assets/tag-loja.png";
import { StoreLogo } from "../StoreLogo";
import { catalogSearch } from "@/lib/product-navigation";
import { nextProductSearch } from "@/lib/product-navigation";
import { Button } from "@/components/ui/button";
import { descriptionImage } from "./product-shared";
import { RecommendationCard } from "./product-shared";
import type { useProductModel } from "./product-model";
type Model = ReturnType<typeof useProductModel>;
export function ProductPart3({ model }: { model: Model }) {
  const { handleGallery8, handleGallery9, product, setInfoOpen, setProtectionOpen, setSheetMode, setSheetOpen, scrollTo, navigate, descExpanded, setDescExpanded, setOpenSection, openSection, recommendations, busy, hydrated } = model;
  return (<>

        {/* Avaliações da loja */}
        <section className="px-4 pb-4">
          {product.store?.storeReviews && <button onClick={() => scrollTo("Opiniões")} className="flex w-full items-center text-left">
            <div>
              <h2 className="text-[15px] font-bold">
                Avaliações da loja ({product.store.storeReviews})
              </h2>
              <p className="text-[11px] text-muted-foreground">
                Resumo e classificação dos clientes
              </p>
            </div>
            <ChevronRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground" />
          </button>}
          {(Number(product.reviewsWithMedia || 0) > 0 || (product.reviewsBreakdown?.length || 0) > 0) && <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
            <span className="flex shrink-0 items-center gap-1.5 rounded-md bg-muted px-3 py-1.5 text-[11px] font-semibold">
              <Camera className="h-3.5 w-3.5 text-muted-foreground" />
              Inclui imagens ou vídeos ({product.reviewsWithMedia})
            </span>
            {!product.reviewsOrigin && <span
              className="flex shrink-0 cursor-default items-center gap-1.5 rounded-md bg-muted px-3 py-1.5 text-[11px] font-semibold"
              aria-disabled="true"
            >
              <Star className="h-3.5 w-3.5 fill-star text-star" />
              Avaliações sem imagem e vídeo (12,4 mil)
            </span>}
            {product.reviewsBreakdown.map((row) => (
              <span
                key={row.stars}
                className="flex shrink-0 items-center gap-1 rounded-md border border-border px-3 py-1.5 text-[11px]"
              >
                <Star className="h-3 w-3 fill-star text-star" />
                {row.stars}
                <span className="text-muted-foreground">({row.count})</span>
              </span>
            ))}
          </div>}

          {/* Store card */}
          <div className="mt-3 overflow-hidden rounded-[20px] bg-card shadow-sm">
            <Button variant="ghost" onClick={() => setProtectionOpen(true)} className="store-header-background flex h-auto w-full justify-between gap-2 rounded-none px-3 py-2 text-store-header-foreground hover:opacity-90">
              <span className="flex shrink-0 items-center gap-1 text-sm font-bold"><ShoppingBag className="size-4" /> Oficial</span>
              <span className="flex items-center text-right text-[11px] font-medium">Devoluções gratuitas · Frete grátis<ChevronRight className="size-3 shrink-0" /></span>
            </Button>
            <div className="flex items-center gap-3 px-3 py-4">
              <StoreLogo className="size-14" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-base font-bold leading-tight">{product.store.name}</p>
                <p className="mt-[3px] flex items-center gap-1.5 text-xs text-muted-foreground">
                  <img src={tagEstrela} alt="" className="h-[15px] w-auto max-w-[70px]" />
                  {product.store.soldCount ? `${product.store.soldCount} vendido(s)` : "Loja"}
                </p>
              </div>
              <Button onClick={() => void navigate({ to: "/loja", search: catalogSearch })} className="h-10 shrink-0 whitespace-nowrap rounded-full bg-brand px-5 text-sm font-bold text-brand-foreground">
                Visitar
              </Button>
            </div>
            {(product.store.responseRate || product.store.onTimeRate) && <div className="mx-3 flex flex-wrap gap-x-5 gap-y-1 border-t border-border py-3 text-xs text-muted-foreground">
              {product.store.responseRate && <span><strong className="font-bold text-foreground">{product.store.responseRate}</strong> responde em 24h</span>}
              {product.store.onTimeRate && <span><strong className="font-bold text-foreground">{product.store.onTimeRate}</strong> envios pontuais</span>}
            </div>}
            {product.reviewsOrigin && product.store.soldCount && <p className="px-3 pb-2 text-[10px] text-muted-foreground">Indicadores da loja de referência</p>}
          </div>
        </section>

        <div className="h-2 bg-muted" />

        {/* Descrição */}
        <section
          className="px-4 py-4"
          ref={handleGallery8}
        >
          <h2 className="flex items-center gap-2 text-[15px] font-bold">
            <span className="h-4 w-1 rounded-full bg-brand" />
            Descrição
          </h2>
          <div className="relative mt-3 rounded-xl bg-muted/70 p-4">
            <div
              data-editor-field="product-description" data-editor-product={product.id} data-editor-label="descrição do produto"
              className={`space-y-3 text-[13px] leading-relaxed ${descExpanded ? "" : "max-h-44 overflow-hidden"}`}
            >
              {product.description.map((p, i) => p.startsWith("## ") ? (
                <h3 key={i} className="pt-1 text-sm font-bold">{p.slice(3)}</h3>
              ) : descriptionImage(p) ? (
                <img key={i} src={descriptionImage(p)!.src} alt={descriptionImage(p)!.alt} loading="lazy" decoding="async" className="h-auto w-full rounded-lg border border-border bg-background" />
              ) : p.startsWith("• ") ? (
                <p key={i} className="flex gap-2 pl-1"><span aria-hidden>•</span><span>{p.slice(2)}</span></p>
              ) : (
                <p key={i}>{p}</p>
              ))}
              {product.descriptionImages && product.descriptionImages.length > 0 && (
                <div className="space-y-3 pt-1">
                  {product.descriptionImages.map((image, index) => (
                    <img
                      key={image}
                      src={image}
                      alt={`${product.shortName ?? product.title} — detalhe ${index + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full rounded-lg border border-border bg-background"
                    />
                  ))}
                </div>
              )}
            </div>
            {!descExpanded && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 rounded-b-xl bg-gradient-to-t from-muted/95 to-transparent" />
            )}
          </div>
          <button
            className="mx-auto mt-2 flex items-center gap-1 text-[13px] font-medium"
            onClick={() => setDescExpanded((v) => !v)}
          >
            {descExpanded ? "Ver menos" : "Ver mais"}
            <ChevronDown
              className={`h-4 w-4 transition-transform ${descExpanded ? "rotate-180" : ""}`}
            />
          </button>

          {[
            { id: "specs", label: "Especificações Técnicas" },
            { id: "differentials", label: "Diferenciais" },
            { id: "warranty", label: "Garantia" },
          ].filter((sec) => sec.id === "specs" ? product.specs.length > 0 : sec.id === "differentials" ? product.differentials.length > 0 : product.warranty.length > 0).map((sec) => (
            <div key={sec.id} className="mt-3 border-t border-border">
              <button
                className="flex w-full items-center justify-between py-3 text-[15px] font-bold"
                onClick={() => setOpenSection(openSection === sec.id ? null : sec.id)}
              >
                {sec.label}
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${openSection === sec.id ? "rotate-180" : ""}`}
                />
              </button>
              {openSection === sec.id && (
                <div className="pb-3 text-[13px] text-muted-foreground">
                  {sec.id === "specs" && (
                    <dl className="space-y-1">
                      {product.specs.map((s) => (
                        <div key={s.label} className="flex justify-between gap-4">
                          <dt>{s.label}</dt>
                          <dd className="text-foreground">{s.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {sec.id === "differentials" && (
                    <ul className="list-disc space-y-1 pl-4">
                      {product.differentials.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  )}
                  {sec.id === "warranty" && (
                    <ul className="space-y-1">
                      {product.warranty.map((w) => (
                        <li key={w} className="text-foreground">
                          {w}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          ))}
        </section>

        <div className="h-2 bg-muted" />

        {/* Recomendações */}
        {recommendations.length > 0 && <section
          aria-label="Você também pode gostar"
          className="px-4 py-4"
          ref={handleGallery9}
        >
          <h2 className="flex items-center gap-2 text-[15px] font-bold">
            <span className="h-4 w-1 rounded-full bg-brand" />
            Você também pode gostar
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {recommendations.map((item) => (
              <RecommendationCard key={item.id} item={item} currentProductId={product.id} onChoose={() => { void navigate({ to: "/produto", search: (prev) => ({ ...nextProductSearch(prev, product.id, item.id), add: "1" }) }); }} />
            ))}
          </div>
        </section>}

        {/* Footer */}
        <footer className="border-t border-border px-6 py-6 text-center">
          <p className="text-[13px] font-bold">Políticas e Privacidade</p>
          <Button variant="link" className="mt-1 text-[13px] font-medium text-brand underline" onClick={() => setInfoOpen("Política de Privacidade")}>Política de Privacidade</Button>
          <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
            Seus dados são tratados conforme a legislação vigente e usados apenas para processar
            pedidos e atendimento.
          </p>
        </footer>

        {/* Sticky bottom bar */}
        <div className="fixed bottom-0 left-1/2 z-30 flex w-full max-w-md -translate-x-1/2 items-center gap-2 border-t border-border bg-background px-3 py-2">
          <Button asChild variant="ghost" className="h-auto flex-col gap-0.5 px-1 text-[10px]"><Link to="/loja" search={catalogSearch}>
            <Store className="h-5 w-5" />
            Loja
          </Link></Button>
          <button onClick={() => setInfoOpen("Atendimento")} className="flex flex-col items-center gap-0.5 px-1 text-[10px]">
            <MessageCircle className="h-5 w-5" />
            Chat
          </button>
          <button
            data-testid="bar-add-to-cart"
            className="h-11 min-w-0 flex-1 rounded-full bg-muted text-[13px] font-bold leading-tight active:scale-[0.98]"
            onClick={() => {
              setSheetMode("cart");
              setSheetOpen(true);
            }}
          >
            Adicionar ao carrinho
          </button>
          <button
            className="h-11 min-w-0 flex-1 rounded-full bg-brand text-[13px] font-bold text-brand-foreground transition active:scale-[0.98] disabled:opacity-70"
            onClick={() => {
              trackClickButton("Comprar agora");
              setSheetMode("buy");
              setSheetOpen(true);
            }}
            disabled={busy || !hydrated}
          >
            {busy ? "Abrindo checkout..." : "Comprar agora"}
            <span className="block text-[10px] font-normal opacity-90">Sem juros</span>
          </button>
        </div></>);
}
