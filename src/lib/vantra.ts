import { getSessionId } from "./analytics";
import { canTrack, readChoice, visitorCountry } from "./consent";
declare global {
  interface Window { Vantra?: { track: (name: string) => void; linkOrder: (input: { transaction_id: string }) => void } }
}
const checkoutSent = new Set<string>();
const linked = new Set<string>();
export function waitForVantra(action: (api: NonNullable<Window["Vantra"]>) => void) {
  const started = Date.now();
  const attempt = async () => {
    if (WindowIsPrivate() || !await canTrack("advertising")) return;
    if (window.Vantra) { try { action(window.Vantra); } catch { /* tracker never blocks checkout */ } return; }
    if (Date.now() - started < 10_000) window.setTimeout(() => { attempt().catch(() => {}); }, 250);
  };
  attempt().catch(() => {});
}
function WindowIsPrivate() { return /^\/(admin|auth|rastreio|confirmacao|acompanhar-pedido)/.test(window.location.pathname); }
export function initiateVantraCheckout(isOffer: boolean) {
  if (isOffer || window.location.pathname !== "/checkout") return;
  const key = `vantra-checkout:${getSessionId()}`;
  waitForVantra(api => {
    try { if (sessionStorage.getItem(key)) return; } catch { /* memory fallback */ }
    if (checkoutSent.has(key)) return;
    api.track("InitiateCheckout"); checkoutSent.add(key);
    try { sessionStorage.setItem(key, "1"); } catch { /* memory fallback */ }
  });
}
export async function readVantraAdvertising(): Promise<{ permitted: boolean; choice: "granted" | "denied" | "regional"; country?: string }> {
  const permitted = await canTrack("advertising");
  const country = await visitorCountry();
  return { permitted, choice: readChoice("advertising") ?? "regional", ...(country ? { country } : {}) };
}
export function linkVantraOrder(transactionId: string) {
  if (!transactionId) return;
  waitForVantra(api => {
    const key = `vantra-order:${transactionId}`;
    try { if (sessionStorage.getItem(key)) return; } catch { /* memory fallback */ }
    if (linked.has(transactionId)) return;
    api.linkOrder({ transaction_id: transactionId }); linked.add(transactionId);
    try { sessionStorage.setItem(key, "1"); } catch { /* memory fallback */ }
  });
}