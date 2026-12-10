import { Link } from "@tanstack/react-router";
import { currency } from "@/data/products";
import { PixPaymentHelp } from "@/components/store/PixPaymentHelp";
import { PixTikTokScreen } from "./checkout-shared";
import { CheckoutPart4 } from "./CheckoutPart4";
import { CheckoutPart3 } from "./CheckoutPart3";
import { CheckoutPart2 } from "./CheckoutPart2";
import { CheckoutPart1 } from "./CheckoutPart1";
import type { useCheckoutModel } from "./checkout-model";
type Model = ReturnType<typeof useCheckoutModel>;
export function CheckoutPageView({ model }: { model: Model }) {
  const { placed, variant, pago, total, pixCode, pixAviso, pixCopiado, copiarPix, orderId, items, pixImage, trackingToken, itemsLabel, discount, finalizarCompra, processing, coupon } = model;
if (placed && variant === "02" && !pago) {
    return (
      <PixTikTokScreen
        total={total}
        pixCode={pixCode}
        pixAviso={pixAviso}
        copiado={pixCopiado}
        onCopy={copiarPix}
        orderId={orderId}
        items={items}
      />
    );
  }

  if (placed) {
    return (
      <div className="min-h-screen bg-page px-4 py-8">
        <div className="mx-auto w-full max-w-md rounded-2xl bg-background p-6 text-center shadow-sm">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-soft text-brand">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </span>
          <h1 className="mt-4 text-lg font-bold">
            {pago ? "Pagamento confirmado!" : "Pedido gerado!"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {pago ? (
              <>
                Recebemos seu pagamento de{" "}
                <strong className="text-foreground">{currency(total)}</strong>. Em instantes você
                recebe a confirmação e o código de rastreio por e-mail.
              </>
            ) : (
              <>
                Pague o Pix de <strong className="text-foreground">{currency(total)}</strong> para
                confirmar sua compra. Você recebe as atualizações e o código de rastreio por e-mail.
              </>
            )}
          </p>
          {orderId && (
            <p className="mt-2 text-[11px] text-muted-foreground">
              Pedido {orderId.slice(0, 8).toUpperCase()}
            </p>
          )}

          {!pago && pixCode && (
            <div className="mt-5 rounded-xl border border-border p-4">
              {pixImage ? (
                <img
                  src={pixImage}
                  alt="QR Code do Pix para pagar o pedido"
                  className="mx-auto h-44 w-44 rounded-lg"
                />
              ) : (
                <p className="text-[12px] text-muted-foreground">Gerando o QR Code...</p>
              )}
              <p className="mt-3 text-[12px] font-semibold">
                Escaneie o QR Code no app do seu banco ou use o Pix copia e cola:
              </p>
              <p className="mt-2 break-all rounded-lg bg-page p-2.5 text-left text-[10px] leading-relaxed text-muted-foreground">
                {pixCode}
              </p>
              <button
                type="button"
                onClick={copiarPix}
                className={`mt-3 w-full rounded-full py-3 text-sm font-bold ${
                  pixCopiado
                    ? "bg-pix-copied text-pix-copied-foreground"
                    : "bg-pix-copy text-pix-copy-foreground"
                }`}
              >
                {pixCopiado ? "Código copiado!" : "Copiar código Pix"}
              </button>
              <p className="mt-2 text-[11px] text-muted-foreground">
                A confirmação é automática — deixe esta tela aberta após pagar.
              </p>
            </div>
          )}

          {!pago && pixAviso && (
            <p className="mt-4 rounded-lg bg-page p-3 text-[12px] text-muted-foreground">
              {pixAviso}
            </p>
          )}
          {!pago && pixCode && <PixPaymentHelp orderId={orderId} token={trackingToken.current} />}

          <div className="mt-5 rounded-xl border border-dashed border-border p-4 text-left">
            <p className="text-[13px] font-bold">Itens do pedido</p>
            <ul className="mt-2 space-y-1">
              {items.map((item) => (
                <li key={item.id} className="flex justify-between gap-3 text-[12px]">
                  <span className="min-w-0 flex-1 truncate text-muted-foreground">
                    {item.title} × {item.quantity}
                  </span>
                  <span className="font-semibold">{currency(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
          </div>


          <Link
            to="/loja"
            className="mt-2.5 block rounded-full border border-border py-3.5 text-sm font-bold"
          >
            Voltar à loja
          </Link>
        </div>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-page text-[14px]">
      <div className="mx-auto max-w-md">
        {/* HEADER */}
        <header className="fixed left-1/2 top-0 z-40 flex h-12 w-full max-w-md -translate-x-1/2 items-center bg-background shadow-[0_1px_4px_rgba(0,0,0,.08)]">
          <Link to="/carrinho" aria-label="Voltar" className="grid h-12 w-11 place-items-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </Link>
          <h1 className="flex-1 text-center text-[15px] font-semibold">Resumo do pedido</h1>
          <div className="w-11" />
        </header>

        <main className="pb-44 pt-12">
<CheckoutPart1 model={model} />
<CheckoutPart2 model={model} /></main>

        {/* FOOTER FIXO */}
        <footer className="fixed bottom-0 left-1/2 z-40 w-full max-w-md -translate-x-1/2 bg-background shadow-[0_-2px_12px_rgba(0,0,0,.1)]">
          <div className="flex items-center gap-1.5 bg-brand-soft px-4 py-2">
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-destructive">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 12v10H4V12" />
                <path d="M22 7H2v5h20V7z" />
                <path d="M12 22V7" />
                <path d="M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7z" />
                <path d="M12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z" />
              </svg>
              Você está economizando <strong>{currency(discount)}</strong> neste pedido
            </span>
          </div>
          <div className="flex items-center justify-between gap-3 px-4 py-2.5">
            <div className="min-w-0">
              <p className="text-[11px] text-muted-foreground">Total ({itemsLabel})</p>
              <p className="text-[19px] font-extrabold leading-tight">{currency(total)}</p>
            </div>
            <button
              onClick={() => void finalizarCompra()}
              disabled={processing}
              className="shrink-0 rounded-full bg-brand px-7 py-3.5 text-[15px] font-bold text-brand-foreground disabled:opacity-70"
            >
              {processing ? "Processando..." : "Fazer pedido"}
            </button>
          </div>
          <div className="border-t border-muted px-4 py-1.5">
            <p className="text-center text-[11px] font-semibold text-countdown">
              {coupon ? `O cupom expira em ${coupon}` : "O cupom expirou"}
            </p>
          </div>
        </footer>
      </div>
<CheckoutPart3 model={model} />
<CheckoutPart4 model={model} /></div>
  );
}
