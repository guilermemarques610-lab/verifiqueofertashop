import { expect, it } from "vitest";
import { buyerCountry, vantraPermission, vantraDeliveryPermitted } from "./vantra-permission";
const at = "2026-12-11T02:46:00Z";
it("ordinary advertising outside consent regions never authorizes customer matching", () => {
  expect(vantraPermission({ permitted: true, choice: "regional" }, "BR", at)).toMatchObject({ permitted: true, matching: false });
});
it("consent regions and unknown country block advertising without an explicit grant", () => {
  for (const country of ["DE", "GB", "CH", "CA", "XX", null]) {
    expect(vantraPermission({ permitted: true, choice: "regional" }, country, at).permitted).toBe(false);
  }
});
it("customer matching requires explicit advertising acceptance", () => {
  expect(vantraPermission({ permitted: true, choice: "granted" }, "DE", at)).toMatchObject({ permitted: true, matching: true, recorded_at: at });
});
it("browser refusal blocks advertising even outside consent regions", () => {
  expect(vantraPermission({ permitted: false, choice: "denied" }, "BR", at).permitted).toBe(false);
});
it("latest withdrawal or absent event permission blocks retries", () => {
  expect(vantraDeliveryPermitted(true, { permitted: true, withdrawn_at: at })).toBe(false);
  expect(vantraDeliveryPermitted(true, {})).toBe(false);
  expect(vantraDeliveryPermitted(true, { permitted: true })).toBe(true);
});it("a Brazilian buyer is tracked even when the host strips the edge country header", () => {
  const bare = new Request("https://loja.example/checkout");
  const country = buyerCountry(bare, "BR");
  expect(country).toBe("BR");
  expect(vantraPermission({ permitted: true, choice: "regional", country: "BR" }, country, at).permitted).toBe(true);
});
it("the edge country wins over the browser one, and no country at all still blocks", () => {
  const german = new Request("https://loja.example/checkout", { headers: { "cf-ipcountry": "DE" } });
  expect(buyerCountry(german, "BR")).toBe("DE");
  const bare = new Request("https://loja.example/checkout");
  expect(vantraPermission({ permitted: true, choice: "regional" }, buyerCountry(bare, undefined), at).permitted).toBe(false);
});
