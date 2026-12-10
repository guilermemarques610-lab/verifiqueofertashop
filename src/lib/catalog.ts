import entries from '@/data/catalog.json';
export const catalog = entries;
export type CatalogProduct = typeof catalog[number];
export const currency = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const shippingOptions = [
  { id: '2', name: 'Correio', price: 0, days: 7 },
  { id: '1', name: 'Sedex-Express', price: 9.57, days: 4 },
  { id: '0', name: 'JadLog', price: 16.92, days: 2 },
];
export function findProduct(id: string) { return catalog.find(item => item.id === id); }
export function orderTotal(items: { id: string; quantity: number }[], shippingId: string) {
  const shipping = shippingOptions.find(option => option.id === shippingId);
  if (!shipping) throw new Error('Frete inválido.');
  return items.reduce((sum, item) => {
    const product = findProduct(item.id);
    if (!product || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 99) throw new Error('Produto ou quantidade inválidos.');
    return sum + product.price * item.quantity;
  }, shipping.price);
}
