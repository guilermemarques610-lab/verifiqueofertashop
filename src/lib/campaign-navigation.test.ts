import { expect, it } from "vitest";
import { campaignLinkSearch } from "./campaign-navigation";
it("storefront links preserve all raw campaign and duplicate query values", () => {
  const raw = "?utm_source=tiktok&utm_medium=paid&utm_campaign=teste_vantra&utm_content=a%20b&utm_term=c%2Bd&ttclid=TESTE_123&x=1&x=2&id=old";
  expect(campaignLinkSearch(raw, "?id=new&x=%5B1%2C2%5D")).toBe(raw.replace("&id=old", "&id=new"));
  expect(campaignLinkSearch(raw, "")).toBe(raw.replace("&id=old", ""));
});