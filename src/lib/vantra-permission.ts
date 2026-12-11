import { z } from "zod";

export const VANTRA_NOTICE_VERSION = "vantra-advertising-v1";
const CONSENT_COUNTRIES = new Set("AT,BE,BG,HR,CY,CZ,DK,EE,FI,FR,DE,GR,HU,IE,IT,LV,LT,LU,MT,NL,PL,PT,RO,SK,SI,ES,SE,IS,LI,NO,GB,CH,RE,GP,MQ,GF,YT,MF,AX,CA".split(","));
export const advertisingInput = z.object({
  permitted: z.boolean(),
  choice: z.enum(["granted", "denied", "regional"]),
  country: z.string().regex(/^[A-Z]{2}$/).optional().catch(undefined),
}).optional();
const cfCountry = z.object({ country: z.string() });
/**
 * Country of the buyer: the edge header, then the edge request data, then the
 * country the buyer's own browser resolved. Hosts that strip the edge header
 * would otherwise mark every order as unknown and block all sales events.
 */
export function buyerCountry(request: Request, browserCountry: string | undefined): string | null {
  const header = request.headers.get("cf-ipcountry");
  if (header && isKnownCountry(header)) return header;
  const edge = cfCountry.safeParse(Reflect.get(request, "cf"));
  if (edge.success && isKnownCountry(edge.data.country)) return edge.data.country;
  return browserCountry && isKnownCountry(browserCountry) ? browserCountry : header;
}
function isKnownCountry(country: string | null) {
  return Boolean(country && /^[A-Z]{2}$/.test(country) && country !== "XX" && country !== "T1");
}
export function vantraPermission(input: z.infer<typeof advertisingInput>, country: string | null, recordedAt: string) {
  const knownCountry = isKnownCountry(country);
  const regional = knownCountry && !CONSENT_COUNTRIES.has(country ?? "");
  const permitted = input?.permitted === true && input.choice !== "denied" && (input.choice === "granted" || regional);
  return {
    permitted, matching: permitted && input?.choice === "granted",
    choice: input?.choice ?? "denied", region: country ?? "unknown",
    recorded_at: recordedAt, notice_version: VANTRA_NOTICE_VERSION,
  };
}
export function vantraDeliveryPermitted(enabled: boolean, permission: unknown) {
  const parsed = z.object({ permitted: z.boolean(), withdrawn_at: z.string().optional() }).safeParse(permission);
  return enabled && parsed.success && parsed.data.permitted && !parsed.data.withdrawn_at;
}