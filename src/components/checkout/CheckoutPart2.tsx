import { Check } from "lucide-react";
import { currency } from "@/data/products";
import ticketImg from "@/assets/ticket.png";
import pixLogo from "@/assets/pix-logo/pix-simbolo.png.asset.json";
import { Button } from "@/components/ui/button";
import { SHIPPING_OPTIONS } from "./checkout-shared";
import type { useCheckoutModel } from "./checkout-model";
type Model = ReturnType<typeof useCheckoutModel>;
export function CheckoutPart2({ model }: { model: Model }) {
  const { pixAviso, items, passo, removeItem, shippingLoading, shipping, setShipping, checkoutOffers, addOrderItem, setCardModal, setInfoOpen } = model;
  return (<>

          {/* MÉTODO DE ENTREGA */}
           <section className="mt-2 bg-background">
              <div className="flex items-center gap-2 border-b border-muted px-4 pb-2 pt-3">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="3" width="15" height="13" />
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                  <circle cx="5.5" cy="18.5" r="2.5" />
                  <circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
                <span className="text-sm font-bold">Método de entrega</span>
              </div>
              <div className="flex flex-col gap-2 px-4 pb-3 pt-2">
                 {shippingLoading ? (
                  <div className="flex items-center gap-2 py-3 text-[13px] text-muted-foreground">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                    </svg>
                    Carregando fretes…
                  </div>
                ) : (
                  SHIPPING_OPTIONS.map((opt) => {
                    const active = shipping === opt.id;
                    return (
                      <button
                        key={opt.id}
                        onClick={() => { passo(`Etapa:frete_${opt.id}`); setShipping(opt.id); }}
                        className={`flex items-center justify-between gap-3 rounded-xl border-2 px-3.5 py-3 text-left transition-colors ${
                          active ? "border-brand bg-brand-soft" : "border-border bg-background"
                        }`}
                      >
                        <span className="flex min-w-0 flex-1 items-center gap-3">
                          <span
                            className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border-2 ${
                              active ? "border-brand" : "border-border"
                            }`}
                          >
                            {active && <span className="h-2 w-2 rounded-full bg-brand" />}
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-[13px] font-bold">
                              {opt.titulo}
                            </span>
                            <span className="mt-px block truncate text-[11px] text-muted-foreground">
                               Receba em até {opt.dias} dia{opt.dias > 1 ? "s" : ""} úteis
                            </span>
                          </span>
                        </span>
                        <span className="shrink-0 text-sm font-bold">{currency(opt.preco)}</span>
                      </button>
                    );
                  })
                )}
              </div>
             </section>

          {checkoutOffers.length > 0 && <section className="mt-2 space-y-2 bg-background px-4 py-3">
            <h2 className="sr-only">Acho que você vai gostar destas ofertas ;)</h2>
            {checkoutOffers.map((offer) => {
              const inCart = items.some((item) => item.id === offer.id);
              const discountPercent = Math.max(0, Math.round((1 - offer.price / offer.originalPrice) * 100));
              return (
                <Button
                  type="button"
                  key={offer.id}
                  variant="ghost"
                  aria-pressed={inCart}
                  onClick={() => inCart
                    ? removeItem(offer.id)
                    : addOrderItem({ id: offer.id, title: offer.title, image: offer.image, price: offer.price, originalPrice: offer.originalPrice })}
                  className={`h-auto w-full whitespace-normal p-0 overflow-hidden rounded-lg border text-left ${inCart ? "border-brand bg-brand-soft" : offer.kind === "warranty" ? "border-2 border-brand bg-background" : "border-border bg-background"}`}
                >
                  <span className="relative grid w-full min-w-0 grid-cols-[1.25rem_4rem_minmax(0,1fr)] items-center gap-3 p-3 pt-7">
                    <span className="absolute right-2 top-2 rounded bg-brand px-2 py-0.5 text-[10px] font-bold text-brand-foreground">
                      {offer.kind === "warranty" || discountPercent === 0 ? "Recomendado" : `${discountPercent}% OFF`}
                    </span>
                    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 ${inCart ? "border-brand bg-brand" : "border-muted-foreground"}`} aria-hidden="true">
                      {inCart && <Check className="size-3.5 text-brand-foreground" strokeWidth={3} />}
                    </span>
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-offer-thumb-border bg-offer-thumb p-1">
                      <img src={offer.image} alt={offer.title} className="h-full w-full object-contain mix-blend-multiply" draggable={false} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-medium leading-tight text-foreground">{offer.title}</span>
                      <span className="mt-1 flex flex-wrap items-baseline gap-x-1.5">
                        {discountPercent > 0 && <span className="text-xs text-muted-foreground line-through">{currency(offer.originalPrice)}</span>}
                        <span className="text-sm font-bold text-brand">Por {currency(offer.price)}</span>
                      </span>
                      {offer.kind === "warranty" ? <>
                        <span className="mt-1 block text-[11px] leading-snug text-muted-foreground">Quebrou? A gente troca ou conserta grátis por 12 meses + cobertura contra danos.</span>
                        <span className="mt-0.5 block text-[10px] font-semibold text-success">Menos de {currency(Math.ceil(offer.price / 12 * 100) / 100)} por mês de proteção</span>
                      </> : discountPercent > 0 && <span className="mt-0.5 block text-[10px] text-success">Você economiza {currency(offer.originalPrice - offer.price)}</span>}
                    </span>
                  </span>
                </Button>
              );
            })}
          </section>}

          {/* PAGAMENTO */}
          <section className="mt-2 bg-background p-4">
            <h3 className="mb-4 text-sm font-bold">Método de pagamento</h3>

            {/* Pix */}
            <label htmlFor="pagamento-pix" aria-label="Pix" className="flex cursor-pointer items-center gap-3 border-b border-muted py-3.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-muted">
                <img src={pixLogo.url} alt="" aria-hidden="true" className="h-6 w-6 object-contain" draggable={false} />
              </span>
              <span className="flex-1">
                <span className="block text-sm font-semibold">Pix</span>
                <span className="mt-0.5 block text-[11px] text-muted-foreground">
                  Aprovação imediata
                </span>
              </span>
              <input
                id="pagamento-pix"
                type="radio"
                name="pagamento"
                defaultChecked
                className="h-4 w-4 accent-brand"
                readOnly
              />
            </label>

            {/* Cartão de crédito */}
            <button
              onClick={() => setCardModal(true)}
              className="flex w-full items-center gap-3 border-b border-muted py-3.5 text-left"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-muted text-muted-foreground">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="4" width="22" height="16" rx="2" />
                  <line x1="1" y1="10" x2="23" y2="10" />
                </svg>
              </span>
              <span className="flex-1">
                <span className="block text-sm font-semibold">Cartão de crédito</span>
                <span className="mt-[3px] inline-block rounded-full bg-info px-2 py-0.5 text-[10px] font-bold text-info-foreground">
                  Indisponível nesta oferta
                </span>
                <span className="mt-1.5 flex items-center gap-1">
                  <svg width="34" height="22" viewBox="0 0 34 22" xmlns="http://www.w3.org/2000/svg">
                    <rect width="34" height="22" rx="3" fill="#1A1F71" />
                    <text x="17" y="15" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold" fontFamily="Arial,sans-serif" letterSpacing="0.5">VISA</text>
                  </svg>
                  <svg width="34" height="22" viewBox="0 0 34 22" xmlns="http://www.w3.org/2000/svg">
                    <rect width="34" height="22" rx="3" fill="#252525" />
                    <circle cx="13" cy="11" r="7" fill="#EB001B" opacity=".95" />
                    <circle cx="21" cy="11" r="7" fill="#F79E1B" opacity=".95" />
                    <ellipse cx="17" cy="11" rx="3.2" ry="7" fill="#FF5F00" />
                  </svg>
                  <svg width="34" height="22" viewBox="0 0 34 22" xmlns="http://www.w3.org/2000/svg">
                    <rect width="34" height="22" rx="3" fill="#000" />
                    <text x="17" y="15" textAnchor="middle" fill="#FFD700" fontSize="10" fontWeight="bold" fontFamily="Arial,sans-serif">elo</text>
                  </svg>
                  <svg width="34" height="22" viewBox="0 0 34 22" xmlns="http://www.w3.org/2000/svg">
                    <rect width="34" height="22" rx="3" fill="#B12029" />
                    <text x="17" y="15" textAnchor="middle" fill="#fff" fontSize="7.5" fontWeight="bold" fontFamily="Arial,sans-serif">hiper</text>
                  </svg>
                  <svg width="34" height="22" viewBox="0 0 34 22" xmlns="http://www.w3.org/2000/svg">
                    <rect width="34" height="22" rx="3" fill="#007BC1" />
                    <text x="17" y="15" textAnchor="middle" fill="#fff" fontSize="7.5" fontWeight="bold" fontFamily="Arial,sans-serif">AMEX</text>
                  </svg>
                </span>
              </span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="shrink-0 text-border">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>

            {/* Boleto */}
            <label htmlFor="pagamento-boleto" aria-label="Boleto Bancário" className="flex items-center gap-3 py-3.5 opacity-50">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-muted">
                <img src={ticketImg} alt="" className="h-[22px] w-[22px] object-contain" />
              </span>
              <span className="flex-1">
                <span className="block text-sm font-semibold">Boleto Bancário</span>
                <span className="mt-0.5 block text-[11px] text-muted-foreground">
                  Até 2 dias úteis
                </span>
              </span>
              <input id="pagamento-boleto" type="radio" name="pagamento" disabled className="h-4 w-4" />
            </label>

            <button
              onClick={() => setCardModal(true)}
              className="mt-3 text-xs font-medium text-info"
            >
              Ver todos os métodos ›
            </button>
          </section>

          {pixAviso && (
            <p role="alert" className="mx-4 my-3 border-l-2 border-destructive bg-brand-soft p-3 text-sm text-destructive">{pixAviso}</p>
          )}

          {/* TERMOS */}
          <p className="px-8 py-5 text-center text-[11px] leading-relaxed text-muted-foreground">
            Ao continuar, você concorda com os <Button variant="link" className="h-auto p-0 text-[11px]" onClick={() => setInfoOpen("Termos de Serviços")}>Termos de Serviços</Button>{" "}
            e a <Button variant="link" className="h-auto p-0 text-[11px]" onClick={() => setInfoOpen("Política de Privacidade")}>Política de Privacidade</Button>.
          </p>
        </>);
}
