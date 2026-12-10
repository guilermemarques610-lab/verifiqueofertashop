import { describe, it } from "vitest";
import assert from "node:assert/strict";
import { orderBumps, orderBumpsForItems } from "@/data/products";
import { validatePaymentItems } from "./payment-validation";
import { product } from "@/data/products";

describe("order bumps do checkout", () => {
  it("oferece somente o kit de Natal para as três alturas da árvore", () => {
    for (const id of ["ref-20457", "ref-20457-0", "ref-20457-1", "ref-20457-2"]) {
      assert.deepEqual(orderBumpsForItems([{ id }]).map(item => item.id), ["order-bump-kit-140-enfeites-natal"]);
    }
    assert.equal(orderBumpsForItems([{ id: "ref-20457-0" }, { id: "order-bump-kit-140-enfeites-natal" }]).length, 1);
  });

  it("não oferece o kit em compras de outros produtos", () => {
    for (const id of ["ref-20455-0", "ref-20450-0", "ref-20456-1"]) {
      assert.equal(orderBumpsForItems([{ id }]).some(item => item.id === "order-bump-kit-140-enfeites-natal"), false);
    }
  });

  it("cobra R$ 29,90 pelo kit junto da árvore e não inventa preço riscado", () => {
    const tree = { ...product, id: "ref-20457", price: 79.9 };
    const validated = validatePaymentItems([{ id: tree.id, quantity: 1 }, { id: "order-bump-kit-140-enfeites-natal", quantity: 1 }], [tree]);
    assert.equal(validated[1]?.price, 29.9);
    assert.equal(validated.reduce((sum, item) => sum + Math.round(item.price * 100), 0), 10980);
    assert.equal(orderBumps.find(item => item.id === "order-bump-kit-140-enfeites-natal")?.originalPrice, 29.9);
  });

  it("recusa o kit sem a árvore no pagamento", () => {
    assert.throws(() => validatePaymentItems([{ id: "order-bump-kit-140-enfeites-natal", quantity: 1 }]));
    assert.throws(() => validatePaymentItems([{ id: "ref-20455-0", quantity: 1 }, { id: "order-bump-kit-140-enfeites-natal", quantity: 1 }]));
  });
  it("usa os dois produtos mais vendidos, a garantia e o frigobar com os preços da vitrine", () => {
    const generalOffers = orderBumps.filter(item => !item.onlyForProductId);
    assert.deepEqual(generalOffers.map(({ productId, price }) => ({ productId, price })), [
      { productId: "garantia-estendida-12-meses", price: 12.9 },
      { productId: "ref-20450", price: 77.9 },
      { productId: "ref-frigobar-mondial-73l", price: 99.9 },
      { productId: "ref-20449", price: 77.9 },
    ]);
    assert.equal(orderBumps.some(item => item.productId === "ref-20452"), false);
    const items = validatePaymentItems(generalOffers.map(({ id }) => ({ id, quantity: 1 })));
    assert.equal(items.reduce((total, item) => total + Math.round(item.price * 100), 0), 26860);
  });

  it("troca o ar-condicionado pelo frigobar, com preço riscado de 1.399,00 e foto", () => {
    assert.equal(orderBumps.some(item => item.productId === "ref-20456"), false);
    const frigobar = orderBumps.find(item => item.productId === "ref-frigobar-mondial-73l");
    assert.equal(frigobar?.id, "order-bump-ref-frigobar-mondial-73l");
    assert.equal(frigobar?.originalPrice, 1399);
    assert.match(frigobar?.image ?? "", /^\/__l5e\/assets-v1\//);
    assert.equal(validatePaymentItems([{ id: "order-bump-ref-frigobar-mondial-73l", quantity: 1 }])[0]?.price, 99.9);
  });

  it("não oferece novamente o produto principal, mas mantém um bump adicionado visível", () => {
    assert.equal(orderBumpsForItems([{ id: "ref-20455-0" }]).length, 4);
    assert.deepEqual(orderBumpsForItems([{ id: "ref-20450-0" }]).map(item => item.productId), ["garantia-estendida-12-meses", "ref-frigobar-mondial-73l", "ref-20449"]);
    assert.equal(orderBumpsForItems([{ id: "ref-20455-0" }, { id: "order-bump-ref-20450" }]).length, 4);
  });

  it("não oferece o frigobar quando ele já é o item principal, em qualquer cor", () => {
    for (const main of ["ref-frigobar-mondial-73l-0", "ref-frigobar-mondial-73l-1"]) {
      const visible = orderBumpsForItems([{ id: main }]);
      assert.equal(visible.some(item => item.productId === "ref-frigobar-mondial-73l"), false);
      assert.equal(visible.length, 3);
    }
  });

  it("abre a lista com a garantia e a arte enviada", () => {
    assert.equal(orderBumps[0]?.id, "order-bump-garantia-estendida-12-meses");
    assert.match(orderBumps[0]?.image ?? "", /^\/__l5e\/assets-v1\/[\w-]+\/garantia-estendida-12-meses-selo\.webp$/);
  });
});
