import { describe, expect, it } from "vitest";
import { providerForOrder, selectableProviders } from "./payment-providers";

describe("admin gateway options", () => {
  it("removes LulaPay from the admin options", () => {
    expect(selectableProviders).not.toContain("lulapay");
  });
  it("removes PantherPay from the admin options", () => {
    expect(selectableProviders).not.toContain("pantherpay");
  });
  it("keeps the other gateways available", () => {
    expect(selectableProviders).toEqual(["korvex", "kirvus", "freepay", "hidefy", "paradise"]);
  });
  it("preserves provider lookup for existing orders", () => {
    expect(providerForOrder("lulapay")).toBe("lulapay");
    expect(providerForOrder("pantherpay")).toBe("pantherpay");
  });
});