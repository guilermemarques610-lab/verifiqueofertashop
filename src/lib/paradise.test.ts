import { describe, it } from "vitest";
import assert from "node:assert/strict";
import { paradisePayload, paradiseReferenceHasNoCharge } from "./paradise.server";

const base = {
  amount: 109.8, shippingFee: 0, externalRef: "ped-1",
  items: [{ id: "ref-20455", title: "WALKON", price: 89.9, quantity: 1 }, { id: "garantia", title: "WALKON", price: 19.9, quantity: 1 }],
  customer: { nome: "Cliente Teste", email: "c@exemplo.com", telefone: "11999998888", documento: "52998224725" },
};

describe("Paradise payload", () => {
  it("sends the total in cents and skips product hash validation", () => {
    const p = paradisePayload(base);
    assert.equal(p.amount, 10980);
    assert.equal(("source" in p ? p.source : undefined), "api_externa");
    assert.equal(p.reference, "ped-1");
  });
  it("rejects a total that differs from the items", () => {
    assert.throws(() => paradisePayload({ ...base, amount: 99 }));
  });
});

describe("Paradise productHash", () => {
  it("sends the mapped product hash instead of api_externa", () => {
    const body = paradisePayload({ ...base, externalRef: "r1" }, { [base.items[0]?.id ?? "missing-item"]: "prod_abc" });
    assert.equal(("productHash" in body ? body.productHash : undefined), "prod_abc");
    assert.equal(("source" in body ? body.source : undefined), undefined);
  });
  it("uses the shared configured hash for a product without its own code", () => {
    const body = paradisePayload({ ...base, externalRef: "r2" }, { "ref-1": "prod_geral", "ref-2": "prod_geral", "ref-3": "prod_outro" });
    assert.equal(("productHash" in body ? body.productHash : undefined), "prod_geral");
    assert.equal(("source" in body ? body.source : undefined), undefined);
  });
});

describe("Paradise reference lookup after transport failure", () => {
  const creds = { secretKey: "fixture", webhookUrl: null };

  it("allows rotation only when the authenticated response is an empty array", async () => {
    const originalFetch = globalThis.fetch;
    try {
      globalThis.fetch = (async (input: unknown, init?: RequestInit) => {
        assert.match(String(input), /action=list_transactions&external_id=pedido-sem-resposta$/);
        assert.equal(init?.method, "GET");
        return Response.json([]);
      });
      assert.equal(await paradiseReferenceHasNoCharge(creds, "pedido-sem-resposta"), true);

      globalThis.fetch = (async () => Response.json([{ external_id: "pedido-sem-resposta", status: "pending" }]));
      assert.equal(await paradiseReferenceHasNoCharge(creds, "pedido-sem-resposta"), false);

      globalThis.fetch = (async () => Response.json({ data: [] }));
      await assert.rejects(paradiseReferenceHasNoCharge(creds, "pedido-sem-resposta"));
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  it("keeps an inconclusive lookup on hold instead of treating it as no charge", async () => {
    const originalFetch = globalThis.fetch;
    try {
      globalThis.fetch = (async () => { throw new TypeError("simulated transport failure"); });
      await assert.rejects(paradiseReferenceHasNoCharge(creds, "pedido-sem-resposta"));
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});
