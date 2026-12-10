import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { StoreShell } from '@/components/store/StoreShell';
import { ProductPhoto } from '@/components/store/ProductPhoto';
import { catalog, currency, findProduct } from '@/lib/catalog';
import { useCart } from '@/lib/cart';
import { pageHead } from '@/lib/metadata';
export const Route = createFileRoute('/produto')({ validateSearch: z.object({ id: z.string().optional() }), head: () => pageHead('Detalhes do produto', 'Veja preços, opções e informações dos produtos da Lar Achadinhos.'), component: ProductPage });
function ProductPage() {
  const { id } = Route.useSearch();
  const product = findProduct(id ?? '') ?? catalog[0];
  const { add } = useCart();
  const [option, setOption] = useState('');
  const [added, setAdded] = useState(false);
  if (!product) return <StoreShell title="Produto não encontrado" />;
  const selected = option || product.variations[0]?.name || 'Padrão';
  return <StoreShell><ProductPhoto title={product.title} /><div className="px-4 py-5"><p className="text-xs text-muted-foreground">{product.category}</p><h1 className="mt-2 text-xl font-bold leading-snug">{product.title}</h1><p className="mt-4 text-3xl font-bold text-brand">{currency(product.price)}</p><p className="mt-1 text-sm text-muted-foreground line-through">{currency(product.originalPrice)}</p><p className="mt-2 text-xs font-semibold text-brand">{product.discountPercent}% OFF</p>{product.variations.length > 0 && <fieldset className="mt-6"><legend className="mb-2 text-sm font-semibold">Opções</legend><div className="flex flex-wrap gap-2">{product.variations.map(variation => <Button key={variation.name} variant={selected === variation.name ? 'default' : 'outline'} size="sm" onClick={() => { setOption(variation.name); setAdded(false); }}>{variation.name}</Button>)}</div></fieldset>}<Button className="mt-6 w-full" onClick={() => { add(product.id, selected); setAdded(true); }}><ShoppingBag />{added ? 'Adicionar mais uma unidade' : 'Adicionar à sacola'}</Button>{added && <div role="status" className="mt-3 text-center text-sm"><p>Produto adicionado à sacola.</p><Button asChild variant="link"><Link to="/carrinho">Ir para a sacola</Link></Button></div>}<section className="mt-8 border-t border-border pt-5"><h2 className="font-bold">Sobre o produto</h2>{product.description.map((paragraph, index) => <p key={`${index}-${paragraph}`} className="mt-3 text-sm leading-relaxed text-muted-foreground">{paragraph}</p>)}</section></div></StoreShell>;
}
