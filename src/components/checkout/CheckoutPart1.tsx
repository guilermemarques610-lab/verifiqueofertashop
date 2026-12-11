import { ShieldCheck } from "lucide-react";
import { currency } from "@/data/products";
import ticketImg from "@/assets/ticket.png";
import tagLoja from "@/assets/tag-loja.png";
import { StoreLogo } from "@/components/store/StoreLogo";
import type { useCheckoutModel } from "./checkout-model";
type Model = ReturnType<typeof useCheckoutModel>;
export function CheckoutPart1({ model }: { model: Model }) {
  const { total, items, saved, passo, setAddressOpen, maskedPhone, itemsLabel, removeItem, setQuantity, discount, setSummaryOpen, summaryOpen, originalTotal, shippingCost } = model;
  return (<>
          {/* ENDEREÇO */}
          <section className="mt-2 bg-background">
            {!saved ? (
              <button
                onClick={() => { passo("Etapa:endereco_aberto"); setAddressOpen(true); }}
                className="flex w-full items-center justify-between p-4 text-left"
              >
                <span className="flex items-center gap-2.5">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span className="text-sm font-semibold">Endereço de envio</span>
                </span>
                <span className="flex items-center gap-1 text-sm font-semibold text-brand">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                  Adicionar endereço
                </span>
              </button>
            ) : (
              <button
                onClick={() => { passo("Etapa:endereco_aberto"); setAddressOpen(true); }}
                className="flex w-full items-center gap-3 p-4 text-left"
              >
                <span className="shrink-0 text-brand">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-semibold">
                    {saved.nome.split(" ")[0]} • {maskedPhone}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                    {saved.endereco}
                    {saved.numero ? `, ${saved.numero}` : ""}
                    {saved.bairro ? ` - ${saved.bairro}` : ""}
                    {saved.cidade ? `, ${saved.cidade}` : ""}
                  </span>
                </span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="shrink-0 text-border">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            )}
          </section>

          {/* SEPARADOR COLORIDO */}
          <div
            className="h-[5px]"
            style={{
              background:
                "repeating-linear-gradient(90deg,#ff4f8b 0,#ff4f8b 35%,transparent 35%,transparent 45%,#3cc8f1 45%,#3cc8f1 80%,transparent 80%,transparent 100%)",
              backgroundSize: "32px 5px",
            }}
          />

          {/* PRODUTOS */}
          <section className="mt-2 bg-background">
            <div className="flex items-center justify-between border-b border-muted px-4 py-3">
              <div className="flex items-center gap-2">
                <StoreLogo className="size-8" />
                <span className="text-[13px] font-semibold">
                   Achadinhos da Thay ({itemsLabel})
                </span>
                <img src={tagLoja} alt="Loja Estrela" className="h-4 w-auto shrink-0" />
              </div>
            </div>

            {items.length === 0 ? (
              <p className="px-4 py-6 text-sm text-muted-foreground">
                 Seu carrinho está vazio.
              </p>
            ) : (
              items.map((item) => {
                const off =
                  item.originalPrice > item.price
                    ? Math.round((1 - item.price / item.originalPrice) * 100)
                    : 0;
                return (
                  <div key={item.id} className="border-b border-muted px-4 py-3.5">
                    <div className="flex gap-3">
                      <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-[10px] bg-muted">
                        {item.image ? <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        /> : <ShieldCheck className="size-9 text-brand" aria-label="Garantia estendida" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="line-clamp-2 flex-1 text-[13px] font-semibold leading-snug">
                            {item.title}
                          </h3>
                          <button
                            aria-label="Remover item"
                            onClick={() => removeItem(item.id)}
                            className="shrink-0 text-border"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                              <line x1="18" y1="6" x2="6" y2="18" />
                              <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                          </button>
                        </div>
                        <div className="mt-1.5 inline-flex items-center gap-1 rounded bg-muted px-1.5 py-0.5">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground">
                            <polyline points="1 4 1 10 7 10" />
                            <path d="M3.51 15a9 9 0 1 0 .49-3.5" />
                          </svg>
                          <span className="text-[10px] font-medium text-muted-foreground">
                            Devolução gratuita
                          </span>
                        </div>
                        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1">
                            <span className="text-base font-extrabold text-brand">
                              {currency(item.price)}
                            </span>
                            {off > 0 && (
                              <>
                                <span className="text-[11px] text-muted-foreground line-through">
                                  {currency(item.originalPrice)}
                                </span>
                                <span className="rounded-[3px] bg-brand px-1.5 py-px text-[10px] font-bold text-brand-foreground">
                                  {off}%OFF
                                </span>
                              </>
                            )}
                          </div>
                          <div className="flex shrink-0 items-center overflow-hidden rounded-full border border-border">
                            <button
                              aria-label="Diminuir"
                              onClick={() => setQuantity(item.id, item.quantity - 1)}
                              className="grid h-7 w-[30px] place-items-center border-r border-border text-lg font-light"
                            >
                              −
                            </button>
                            <span className="px-2.5 text-[13px] font-bold">{item.quantity}</span>
                            <button
                              aria-label="Aumentar"
                              disabled={item.quantity >= 99}
                              onClick={() => setQuantity(item.id, item.quantity + 1)}
                              className="grid h-7 w-[30px] place-items-center border-l border-border text-lg font-bold text-brand"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="1" y="3" width="15" height="13" />
                        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                        <circle cx="5.5" cy="18.5" r="2.5" />
                        <circle cx="18.5" cy="18.5" r="2.5" />
                      </svg>
                      <span>Chega em 3 a 7 dias úteis, com envio padrão</span>
                    </div>
                  </div>
                );
              })
            )}
          </section>

          {/* DESCONTO */}
          <section className="mt-2 flex items-center gap-3 bg-background px-4 py-3">
            <img src={ticketImg} alt="" className="h-5 w-5 shrink-0 object-contain" />
             <span className="flex-1 text-[13px] text-muted-foreground">Desconto exclusivo</span>
            <span className="rounded-full bg-brand px-3 py-[3px] text-xs font-bold text-brand-foreground">
              {currency(discount)}
            </span>
          </section>

          {/* RESUMO FINANCEIRO */}
          <section className="mt-2 bg-background p-4">
            <button
              onClick={() => setSummaryOpen((v) => !v)}
              className="flex w-full items-center justify-between"
            >
               <span className="text-sm font-bold">Resumo do carrinho ({itemsLabel})</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className={`text-muted-foreground transition-transform ${summaryOpen ? "" : "rotate-180"}`}
              >
                <path d="M18 15l-6-6-6 6" />
              </svg>
            </button>

            {summaryOpen && (
              <div className="mt-3">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Subtotal produto
                </p>
                <div className="mb-1.5 flex justify-between text-[13px]">
                  <span className="text-muted-foreground">Preço original</span>
                   <span>{currency(originalTotal)}</span>
                </div>
                <div className="mb-3.5 flex justify-between text-[13px] font-medium text-brand">
                  <span>Desconto</span>
                   <span>{currency(discount)}</span>
                </div>
                 <div className="mb-1 flex justify-between text-[13px]">
                   <span className="text-muted-foreground">Frete</span>
                   <span className="font-medium">{currency(shippingCost)}</span>
                 </div>
              </div>
            )}

            <div className="mt-3.5 flex items-end justify-between border-t border-muted pt-3.5">
              <div>
                <p className="text-[15px] font-bold">Total</p>
                <p className="text-[11px] text-muted-foreground">Impostos inclusos</p>
              </div>
              <p className="text-[20px] font-extrabold">{currency(total)}</p>
            </div>
          </section></>);
}
