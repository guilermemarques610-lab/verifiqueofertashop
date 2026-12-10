import { Link } from "@tanstack/react-router";
import { Minus } from "lucide-react";
import { Plus } from "lucide-react";
import { Trash2 } from "lucide-react";
import { X } from "lucide-react";
import { currency } from "@/data/products";
import { Button } from "@/components/ui/button";
import { christmasTreeOptionLabel } from "@/lib/christmas-tree-options";
import { TicketIcon } from "./product-shared";
import { variationLabel } from "./product-shared";
import type { useProductModel } from "./product-model";
type Model = ReturnType<typeof useProductModel>;
export function ProductPart4({ model }: { model: Model }) {
  const { product, count, selectedColor, unitDiscount, unitPrice, unitOriginal, setSheetOpen, busy, sheetOpen, variation, timer, variationGroups, perUnit, selectGroup, selectColor, unitPicks, unitLabel, unitOptions, pickUnit, extraSel, setExtraSel, setSheetQty, sheetQty, picksComplete, sheetMode, buyNow, addCurrent, cartOpen, setCartOpen, items, setQuantity, removeItem, subtotal } = model;
  return (<>

      {/* Add-to-cart sheet (variações) */}
      {sheetOpen && (
        <div className="fixed inset-0 z-50">
          <button
            aria-label="Fechar"
            className="absolute inset-0 bg-foreground/50"
            onClick={() => setSheetOpen(false)}
          />
          <div role="dialog" aria-modal="true" aria-label="Escolha a opção e a quantidade" className="absolute bottom-0 left-1/2 max-h-[85vh] w-full max-w-md -translate-x-1/2 overflow-y-auto rounded-t-2xl bg-background p-4">
            <button
              aria-label="Fechar"
              className="absolute right-3 top-3 p-1"
              onClick={() => setSheetOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex gap-3 pr-8">
              <img
                src={product.variations[variation]?.image ?? product.images[0]}
                alt={product.title}
                loading="lazy"
                decoding="async"
                className="h-20 w-20 shrink-0 rounded-lg bg-muted object-contain"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  {unitDiscount > 0 && <span className="rounded-md bg-brand px-1.5 py-0.5 text-[13px] font-bold text-brand-foreground">
                    -{unitDiscount}%
                  </span>}
                  <span className="text-[13px] text-brand">A partir de</span>
                  <span className="text-xl font-extrabold leading-none text-brand">
                    {currency(unitPrice)}
                  </span>
                </div>
                {unitOriginal > unitPrice && <p className="mt-1 text-[13px] text-muted-foreground line-through">
                  {currency(unitOriginal)}
                </p>}
                {unitDiscount > 0 && <span className="mt-1.5 inline-flex items-center gap-1 rounded bg-brand-soft px-2 py-0.5 text-[11px] font-bold text-brand">
                  <TicketIcon className="h-3 w-3" /> Desconto exclusivo
                </span>}
              </div>
            </div>

            <div className="mt-3 inline-flex items-center overflow-hidden rounded">
              <span className="bg-chart-1 px-2 py-1 text-[11px] font-bold text-background">
                Oferta relâmpago
              </span>
              <span className="bg-chart-1/15 px-2 py-1 text-[11px] font-extrabold text-chart-1">
                {timer}
              </span>
            </div>

            {variationGroups.length > 1 && (
              <div className="mt-4">
                <p className="text-[13px] font-bold">
                  {product.variationGroupLabel ?? "Opção"}: <span className="font-normal text-muted-foreground">{selectedColor?.group}</span>
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {variationGroups.map((group) => (
                    <button
                      key={group}
                      data-testid={`variation-group-${group}`}
                      aria-pressed={selectedColor?.group === group}
                      onClick={() => (perUnit ? selectGroup(group) : selectColor(product.variations.findIndex((v) => v.group === group)))}
                      className={`min-w-20 rounded-md border px-4 py-1.5 text-[13px] ${selectedColor?.group === group ? "border-2 border-foreground font-bold" : "border-border"}`}
                    >
                      {group}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {perUnit && unitPicks.map((pick, unit) => (
              <div key={`${selectedColor?.group}-${unit}`} className="mt-4" data-testid={`unit-${unit}`}>
                <p className="text-[13px] font-bold">
                  {unitPicks.length > 1 ? `${unitLabel} ${unit + 1}` : "Cor"}:{" "}
                  <span className={`font-normal ${pick ? "text-muted-foreground" : "text-brand"}`}>{pick ?? "escolha a cor"}</span>
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {unitOptions.map((option, choice) => (
                    <button
                      key={option.name}
                      type="button"
                      data-testid={`unit-${unit}-color-${choice}`}
                      aria-pressed={pick === option.name}
                      onClick={() => pickUnit(unit, option.name)}
                      className={`flex min-w-0 flex-col items-center gap-1 rounded-lg border p-1.5 text-center text-[11px] leading-tight ${pick === option.name ? "border-2 border-brand font-bold text-brand" : "border-border"}`}
                    >
                      {option.image && <img src={option.image} alt="" loading="lazy" decoding="async" className="aspect-square w-full max-w-16 rounded object-cover" />}
                      <span className="min-w-0 break-words">{option.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {!perUnit && <div className="mt-4">
              <p className="text-[13px] font-bold">
                {product.mainOptionLabel ? `${product.mainOptionLabel}:` : product.variations.length === 1 ? "Modelo:" : "Escolha a opção:"}{" "}
                <span className="font-normal text-muted-foreground">{selectedColor ? variationLabel(selectedColor) : ""}</span>
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {product.variations.map((v, i) => v.group !== selectedColor?.group ? null : (
                  <Button variant="ghost"
                    key={v.name}
                    data-testid={`color-${i}`}
                    onClick={() => selectColor(i)}
                    className={`flex h-auto items-center gap-2 whitespace-normal rounded-lg border p-1.5 pr-2 text-left text-[11px] ${
                      variation === i
                        ? "border-2 border-brand font-bold text-brand"
                        : "border-border"
                    }`}
                  >
                    <img
                      src={v.image}
                      alt={v.name}
                      loading="lazy"
                      decoding="async"
                      className="h-10 w-10 rounded object-cover"
                    />
                    <span className="min-w-0 flex-1 leading-tight">{christmasTreeOptionLabel(product.id, variationLabel(v))}</span>
                  </Button>
                ))}
              </div>
            </div>}

            {(product.optionGroups ?? []).map((g) => (
              <div key={g.name} className="mt-4">
                <p className="text-[13px] font-bold">
                  {g.name}: <span className="font-normal text-muted-foreground">{g.values[extraSel[g.name] ?? 0]}</span>
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {g.values.map((val, i) => (
                    <button
                      key={val}
                      onClick={() => setExtraSel((s) => ({ ...s, [g.name]: i }))}
                      className={`min-w-20 rounded-md border px-4 py-1.5 text-[13px] ${(extraSel[g.name] ?? 0) === i ? "border-2 border-foreground font-bold" : "border-border"}`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="mt-4 flex items-center justify-between">
              <span className="text-[13px] font-bold">Quantidade</span>
              <div className="flex items-center gap-3">
                <button
                  aria-label="Diminuir"
                  className="grid h-7 w-7 place-items-center rounded-full bg-muted"
                  onClick={() => setSheetQty((q) => Math.max(1, q - 1))}
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="text-sm">{sheetQty}</span>
                <button
                  aria-label="Aumentar"
                  disabled={sheetQty >= 99}
                  className="grid h-7 w-7 place-items-center rounded-full bg-muted"
                  onClick={() => setSheetQty((q) => Math.min(99, q + 1))}
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <button
              data-testid="sheet-add-to-cart"
              className="mt-5 w-full rounded-full bg-brand py-3 text-sm font-bold text-brand-foreground transition active:scale-[0.99] disabled:opacity-70"
              disabled={busy || !picksComplete}
              onClick={() => {
                if (!picksComplete) return;
                if (sheetMode === "buy") {
                  void buyNow(sheetQty);
                  setSheetOpen(false);
                  setSheetQty(1);
                  return;
                }
                addCurrent(sheetQty);
                setSheetOpen(false);
                setSheetQty(1);
              }}
            >
              {!picksComplete
                ? `Escolha a cor de cada ${unitLabel.toLowerCase()}`
                : sheetMode === "buy"
                ? busy
                  ? "Abrindo checkout..."
                  : "Comprar agora"
                : "Adicionar ao carrinho"}
            </button>
          </div>
        </div>
      )}

      {/* Cart drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50">
          <button
            aria-label="Fechar carrinho"
            className="absolute inset-0 bg-foreground/50"
            onClick={() => setCartOpen(false)}
          />
          <div role="dialog" aria-modal="true" aria-label="Carrinho" className="absolute bottom-0 left-1/2 max-h-[80vh] w-full max-w-md -translate-x-1/2 overflow-y-auto rounded-t-2xl bg-background p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">Carrinho ({count})</h2>
              <button aria-label="Fechar" onClick={() => setCartOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            {items.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">
                Seu carrinho está vazio
              </p>
            ) : (
              <>
                <ul className="mt-3 space-y-3">
                  {items.map((item) => (
                    <li key={item.id} className="flex gap-3">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-20 w-20 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 text-xs">{item.title}</p>
                        <p className="mt-1 text-sm font-bold text-brand">
                          {currency(item.price)}{" "}
                          {item.originalPrice > item.price && <span className="text-xs font-normal text-muted-foreground line-through">
                            {currency(item.originalPrice)}
                          </span>}
                        </p>
                        <div className="mt-1 flex items-center gap-2">
                          <button
                            aria-label="Diminuir"
                            className="grid h-6 w-6 place-items-center rounded-full border border-border"
                            onClick={() => setQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-sm">{item.quantity}</span>
                          <button
                            aria-label="Aumentar"
                            className="grid h-6 w-6 place-items-center rounded-full border border-border"
                            onClick={() => setQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                          <button
                            aria-label="Remover"
                            className="ml-auto p-1 text-muted-foreground"
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                  <span className="text-sm">Subtotal</span>
                  <span className="text-base font-bold">{currency(subtotal)}</span>
                </div>
                <Link
                  to="/checkout"
                  className="mt-3 block rounded-full bg-brand py-3 text-center text-sm font-bold text-brand-foreground"
                  onClick={() => setCartOpen(false)}
                >
                  Finalizar compra
                </Link>
              </>
            )}
          </div>
        </div>
      )}</>);
}
