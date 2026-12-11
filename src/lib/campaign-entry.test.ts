import { expect, it } from "vitest";
import { campaignEntryRedirect } from "./campaign-entry";
it("entry redirects preserve campaign bytes before the router parses duplicate parameters", () => {
  const query = "?utm_campaign=teste_vantra&utm_content=a%20b&ttclid=TESTE_123&x=1&x=2";
  expect(campaignEntryRedirect("/", query)).toBe(`/loja${query}`);
  expect(campaignEntryRedirect("/verificar", query)).toBe(`/loja${query}`);
  expect(campaignEntryRedirect("/bicicleta", `${query}&id=wrong&add=1`)).toBe(`/produto${query}&id=ref-20450`);
  expect(campaignEntryRedirect("/checkout", query)).toBeNull();
});