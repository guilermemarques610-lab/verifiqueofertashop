import { describe, it } from "vitest";
import assert from "node:assert/strict";
import { products, getProduct, getCatalogItem } from "./products";
import { referenceProducts } from "./reference-products";

describe("catálogo completo da referência", () => {
  const prices = [["ref-20449", 77.9], ["ref-20450", 77.9], ["ref-20453", 47.2], ["ref-20454", 77.9], ["ref-20455", 83.9]] as const;
  it("inclui os cinco produtos originais o frigobar o projetor e o escorredor sem duplicar", () => {
    assert.equal(products.length, 8);
    assert.equal(new Set(products.map((item) => item.id)).size, 8);
    assert.equal(products.reduce((total, item) => total + item.reviews.length, 0), 51);
  });
  it("vende o escorredor por 49,90, de 129,90, com 62% de desconto e na loja oficial", () => {
    assert.equal(getProduct("ref-escorredor-2-andares")?.price, 49.9);
    assert.equal(getProduct("ref-escorredor-2-andares")?.originalPrice, 129.9);
    assert.equal(getProduct("ref-escorredor-2-andares")?.discountPercent, 62);
    assert.equal(getCatalogItem("ref-escorredor-2-andares-0")?.price, 49.9);
    assert.equal(getProduct("ref-escorredor-2-andares")?.store.name, "Achadinhos da Thay");
  });
  it("mantém apenas oito fotos principais no escorredor e na opção preta", () => {
    const product = getProduct("ref-escorredor-2-andares");
    assert.equal(product?.images.length, 8);
    assert.deepEqual(product?.variations[0]?.images, product?.images);
    assert.equal(product?.reviews.filter((review) => review.photos.length === 1).length, 4);
  });
  for (const [id, price] of prices) {
    it(`mantém o preço da referência para ${id}`, () => {
      assert.equal(getProduct(id)?.price, price);
      assert.equal(getCatalogItem(`${id}-0`)?.price, price);
    });
  }
  it("mantém o preço original e o desconto da esteira", () => {
    assert.equal(getProduct("ref-20455")?.originalPrice, 625);
    assert.equal(getProduct("ref-20455")?.discountPercent, 86);
  });
  it("mostra 5 avaliações no patinete, cada uma com 3 fotos dos clientes", () => {
    const product = getProduct("ref-20449");
    assert.equal(product?.soldCount, 456);
    assert.equal(product?.reviews.length, 5);
    assert.equal(product?.reviews.filter((review) => review.photos.length === 3).length, 5);
    assert.equal(product?.ratingCount, 5);
    assert.equal(product?.reviewsWithMedia, "5");
    assert.equal(product?.reviews.flatMap((review) => review.photos).length, 15);
  });
  const metrics = [["ref-20450", 3790, 7], ["ref-20453", 327, 5], ["ref-20454", 68, 5], ["ref-20455", 4123, 5]] as const;
  for (const [id, sold, reviews] of metrics) {
    it(`mantém vendidos e avaliações da referência para ${id}`, () => {
      assert.equal(getProduct(id)?.soldCount, sold);
      assert.equal(getProduct(id)?.ratingCount, reviews);
      assert.equal(getProduct(id)?.reviews.length, reviews);
      assert.equal(getProduct(id)?.reviewsWithMedia, String(getProduct(id)?.reviews.filter((review) => review.photos.length > 0 || review.video).length));
    });
  }
  it("separa os totais variados de avaliações da amostra importada com fotos", () => {
    const totals = [["ref-20449", 214], ["ref-20450", 189], ["ref-20453", 198], ["ref-20454", 243], ["ref-20455", 231]] as const;
    for (const [id, total] of totals) {
      assert.equal(getProduct(id)?.reviewsTotal, total);
      assert.ok(total > (getProduct(id)?.reviews.length ?? 0));
    }
  });
  it("mantém a nota geral 4.7 exibida na seção de avaliações da referência", () => {
    for (const product of referenceProducts) assert.equal(product.reviewsAverage, 4.7);
  });
  it("resolve todas as opções com foto, título e preço oficiais", () => {
    for (const product of products) {
      for (const [index, variation] of product.variations.entries()) {
        const optionFactor = product.optionGroups?.length ? 100 ** product.optionGroups.length : 1;
        const item = getCatalogItem(`${product.id}-${index * optionFactor}`);
        assert.equal(item?.price, variation.price ?? product.price);
        assert.equal(item?.image, variation.image);
        assert.ok(item?.title.includes(variation.name));
      }
    }
  });
  it("mantém 8829 vendidos na loja de referência, separados das vendas por produto", () => {
    for (const product of referenceProducts) assert.equal(product.store.soldCount, "8829");
  });
  it("mantém 94% de respostas da loja de referência", () => {
    for (const product of referenceProducts) assert.equal(product.store.responseRate, "94%");
  });
  it("mantém 95% de envios pontuais da loja de referência", () => {
    for (const product of referenceProducts) assert.equal(product.store.onTimeRate, "95%");
  });
  it("mantém quatro cores da bicicleta e duas voltagens da esteira", () => {
    assert.deepEqual(getProduct("ref-20449")?.variations.map((v) => v.name), ["preta", "Rosa", "azul", "Branca"]);
    assert.deepEqual(getProduct("ref-20455")?.variations.map((v) => v.name), ["120V", "220V"]);
  });
  it("não permite preços de produtos ou opções inexistentes", () => {
    assert.equal(getCatalogItem("ref-20449-falso"), undefined);
    assert.equal(getCatalogItem("ref-20449-4"), undefined);
    assert.equal(getCatalogItem("produto-inexistente"), undefined);
  });
});