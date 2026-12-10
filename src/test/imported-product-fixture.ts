import type { ImportedProductRow } from '@/lib/imported-catalog';
export function importedProductFixture(input: Partial<ImportedProductRow>): ImportedProductRow {
  return { id: 'fixture', title: 'Produto', short_name: null, images: [], price: 1, original_price: null, discount_percent: 0, rating: 5, rating_count: 0, sold_count: 0, delivery_date: '7 dias úteis', shipping_fee: 0, free_shipping: true, variations: [], offers: [], reviews: [], source_url: null, category: 'Geral', description: null, specs: [], store_name: null, differentials: [], warranty: [], created_at: '2026-01-01T00:00:00Z', ...input };
}
