import { expect, it, vi } from "vitest";
import { z } from "zod";
import { createHidefyCharge, hidefyPayload } from "./freepay-hidefy.server";
import { paradisePayload } from "./paradise.server";
import { lulapayPayload } from "./lulapay.server";

for (const [provider, payload] of Object.entries({
  HideFy: hidefyPayload,
  Paradise: paradisePayload,
  LulaPay: lulapayPayload,
})) {
  it(`${provider} sends the fixed sale description for different products and carts`, () => {
    for (const items of [
      [{ id: "esteira", title: "Esteira", price: 79.9, quantity: 1 }],
      [{ id: "bicicleta", title: "Bicicleta", price: 199, quantity: 2 }],
      [
        { id: "jbl", title: "Caixa JBL", price: 99, quantity: 1 },
        { id: "projetor", title: "Projetor", price: 159, quantity: 1 },
      ],
    ]) {
      const result = payload({
        amount: items.reduce((total, item) => total + item.price * item.quantity, 0),
        shippingFee: 0,
        items,
        customer: {
          nome: "Ana Souza", email: "ana@example.com",
          telefone: "11999998888", documento: "52998224725",
        },
        externalRef: "description-test",
      });
      expect(result.description).toBe("vendas online WALKON");
    }
  });
}

it("HideFy serializes the fixed description in the charge request", async () => {
  const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({
    id: "description-charge", status: "pending", amount_cents: 7990,
    pix: { code: "000201-test" },
  }));
  try {
    const charge = await createHidefyCharge({
      secretKey: "sk_test_description", webhookSecret: "test", webhookUrl: null,
    }, {
      amount: 79.9, shippingFee: 0,
      items: [{ id: "esteira", title: "Esteira", price: 79.9, quantity: 1 }],
      customer: { nome: "Ana Souza", email: "ana@example.com", documento: "52998224725", telefone: "11999998888" },
      externalRef: "description-test",
    });
    const request = fetchMock.mock.calls[0]?.[1];
    expect(typeof request?.body).toBe("string");
    if (typeof request?.body !== "string") throw new Error("Missing serialized charge payload");
    const body = z.object({ description: z.string() }).parse(JSON.parse(request.body));
    expect(body.description).toBe("vendas online WALKON");
    expect(charge.chargeId).toBe("description-charge");
  } finally {
    fetchMock.mockRestore();
  }
});