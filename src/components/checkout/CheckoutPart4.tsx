import { StoreInfoDialog } from "@/components/store/StoreInfoDialog";
import type { useCheckoutModel } from "./checkout-model";
type Model = ReturnType<typeof useCheckoutModel>;
export function CheckoutPart4({ model }: { model: Model }) {
  const { setCardModal, setInfoOpen, cardModal, infoOpen, toast } = model;
  return (<>

      {/* MODAL CARTÃO INDISPONÍVEL */}
      {cardModal && (
        <>
          <button
            aria-label="Fechar"
            onClick={() => setCardModal(false)}
            className="fixed inset-0 z-[200] bg-foreground/45"
          />
          <div className="fixed bottom-0 left-1/2 z-[201] w-full max-w-md -translate-x-1/2 rounded-t-[20px] bg-background px-5 pb-9 pt-6">
            <div className="mx-auto mb-5 h-1 w-9 rounded-full bg-border" />
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="grid h-[52px] w-[52px] place-items-center rounded-full bg-brand-soft text-brand">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <p className="text-base font-bold">Cartão indisponível</p>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                Esta promoção é válida
                <br />
                apenas para pagamento via <strong className="text-pix-text">Pix</strong>.
              </p>
              <button
                onClick={() => setCardModal(false)}
                className="mt-2 w-full rounded-full bg-brand py-3.5 text-[15px] font-bold text-brand-foreground"
              >
                Entendido, usar Pix
              </button>
            </div>
          </div>
        </>
      )}

      {/* TOAST */}
      {infoOpen && <StoreInfoDialog title={infoOpen} onClose={() => setInfoOpen(null)} />}
      {toast && (
        <div role="status" className="fixed left-1/2 top-1/2 z-[9999] inline-flex min-w-[240px] max-w-[90vw] -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-[14px] bg-toast px-5 py-4 text-toast-foreground shadow-lg">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M8 12l3 3 5-5" />
          </svg>
          <span className="text-sm">{toast}</span>
        </div>
      )}
    </>);
}
